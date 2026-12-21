// Finds or creates a partner's or caller's HighLevel contact and adds tags (API v2,
// services.leadconnectorhq.com). No imports, so `node --test` loads it directly.
//
// Never call /contacts/upsert, which overwrites a matched contact's tags and fields. A matched
// contact keeps what it has: only empty names and an empty phone are filled. Errors carry the
// step and status only, never anything the person typed.

const BASE_URL = "https://services.leadconnectorhq.com";
// The Version header from HighLevel's published OpenAPI spec for the contacts endpoints.
const API_VERSION = "2021-07-28";
const TIMEOUT_MS = 8000;

export type Person = {
  firstName: string;
  /** Empty when the form didn't ask for one; then it is never written. */
  lastName: string;
  email: string;
  /** `+1XXXXXXXXXX`, or null. */
  phone: string | null;
};

/** A contact as the signup needs it: its ID and the tags it already has, lowercased. */
export type Contact = { id: string; tags: string[] };

export class HighLevelError extends Error {
  constructor(label: string, status: number | string) {
    super(`HighLevel ${label} failed: ${status}`);
    this.name = "HighLevelError";
  }
}

type Reply = { status: number; ok: boolean; json: unknown };

function blank(value: unknown): boolean {
  return typeof value !== "string" || value.trim() === "";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

/** A refused optional write the signup survived. Fixed fields only: nothing typed, no vendor text. */
export type Refusal = { event: "signup-optional-write-refused"; step: "create" | "fill"; status: number; outcome: string };

const logRefusal = (refusal: Refusal) => console.warn(`Signup: ${JSON.stringify(refusal)}`);

/** A refusal about the data sent, which repeats on every retry. */
const refused = (status: number) => status === 400 || status === 422;

export function highLevelContacts({
  token,
  locationId,
  fetch,
  warn = logRefusal,
}: {
  token: string;
  locationId: string;
  fetch: typeof globalThis.fetch;
  /** Where refusals the signup survived are reported. The tests pass a recorder. */
  warn?: (refusal: Refusal) => void;
}) {
  async function call(method: "GET" | "POST" | "PUT", path: string, label: string, body?: unknown): Promise<Reply> {
    let response: Response;
    try {
      response = await fetch(`${BASE_URL}${path}`, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          Version: API_VERSION,
          Accept: "application/json",
          ...(body === undefined ? {} : { "Content-Type": "application/json" }),
        },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
    } catch {
      throw new HighLevelError(label, "network error or timeout");
    }
    let json: unknown = null;
    try {
      json = await response.json();
    } catch {
      // An empty or non-JSON body.
    }
    return { status: response.status, ok: response.ok, json };
  }

  function need(reply: Reply, label: string): Reply {
    if (!reply.ok) throw new HighLevelError(label, reply.status);
    return reply;
  }

  function contactIn(json: unknown): Record<string, unknown> | null {
    const contact = isRecord(json) && isRecord(json.contact) ? json.contact : null;
    return contact && typeof contact.id === "string" ? contact : null;
  }

  /** The full contact with this email, or null. The search reply's shape is undocumented, so the contact is loaded. */
  async function search(email: string): Promise<Record<string, unknown> | null> {
    const label = "GET /contacts/search/duplicate";
    const query = new URLSearchParams({ locationId, email });
    const found = contactIn(need(await call("GET", `/contacts/search/duplicate?${query}`, label), label).json);
    if (!found) return null;
    const loaded = await load(String(found.id));
    if (!hasEmail(loaded, email)) throw new HighLevelError("GET /contacts/{id}", "contact email does not match");
    return loaded;
  }

  async function load(id: string): Promise<Record<string, unknown>> {
    const label = "GET /contacts/{id}";
    const loaded = contactIn(need(await call("GET", `/contacts/${encodeURIComponent(id)}`, label), label).json);
    if (!loaded) throw new HighLevelError(label, "unexpected response");
    return loaded;
  }

  const hasEmail = (contact: Record<string, unknown>, email: string) =>
    String(contact.email ?? "").trim().toLowerCase() === email;

  /** Fills an existing contact's empty names and phone. A refusal costs only the courtesy, never the signup. */
  async function fillBlanks(existing: Record<string, unknown>, person: Person): Promise<void> {
    const names: Record<string, string> = {};
    if (blank(existing.firstName)) names.firstName = person.firstName;
    if (blank(existing.lastName) && person.lastName) names.lastName = person.lastName;
    const phone = blank(existing.phone) && person.phone ? person.phone : null;
    const fill = phone ? { ...names, phone } : names;
    if (Object.keys(fill).length === 0) return;

    const label = "PUT /contacts/{id}";
    const path = `/contacts/${encodeURIComponent(String(existing.id))}`;
    const reply = await call("PUT", path, label, fill);
    if (reply.ok) return;
    if (!refused(reply.status)) throw new HighLevelError(label, reply.status);
    // The phone is the only field that can clash with another contact, so the names go alone.
    let outcome = "skipped";
    if (phone && Object.keys(names).length > 0) {
      const retry = await call("PUT", path, label, names);
      if (retry.ok) outcome = "names-only";
      else if (!refused(retry.status)) throw new HighLevelError(label, retry.status);
    }
    warn({ event: "signup-optional-write-refused", step: "fill", status: reply.status, outcome });
  }

  const tagsOf = (contact: Record<string, unknown>) =>
    Array.isArray(contact.tags) ? contact.tags.map((t) => String(t).toLowerCase()) : [];

  async function findOrCreate(person: Person, source: string): Promise<Contact> {
    const existing = await search(person.email);
    if (existing) {
      await fillBlanks(existing, person);
      return { id: String(existing.id), tags: tagsOf(existing) };
    }

    const label = "POST /contacts/";
    const create = (withPhone: boolean) =>
      call("POST", "/contacts/", label, {
        locationId,
        firstName: person.firstName,
        ...(person.lastName ? { lastName: person.lastName } : {}),
        email: person.email,
        ...(withPhone && person.phone ? { phone: person.phone } : {}),
        source,
      });
    const made = (reply: Reply): Contact => {
      const contact = contactIn(need(reply, label).json);
      if (!contact) throw new HighLevelError(label, "unexpected response");
      return { id: String(contact.id), tags: [] };
    };

    const reply = await create(true);
    if (reply.ok) return made(reply);
    if (reply.status !== 400) throw new HighLevelError(label, reply.status);

    // A 400 is a duplicate. Another request may have just created this email's contact; if not,
    // the phone belongs to someone else, and this contact is made without it.
    const meta = isRecord(reply.json) && isRecord(reply.json.meta) ? reply.json.meta : null;
    if (meta && typeof meta.contactId === "string") {
      const named = await load(meta.contactId);
      if (hasEmail(named, person.email)) return { id: String(named.id), tags: tagsOf(named) };
    }
    const raced = await search(person.email);
    if (raced) return { id: String(raced.id), tags: tagsOf(raced) };
    if (!person.phone) throw new HighLevelError(label, "400, duplicate not recoverable");
    const again = await create(false);
    warn({ event: "signup-optional-write-refused", step: "create", status: 400, outcome: "created-without-phone" });
    return made(again);
  }

  /** Adds the tags the contact doesn't already have. HighLevel stores tags lowercased. */
  async function addTags(contact: Contact, tags: string[]): Promise<void> {
    const have = new Set(contact.tags.map((t) => t.toLowerCase()));
    const missing = tags.filter((t) => !have.has(t.toLowerCase()));
    if (missing.length === 0) return;
    const label = "POST /contacts/{id}/tags";
    need(await call("POST", `/contacts/${encodeURIComponent(contact.id)}/tags`, label, { tags: missing }), label);
  }

  return { findOrCreate, addTags };
}
