import assert from "node:assert/strict";
import { test } from "node:test";
import { signUp, type Env } from "./signup.ts";

// The whole signup, with HighLevel, Givebutter and Resend faked at the network boundary.

type Contact = { id: string; email: string; firstName?: string; lastName?: string; phone?: string; tags: string[] };
type Sent = { to: string[]; reply_to: string[]; subject: string; text: string; from: string; key: string | null };

/**
 * In-memory HighLevel, Givebutter and Resend. `fail` names steps that answer 503: "api.resend.com"
 * fails every matching call, "/tags#2" only the second. Resend keeps idempotency keys as the real
 * one does: the same key and payload send nothing new, the same key with a new payload is a 409.
 */
function world({
  contacts = [] as Contact[],
  codes = [] as string[],
  fail = [] as string[],
  keys = new Map<string, string>(),
} = {}) {
  const outbox: Sent[] = [];
  const created: string[] = [];
  const seen = new Map<string, number>();
  let ids = 0;
  const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
  const fetchFn = (async (url: string | URL | Request, init?: RequestInit) => {
    const u = new URL(String(url));
    const method = init?.method ?? "GET";
    const body = typeof init?.body === "string" ? JSON.parse(init.body) : null;
    const step = `${u.host} ${method} ${u.pathname}`;
    const failing = fail.some((f) => {
      const [part, nth] = f.split("#");
      if (!step.includes(part)) return false;
      if (!nth) return true;
      const n = (seen.get(f) ?? 0) + 1;
      seen.set(f, n);
      return n === Number(nth);
    });
    if (failing) return json({}, 503);

    if (u.host === "services.leadconnectorhq.com") {
      if (u.pathname === "/contacts/search/duplicate") {
        const found = contacts.find((c) => c.email === u.searchParams.get("email"));
        return json({ contact: found ? { id: found.id } : null });
      }
      if (method === "GET") return json({ contact: contacts.find((c) => `/contacts/${c.id}` === u.pathname) });
      if (method === "POST" && u.pathname === "/contacts/") {
        const contact = { id: `hl${++ids}`, ...body, tags: [] };
        contacts.push(contact);
        return json({ contact }, 201);
      }
      if (method === "POST" && u.pathname.endsWith("/tags")) {
        const contact = contacts.find((c) => u.pathname === `/contacts/${c.id}/tags`)!;
        contact.tags.push(...body.tags.map((t: string) => t.toLowerCase()));
        return json({ tags: contact.tags }, 201);
      }
    }
    if (u.host === "api.givebutter.com") {
      if (u.pathname === "/v1/campaigns") return json({ data: [{ id: 777, code: "RE4TYY" }], links: { next: null } });
      if (method === "GET") return json({ data: codes.map((code) => ({ code })), links: { next: null } });
      codes.push(body.code);
      created.push(body.code);
      return json({ id: "d1", code: body.code });
    }
    if (u.host === "api.resend.com") {
      const key = new Headers(init?.headers).get("Idempotency-Key");
      if (key && keys.has(key)) {
        if (keys.get(key) !== init?.body) return json({ name: "invalid_idempotent_request" }, 409);
        return json({ id: "already-sent" });
      }
      if (key) keys.set(key, String(init?.body));
      outbox.push({ ...body, key });
      return json({ id: `em${outbox.length}` });
    }
    return json({}, 404);
  }) as typeof fetch;
  return { fetch: fetchFn, contacts, codes, created, outbox, keys };
}

const env: Env = {
  highLevelToken: "hl",
  highLevelLocationId: "loc",
  givebutterApiKey: "gb",
  resendApiKey: "re",
  notifyTo: "owner@example.org, erin@example.org",
};

const beforeClose = Date.parse("2026-12-22T12:00:00-06:00");

const sarah = {
  firstName: "Sarah",
  lastName: "Lee",
  email: "Sarah@Example.com",
  mobile: "(256) 555-0100",
  business: "Lee's Bakery",
  reward: "tickets",
};

const partnerSignup = (w: ReturnType<typeof world>, body: unknown = sarah, over: Partial<Env> = {}) =>
  signUp("partners", body, {
    fetch: w.fetch,
    env: { ...env, ...over },
    now: () => beforeClose,
    randomId: () => "7k2q",
    warn: () => {},
  });

test("a new partner gets SARAH25 and a share link, staff hear about it, and so does the partner", async () => {
  const w = world();
  const result = await partnerSignup(w);
  assert.deepEqual(result, {
    status: 200,
    body: {
      status: "ok",
      code: "SARAH25",
      link: "https://events.onehouseproject.com/nye?utm_source=partner&utm_content=SARAH25",
      repeat: false,
    },
  });
  assert.deepEqual(w.created, ["SARAH25"]);
  assert.deepEqual(w.contacts[0].tags.sort(), [
    "nye-2026-partner-code-sarah25",
    "nye-2026-partner-reward-tickets",
    "nye-2026-partner-signup",
  ]);
  assert.deepEqual(
    w.outbox.map((m) => [m.from, m.to, m.subject]),
    [
      [
        "One House Project <events@onehouseproject.com>",
        ["owner@example.org", "erin@example.org"],
        "Partner signup: Sarah Lee (SARAH25, free tickets)",
      ],
      ["One House Project <events@onehouseproject.com>", ["sarah@example.com"], "Your gala code: SARAH25"],
    ],
  );
});

test("a partner who signs up again gets the same code back, and nothing new is created or sent", async () => {
  const w = world();
  await partnerSignup(w);
  const sentBefore = w.outbox.length;
  const again = await partnerSignup(w, { ...sarah, reward: "cash" });
  assert.equal(again.status, 200);
  assert.deepEqual(again.body, {
    status: "ok",
    code: "SARAH25",
    link: "https://events.onehouseproject.com/nye?utm_source=partner&utm_content=SARAH25",
    repeat: true,
  });
  assert.deepEqual(w.created, ["SARAH25"]);
  assert.equal(w.outbox.length, sentBefore);
});

test("when the staff email fails, the signup fails, and a retry reuses the code and reaches staff", async () => {
  const w = world({ fail: ["api.resend.com"] });
  assert.deepEqual(await partnerSignup(w), { status: 502, body: { status: "error" } });
  assert.ok(!w.contacts[0].tags.includes("nye-2026-partner-signup"), "not marked as signed up");

  const healed = world({ contacts: w.contacts, codes: w.codes });
  const retry = await partnerSignup(healed);
  assert.equal(retry.status, 200);
  assert.equal((retry.body as { code: string }).code, "SARAH25");
  assert.deepEqual(healed.created, []);
  assert.equal(healed.outbox[0].subject, "Partner signup: Sarah Lee (SARAH25, free tickets)");
});

test("a retry with a changed reward, after staff were emailed but the contact wasn't tagged, still succeeds", async () => {
  const w = world({ fail: ["/tags#2"] });
  assert.equal((await partnerSignup(w)).status, 502);
  assert.equal(w.outbox.length, 1, "staff were emailed before the tag write failed");

  const healed = world({ contacts: w.contacts, codes: w.codes, keys: w.keys });
  const retry = await partnerSignup(healed, { ...sarah, reward: "cash" });
  assert.equal(retry.status, 200);
  assert.equal(healed.outbox[0].subject, "Partner signup: Sarah Lee (SARAH25, cash)");
  assert.ok(healed.contacts[0].tags.includes("nye-2026-partner-reward-cash"));
});

test("if only the partner's own email fails, the signup still succeeds: the code is on their screen", async () => {
  const w = world({ fail: ["api.resend.com POST /emails#2"] });
  const result = await partnerSignup(w);
  assert.equal(result.status, 200);
  assert.equal((result.body as { code: string }).code, "SARAH25");
  assert.ok(w.contacts[0].tags.includes("nye-2026-partner-signup"));
});

test("if Givebutter can't make the code, the signup fails before anyone is emailed", async () => {
  const w = world({ fail: ["api.givebutter.com"] });
  assert.deepEqual(await partnerSignup(w), { status: 502, body: { status: "error" } });
  assert.deepEqual(w.outbox, []);
});

/** Every call the fake world received: a refused signup must reach no service at all. */
function untouched(w: ReturnType<typeof world>) {
  assert.deepEqual([w.contacts.length, w.created.length, w.outbox.length], [0, 0, 0]);
}

test("a partner form with missing or bad answers comes back with a message for each field", async () => {
  const w = world();
  const result = await partnerSignup(w, {
    firstName: " ",
    lastName: "",
    email: "sarah@",
    mobile: "555-0100",
    business: "x".repeat(121),
  });
  assert.deepEqual(result, {
    status: 400,
    body: {
      status: "invalid",
      fieldErrors: {
        firstName: "Enter your first name.",
        lastName: "Enter your last name.",
        email: "Enter a valid email address, like name@example.com.",
        mobile: "Enter a 10-digit US mobile number.",
        business: "Keep this under 120 characters.",
        reward: "Choose cash or free tickets.",
      },
    },
  });
  untouched(w);
});

test("once ticket sales close at 3 PM CT on Dec 31, signups are refused", async () => {
  const w = world();
  const result = await signUp("partners", sarah, {
    fetch: w.fetch,
    env,
    now: () => Date.parse("2026-12-31T15:00:00-06:00"),
    randomId: () => "7k2q",
    warn: () => {},
  });
  assert.deepEqual(result, { status: 409, body: { status: "closed" } });
  untouched(w);
});

test("a bot that fills the hidden website field writes nothing", async () => {
  const w = world();
  assert.equal((await partnerSignup(w, { ...sarah, website: "https://spam.example" })).status, 400);
  untouched(w);
});

test("without the staff addresses or any key, the signup fails before writing anything", async () => {
  for (const missing of ["notifyTo", "highLevelToken", "highLevelLocationId", "givebutterApiKey", "resendApiKey"]) {
    const w = world();
    const result = await partnerSignup(w, sarah, { [missing]: "" });
    assert.deepEqual(result, { status: 500, body: { status: "error" } }, missing);
    untouched(w);
  }
});

const jamie = { firstName: "Jamie", email: "jamie@example.com", mobile: "256-555-0142" };

const callerSignup = (w: ReturnType<typeof world>, body: unknown = jamie, id = "7k2q") =>
  signUp("sales", body, { fetch: w.fetch, env, now: () => beforeClose, randomId: () => id, warn: () => {} });

test("a new caller gets a personal link that credits their sales, and staff and the caller are emailed", async () => {
  const w = world();
  assert.deepEqual(await callerSignup(w), {
    status: 200,
    body: {
      status: "ok",
      link: "https://events.onehouseproject.com/nye?utm_source=phone-team&utm_content=jamie-7k2q",
      repeat: false,
    },
  });
  assert.deepEqual(w.contacts[0].tags.sort(), ["nye-2026-caller-jamie-7k2q", "nye-2026-phone-team-signup"]);
  assert.deepEqual(
    w.outbox.map((m) => [m.to, m.subject]),
    [
      [["owner@example.org", "erin@example.org"], "Phone team signup: Jamie"],
      [["jamie@example.com"], "Welcome to the gala phone team"],
    ],
  );
  assert.deepEqual(w.created, [], "callers get no discount code");
});

test("a caller who signs up again keeps the same link", async () => {
  const w = world();
  await callerSignup(w);
  const again = await callerSignup(w, jamie, "zzzz");
  assert.equal((again.body as { link: string }).link.endsWith("utm_content=jamie-7k2q"), true);
  assert.equal((again.body as { repeat: boolean }).repeat, true);
  assert.equal(w.outbox.length, 2);
});

test("a caller is asked only for first name, email and mobile", async () => {
  const w = world();
  assert.deepEqual((await callerSignup(w, { firstName: "", email: "", mobile: "" })).body, {
    status: "invalid",
    fieldErrors: {
      firstName: "Enter your first name.",
      email: "Enter a valid email address, like name@example.com.",
      mobile: "Enter a 10-digit US mobile number.",
    },
  });
  untouched(w);
});
