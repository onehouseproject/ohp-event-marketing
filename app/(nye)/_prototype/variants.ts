// PROTOTYPE, throwaway (branch nye-pricing-prototype). After round 10 (2026-12-17) every question
// is answered: the owner picked Model + story (journey 5), Row tint (statusMark 3) and Support the
// mission (support 3), so DIMENSIONS is empty and the floating PrototypeBar hides. Locked from earlier rounds (owner): the countdown copy
// (copy 1), "Claim your night", the kitchen and beach cards (extras 2) titled "Win. Bid.", the ad
// hooks order (order 3) as photo tiles (hooks 4), four receipts (tickets 2), titles on the photos
// (cardTitle 3), the compact timeline (show 1), the featured-pair hero (hero 4) with the corner
// sash (flag 1), the venue pin in check-in (venue 3), the gift tag (more 4), the photo strip
// location (location 2), the "You save" rider (rider 3), the pill + button sticky bar (sticky 2),
// the "Who it's for" impact (impact 5) titled "Why it matters" (impactHead 4), the checklist
// (progress 1) and the signpost cues (cues 5). `math` still names the tabbed receipt some old
// code reads. Rounds 1 to 9 are saved in tmp/nye-prototype-round-N/ in the main checkout. When
// the owner picks, fold the winners into the real components and drop this folder from main.

/** No open questions: round 10's picks are locked below. The bar hides when this is empty. */
export const DIMENSIONS: Record<string, { label: string; options: readonly string[] }> = {};

/** Earlier rounds' winners, kept as fixed values so their code reads them as before. */
export const LOCKED = {
  copy: 1,
  math: 3,
  extras: 2,
  order: 3,
  tickets: 2,
  hooks: 4,
  cardTitle: 3,
  show: 1,
  hero: 4,
  flag: 1,
  venue: 3,
  more: 4,
  location: 2,
  rider: 3,
  sticky: 2,
  impact: 5,
  impactHead: 4,
  progress: 1,
  cues: 5,
  journey: 5,
  statusMark: 3,
  support: 3,
} as const;

export type Dimension = keyof typeof DIMENSIONS;
export type Option = 1 | 2 | 3 | 4 | 5;
export type Variants = Record<Dimension | keyof typeof LOCKED, Option>;

export const DIMENSION_KEYS = Object.keys(DIMENSIONS) as Dimension[];

export const DEFAULT_VARIANTS: Variants = { ...LOCKED };

/** How many options a dimension has. */
export const optionCount = (dim: Dimension) => DIMENSIONS[dim].options.length;

function toOption(value: unknown, max: number): Option | null {
  const n = Number(Array.isArray(value) ? value[0] : value);
  return n >= 1 && n <= max && Number.isInteger(n) ? (n as Option) : null;
}

/** Reads the params, falling back to option 1 for anything missing or out of range. */
export function parseVariants(params: Record<string, unknown>): Variants {
  const out = { ...DEFAULT_VARIANTS };
  for (const key of DIMENSION_KEYS) out[key] = toOption(params[key], optionCount(key)) ?? DEFAULT_VARIANTS[key];
  return out;
}
