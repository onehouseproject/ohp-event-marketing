import assert from "node:assert/strict";
import { test } from "node:test";
import { highLevelContacts, type Person } from "./highlevel.ts";

const sarah: Person = { firstName: "Sarah", lastName: "Lee", email: "sarah@example.com", phone: "+12565550100" };

type Recorded = { method: string; path: string; body: Record<string, unknown> | null };
type Reply = { status?: number; json?: unknown };
type Handler = (call: Recorded) => Reply | undefined;

/** A fake HighLevel that records every call and answers from `handler`. */
function fake(handler: Handler) {
  const calls: Recorded[] = [];
  const fetchFn = (async (url: string | URL | Request, init?: RequestInit) => {
    const call: Recorded = {
      method: init?.method ?? "GET",
      path: String(url).replace("https://services.leadconnectorhq.com", ""),
      body: typeof init?.body === "string" ? JSON.parse(init.body) : null,
    };
    calls.push(call);
    const reply = handler(call) ?? { status: 500 };
    return new Response(JSON.stringify(reply.json ?? {}), { status: reply.status ?? 200 });
  }) as typeof fetch;
  return { calls, fetch: fetchFn };
}

const client = (f: ReturnType<typeof fake>) =>
  highLevelContacts({ token: "t", locationId: "loc", fetch: f.fetch, warn: () => {} });

/** HighLevel with no contact for the email: searches find nothing and a create succeeds. */
const nobody: Handler = (c) => {
  if (c.path.startsWith("/contacts/search/duplicate")) return { json: { contact: null } };
  if (c.method === "POST" && c.path === "/contacts/") return { status: 201, json: { contact: { id: "new1" } } };
};

/** HighLevel that already holds `contact` under Sarah's email. */
function holding(contact: Record<string, unknown>): Handler {
  const stored = { id: "c1", email: "sarah@example.com", ...contact };
  return (c) => {
    if (c.path.startsWith("/contacts/search/duplicate")) return { json: { contact: { id: "c1" } } };
    if (c.method === "GET" && c.path === "/contacts/c1") return { json: { contact: stored } };
    if (c.method === "PUT") return { json: { contact: { ...stored, ...(c.body ?? {}) } } };
  };
}

test("a new person becomes a contact with their names, email, phone and where they signed up", async () => {
  const f = fake(nobody);
  const contact = await client(f).findOrCreate(sarah, "NYE partner signup");
  assert.deepEqual(contact, { id: "new1", tags: [] });
  assert.deepEqual(f.calls.find((c) => c.method === "POST")?.body, {
    locationId: "loc",
    firstName: "Sarah",
    lastName: "Lee",
    email: "sarah@example.com",
    phone: "+12565550100",
    source: "NYE partner signup",
  });
});

test("someone already in HighLevel keeps their record, and their tags come back lowercased", async () => {
  const f = fake(holding({ firstName: "Sally", lastName: "Lee", phone: "+12565559999", tags: ["NYE-2026-Event-News"] }));
  assert.deepEqual(await client(f).findOrCreate(sarah, "NYE partner signup"), { id: "c1", tags: ["nye-2026-event-news"] });
  assert.deepEqual(f.calls.filter((c) => c.method !== "GET"), []);
});

test("an existing contact's empty names and phone are filled in, and nothing else", async () => {
  const f = fake(holding({ firstName: "", lastName: null, phone: null, tags: [] }));
  await client(f).findOrCreate(sarah, "NYE partner signup");
  assert.deepEqual(f.calls.find((c) => c.method === "PUT")?.body, {
    firstName: "Sarah",
    lastName: "Lee",
    phone: "+12565550100",
  });
});

test("a phone that already belongs to someone else doesn't block the signup: the contact is made without it", async () => {
  const f = fake((c) => {
    if (c.path.startsWith("/contacts/search/duplicate")) return { json: { contact: null } };
    if (c.method === "POST" && c.body?.phone) return { status: 400, json: { meta: { matchingField: "phone", contactId: "other" } } };
    if (c.path === "/contacts/other") return { json: { contact: { id: "other", email: "someone@else.com" } } };
    if (c.method === "POST") return { status: 201, json: { contact: { id: "new2" } } };
  });
  assert.deepEqual(await client(f).findOrCreate(sarah, "NYE partner signup"), { id: "new2", tags: [] });
});

test("HighLevel refusing to fill an existing contact's phone doesn't block the signup", async () => {
  const base = holding({ firstName: "Sarah", lastName: "Lee", phone: null, tags: [] });
  const f = fake((c) => (c.method === "PUT" ? { status: 422, json: {} } : base(c)));
  assert.deepEqual(await client(f).findOrCreate(sarah, "NYE partner signup"), { id: "c1", tags: [] });
});

test("tags are added only where the contact lacks them, ignoring case", async () => {
  const f = fake((c) => (c.path.endsWith("/tags") ? { status: 201, json: {} } : undefined));
  const contact = { id: "c1", tags: ["nye-2026-partner-signup"] };
  await client(f).addTags(contact, ["NYE-2026-Partner-Signup", "nye-2026-partner-code-sarah25"]);
  await client(f).addTags(contact, ["nye-2026-partner-signup"]);
  assert.deepEqual(
    f.calls.map((c) => [c.method, c.path, c.body]),
    [["POST", "/contacts/c1/tags", { tags: ["nye-2026-partner-code-sarah25"] }]],
  );
});
