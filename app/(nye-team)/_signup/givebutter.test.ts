import assert from "node:assert/strict";
import { test } from "node:test";
import { issuePartnerCode } from "./givebutter.ts";

const discount = {
  amount: 25,
  items: ["2543302", "2543305", "2629911", "2543857"],
  expiresAt: "2026-12-31T21:00:00.000Z",
};

type Recorded = { method: string; path: string; body: Record<string, unknown> | null };
type Reply = { status?: number; json?: unknown };

/** A fake Givebutter API: campaign 777 has code RE4TYY and the discount codes in `taken`. */
function givebutter({ taken = [] as string[], refuse = [] as string[] } = {}) {
  const calls: Recorded[] = [];
  const codes = [...taken];
  const fetchFn = (async (url: string | URL | Request, init?: RequestInit) => {
    const path = String(url).replace("https://api.givebutter.com", "");
    const call: Recorded = {
      method: init?.method ?? "GET",
      path,
      body: typeof init?.body === "string" ? JSON.parse(init.body) : null,
    };
    calls.push(call);
    let reply: Reply = { status: 404 };
    if (path.startsWith("/v1/campaigns?")) {
      reply = { json: { data: [{ id: 12, code: "OTHER1" }, { id: 777, code: "RE4TYY" }], links: { next: null } } };
    } else if (call.method === "GET" && path.startsWith("/v1/campaigns/777/discount-codes")) {
      // Two codes a page, so a long list spans pages as Givebutter's does.
      const page = Number(new URL(path, "https://x").searchParams.get("page") ?? "1");
      const data = codes.slice((page - 1) * 2, page * 2).map((code) => ({ code }));
      const next = page * 2 < codes.length ? `https://api.givebutter.com${path.split("?")[0]}?page=${page + 1}` : null;
      reply = { json: { data, links: { next } } };
    } else if (call.method === "POST" && path === "/v1/campaigns/777/discount-codes") {
      const code = String(call.body?.code);
      if (refuse.includes(code)) reply = { status: 422, json: { message: "The code has already been taken." } };
      else {
        codes.push(code);
        reply = { json: { id: "d1", code } };
      }
    }
    return new Response(JSON.stringify(reply.json ?? {}), { status: reply.status ?? 200 });
  }) as typeof fetch;
  return { calls, fetch: fetchFn };
}

const issue = (gb: ReturnType<typeof givebutter>, firstName: string) =>
  issuePartnerCode({ apiKey: "k", fetch: gb.fetch, campaignCode: "RE4TYY", firstName, discount });

const created = (gb: ReturnType<typeof givebutter>) =>
  gb.calls.filter((c) => c.method === "POST").map((c) => c.body);

test("a new partner gets FIRSTNAME25: $25 off each eligible ticket or package until sales close", async () => {
  const gb = givebutter();
  assert.equal(await issue(gb, "Sarah"), "SARAH25");
  assert.deepEqual(created(gb), [
    {
      code: "SARAH25",
      type: "fixed",
      amount: 25,
      active: true,
      items: ["2543302", "2543305", "2629911", "2543857"],
      include_future: false,
      uses: null,
      expires_at: "2026-12-31T21:00:00.000Z",
    },
  ]);
});

test("a second Sarah gets SARAH25B, since codes ignore case and sarah25 is taken", async () => {
  const gb = givebutter({ taken: ["sarah25"] });
  assert.equal(await issue(gb, "Sarah"), "SARAH25B");
});

test("a third Sarah gets SARAH25C, even when the taken codes span several pages", async () => {
  const gb = givebutter({ taken: ["VIPFRIENDS", "BOB25", "SARAH25", "SARAH25B"] });
  assert.equal(await issue(gb, "Sarah"), "SARAH25C");
});

test("codes are plain capital letters a buyer can type, whatever the name looks like", async () => {
  const cases: [string, string][] = [
    ["José", "JOSE25"],
    ["Mary-Kate", "MARYKATE25"],
    [" o'Neil ", "ONEIL25"],
    ["李", "PARTNER25"],
    ["Bartholomewandrew", "BARTHOLOMEWA25"],
  ];
  for (const [name, code] of cases) assert.equal(await issue(givebutter(), name), code, name);
});

test("when another signup takes SARAH25 a moment first, this partner gets SARAH25B", async () => {
  const gb = givebutter({ refuse: ["SARAH25"] });
  assert.equal(await issue(gb, "Sarah"), "SARAH25B");
});

test("a Givebutter outage fails the signup instead of inventing a code", async () => {
  const down = (async () => new Response("{}", { status: 503 })) as typeof fetch;
  await assert.rejects(
    issuePartnerCode({ apiKey: "k", fetch: down, campaignCode: "RE4TYY", firstName: "Sarah", discount }),
    /Givebutter GET \/v1\/campaigns failed: 503/,
  );
});
