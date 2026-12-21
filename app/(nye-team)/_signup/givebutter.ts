// Creates a community partner's discount code in Givebutter (public API v1, api.givebutter.com).
// No imports, so `node --test` loads it directly. The route passes in the key, `fetch` and the
// discount from recruit.ts.

const BASE_URL = "https://api.givebutter.com";
const TIMEOUT_MS = 8000;
const MAX_PAGES = 50;
const MAX_WORD = 12;
const CREATE_ATTEMPTS = 3;
const SUFFIXES = "BCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export type PartnerDiscount = {
  /** Dollars off each eligible ticket or bundle (Givebutter takes a fixed code off each one). */
  amount: number;
  /** The Givebutter item IDs the code covers. */
  items: readonly string[];
  /** When the code stops working, as an ISO time. */
  expiresAt: string;
};

/** Thrown for any Givebutter failure. The message holds the step and status, never a name. */
export class GivebutterError extends Error {
  constructor(label: string, status: number | string) {
    super(`Givebutter ${label} failed: ${status}`);
    this.name = "GivebutterError";
  }
}

type Reply = { status: number; ok: boolean; json: unknown };

/**
 * The first name as plain capital letters, A to Z only, so anyone can type the code: accents
 * dropped, other characters removed, at most 12 letters. PARTNER when nothing is left.
 */
function codeWord(firstName: string): string {
  const letters = firstName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/[^A-Z]/g, "")
    .slice(0, MAX_WORD);
  return letters || "PARTNER";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function issuePartnerCode({
  apiKey,
  fetch,
  campaignCode,
  firstName,
  discount,
}: {
  apiKey: string;
  fetch: typeof globalThis.fetch;
  /** The campaign's short code (RE4TYY). The API wants its numeric ID, looked up from this. */
  campaignCode: string;
  firstName: string;
  discount: PartnerDiscount;
}): Promise<string> {
  async function call(method: "GET" | "POST", path: string, label: string, body?: unknown): Promise<Reply> {
    let response: Response;
    try {
      response = await fetch(`${BASE_URL}${path}`, {
        method,
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Accept: "application/json",
          ...(body === undefined ? {} : { "Content-Type": "application/json" }),
        },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
    } catch {
      throw new GivebutterError(label, "network error or timeout");
    }
    let json: unknown = null;
    try {
      json = await response.json();
    } catch {
      // An empty or non-JSON body.
    }
    return { status: response.status, ok: response.ok, json };
  }

  /** Every record of a paginated list, page by page, until Givebutter reports no next page. */
  async function listAll(path: string, label: string): Promise<Record<string, unknown>[]> {
    const all: Record<string, unknown>[] = [];
    for (let page = 1; page <= MAX_PAGES; page++) {
      const reply = await call("GET", `${path}?page=${page}`, label);
      if (!reply.ok) throw new GivebutterError(label, reply.status);
      const body = isRecord(reply.json) ? reply.json : {};
      if (Array.isArray(body.data)) all.push(...body.data.filter(isRecord));
      const links = isRecord(body.links) ? body.links : {};
      if (!links.next) return all;
    }
    throw new GivebutterError(label, `more than ${MAX_PAGES} pages`);
  }

  async function campaignId(): Promise<string> {
    const label = "GET /v1/campaigns";
    const found = (await listAll("/v1/campaigns", label)).find((c) => c.code === campaignCode);
    if (!found) throw new GivebutterError(label, "campaign not found");
    return String(found.id);
  }

  /** Every code the campaign already has, uppercased: Givebutter matches codes ignoring case. */
  async function existingCodes(id: string): Promise<Set<string>> {
    const label = "GET /v1/campaigns/{id}/discount-codes";
    const codes = await listAll(`/v1/campaigns/${id}/discount-codes`, label);
    return new Set(codes.map((c) => String(c.code).toUpperCase()));
  }

  const id = await campaignId();
  const taken = await existingCodes(id);
  const base = `${codeWord(firstName)}${discount.amount}`;
  // SARAH25, then SARAH25B to SARAH25Z. A 422 on create means another signup took the code since
  // the list was read, so the next free one is tried, a few times at most.
  const candidates = [base, ...SUFFIXES.map((letter) => base + letter)].filter((c) => !taken.has(c));
  const label = "POST /v1/campaigns/{id}/discount-codes";
  for (const code of candidates.slice(0, CREATE_ATTEMPTS)) {
    const reply = await call("POST", `/v1/campaigns/${id}/discount-codes`, label, {
      code,
      type: "fixed",
      amount: discount.amount,
      active: true,
      items: discount.items,
      include_future: false,
      uses: null,
      expires_at: discount.expiresAt,
    });
    if (reply.ok) return code;
    if (reply.status !== 422) throw new GivebutterError(label, reply.status);
  }
  throw new GivebutterError(label, "no free code");
}
