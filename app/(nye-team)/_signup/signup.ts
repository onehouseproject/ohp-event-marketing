// One partner or caller signup, start to finish: check the form, find or create the HighLevel
// contact, give a partner a Givebutter code or a caller a tracking link, email staff, tag the
// contact, email the signer. The routes add bot checks and pass in `fetch`, the environment and
// the clock, so the tests can run all of it against fakes.
//
// The order makes retries safe. A code or link is tagged on the contact as soon as it exists, so
// a retry reuses it. The signup tag is written only after staff are emailed, so a retry after a
// failed staff email still reaches staff. A signup that already has its signup tag is a repeat:
// it gets its code or link back and sends nothing.

import { PARTNER, PHONE_TEAM, EMAIL_FROM, GIVEBUTTER_CAMPAIGN_CODE, SALES_CLOSE, trackedLink } from "../recruit.ts";
import { signupEmails, type Email } from "./emails.ts";
import { issuePartnerCode } from "./givebutter.ts";
import { highLevelContacts } from "./highlevel.ts";
import { sendEmail } from "./resend.ts";

export type Audience = "partners" | "sales";

/** The server's secrets and settings, read from the environment by the route. */
export type Env = {
  highLevelToken?: string;
  highLevelLocationId?: string;
  givebutterApiKey?: string;
  resendApiKey?: string;
  /** Staff addresses, comma-separated (SIGNUP_NOTIFY_TO). */
  notifyTo?: string;
};

export type Deps = {
  fetch: typeof globalThis.fetch;
  env: Env;
  now: () => number;
  /** A short random ID for a caller's link. */
  randomId: () => string;
  /** Where failures are reported. Messages hold steps and statuses, never what someone typed. */
  warn: (message: string) => void;
};

export type SignupBody =
  | { status: "ok"; code?: string; link: string; repeat: boolean }
  | { status: "invalid"; fieldErrors: Record<string, string> }
  | { status: "closed" }
  | { status: "error" };

export type SignupResult = { status: number; body: SignupBody };

type Body = Record<string, unknown>;

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

function usPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  return null;
}

/** The first name as lowercase a to z for a caller's link ID, at most 12 letters; "caller" when none. */
function callerWord(firstName: string): string {
  const letters = firstName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z]/g, "")
    .slice(0, 12);
  return letters || "caller";
}

/** A short FNV-1a hash, enough to tell two emails apart in an idempotency key. */
function fingerprint(value: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

const CONTROL = /[\u0000-\u001f\u007f-\u009f]/;
const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

/** A name field: present, short and free of control characters. */
const nameOk = (value: string) => value.length >= 1 && value.length <= 80 && !CONTROL.test(value);

type Reward = "cash" | "tickets";

type Person = { firstName: string; lastName: string; email: string; phone: string; business: string };

function validate(audience: Audience, body: Body) {
  const errors: Record<string, string> = {};
  const person: Person = {
    firstName: text(body.firstName).replace(/\s+/g, " "),
    lastName: audience === "partners" ? text(body.lastName).replace(/\s+/g, " ") : "",
    email: text(body.email).toLowerCase(),
    phone: usPhone(text(body.mobile)) ?? "",
    business: audience === "partners" ? text(body.business).replace(/\s+/g, " ") : "",
  };
  if (!nameOk(person.firstName)) errors.firstName = "Enter your first name.";
  if (audience === "partners" && !nameOk(person.lastName)) errors.lastName = "Enter your last name.";
  if (person.email.length > 254 || !EMAIL.test(person.email)) {
    errors.email = "Enter a valid email address, like name@example.com.";
  }
  if (!person.phone) errors.mobile = "Enter a 10-digit US mobile number.";
  if (person.business.length > 120 || CONTROL.test(person.business)) errors.business = "Keep this under 120 characters.";
  const reward: Reward | null = body.reward === "cash" || body.reward === "tickets" ? body.reward : null;
  if (audience === "partners" && !reward) errors.reward = "Choose cash or free tickets.";
  return { errors, person, reward: reward ?? ("tickets" as Reward) };
}

/** The settings this audience needs that the environment lacks, by name. */
function missingSettings(audience: Audience, env: Env): string[] {
  const needed: (keyof Env)[] = ["highLevelToken", "highLevelLocationId", "resendApiKey", "notifyTo"];
  if (audience === "partners") needed.push("givebutterApiKey");
  return needed.filter((key) => !env[key]?.trim());
}

export async function signUp(audience: Audience, input: unknown, deps: Deps): Promise<SignupResult> {
  if (deps.now() >= Date.parse(SALES_CLOSE)) return { status: 409, body: { status: "closed" } };

  const body = (typeof input === "object" && input !== null ? input : {}) as Body;
  // The honeypot: people never see the website field, so only a bot fills it.
  if (text(body.website) !== "") return { status: 400, body: { status: "invalid", fieldErrors: {} } };

  const { errors, person, reward } = validate(audience, body);
  if (Object.keys(errors).length > 0) return { status: 400, body: { status: "invalid", fieldErrors: errors } };

  const { env } = deps;
  const missing = missingSettings(audience, env);
  if (missing.length > 0) {
    deps.warn(`Signup (${audience}) is not configured: ${missing.join(", ")} missing`);
    return { status: 500, body: { status: "error" } };
  }
  const staff = env.notifyTo!.split(",").map((a) => a.trim()).filter(Boolean);
  const hl = highLevelContacts({
    token: env.highLevelToken!,
    locationId: env.highLevelLocationId!,
    fetch: deps.fetch,
  });

  const partner = audience === "partners";
  const plan = partner
    ? {
        source: PARTNER.source,
        prefix: PARTNER.tags.codePrefix,
        signupTags: [PARTNER.tags.signup, reward === "cash" ? PARTNER.tags.rewardCash : PARTNER.tags.rewardTickets],
        linkSource: PARTNER.linkSource,
        /** A code is matched ignoring case, and shown in capitals. */
        fromTag: (rest: string) => rest.toUpperCase(),
        make: () =>
          issuePartnerCode({
            apiKey: env.givebutterApiKey!,
            fetch: deps.fetch,
            campaignCode: GIVEBUTTER_CAMPAIGN_CODE,
            firstName: person.firstName,
            discount: PARTNER.discount,
          }),
      }
    : {
        source: PHONE_TEAM.source,
        prefix: PHONE_TEAM.tags.linkPrefix,
        signupTags: [PHONE_TEAM.tags.signup],
        linkSource: PHONE_TEAM.linkSource,
        fromTag: (rest: string) => rest,
        make: async () => `${callerWord(person.firstName)}-${deps.randomId()}`,
      };

  try {
    const contact = await hl.findOrCreate(person, plan.source);
    const tags = new Set(contact.tags);
    // The partner's code or the caller's link ID, kept on the contact so a retry reuses it.
    const stored = [...tags].find((t) => t.startsWith(plan.prefix));
    let id = stored ? plan.fromTag(stored.slice(plan.prefix.length)) : null;
    if (!id) {
      id = await plan.make();
      const idTag = plan.prefix + id.toLowerCase();
      await hl.addTags(contact, [idTag]);
      tags.add(idTag);
    }
    const link = trackedLink(plan.linkSource, id);
    const done = (repeat: boolean): SignupResult => ({
      status: 200,
      body: partner ? { status: "ok", code: id, link, repeat } : { status: "ok", link, repeat },
    });
    if (tags.has(plan.signupTags[0])) return done(true);

    const emails = partner
      ? signupEmails({ audience: "partners", person, reward, code: id, link }, staff)
      : signupEmails({ audience: "sales", person, link }, staff);
    const send = (email: Email, which: string) =>
      sendEmail({
        apiKey: env.resendApiKey!,
        fetch: deps.fetch,
        from: EMAIL_FROM,
        email,
        // Resend refuses a reused key with a different payload, so the key covers the content:
        // a retry of the same email sends nothing new, a changed one (another reward) goes out.
        idempotencyKey: `${audience}-${contact.id}-${which}-${fingerprint(email.subject + email.text)}`,
      });
    await send(emails.staff, "staff");
    await hl.addTags({ id: contact.id, tags: [...tags] }, plan.signupTags);
    try {
      await send(emails.signer, "signer");
    } catch (error) {
      // The code or link is on the signer's screen, and staff have their details.
      deps.warn(`Signup (${audience}) signer email failed: ${error instanceof Error ? error.message : "unknown"}`);
    }
    return done(false);
  } catch (error) {
    deps.warn(`Signup (${audience}) failed: ${error instanceof Error ? error.message : "unknown error"}`);
    return { status: 502, body: { status: "error" } };
  }
}
