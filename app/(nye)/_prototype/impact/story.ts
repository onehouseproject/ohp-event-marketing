// PROTOTYPE, round 9 (2026-12-17); round 10: head 4 retitled "Why it matters" with the owner's
// caption, and the checklist labels are just "Build" and "Staff" (owner). The impact section's words, from the owner's facts only: no
// invented numbers, dates, partners, goals or percent raised. The first house's bed count is not
// known, so nothing gives it one.

export const MISSION_URL = "https://www.onehouseproject.com/";

export type Head = { eyebrow: string; title: string; caption: string };

/** `?impactHead=1..5`: the section's title and caption, each a different angle on the impact. */
export const HEADS: Record<1 | 2 | 3 | 4 | 5, Head> = {
  1: {
    eyebrow: "Where the money goes",
    title: "A room and a job, for people starting over",
    caption: "Your ticket helps open housing near downtown Huntsville where every resident also has a job.",
  },
  2: {
    eyebrow: "Where the money goes",
    title: "One piece left: the money to build",
    caption: "The land, the contractors and the operators are lined up. Ticket sales pay for the remodel and the new rooms.",
  },
  3: {
    eyebrow: "Your impact",
    title: "We have the land. Your ticket builds the rooms.",
    caption: "Workforce housing near downtown Huntsville, where people can live and work at the same time.",
  },
  4: {
    eyebrow: "Your impact",
    title: "Why it matters",
    caption: "Help us open a workforce housing facility in Huntsville.",
  },
  5: {
    eyebrow: "Where the money goes",
    title: "Live here. Work here. Start over here.",
    caption: "We're building housing where every room comes with a job. Tonight pays for the building.",
  },
};

/** Where a piece of the plan stands: in hand, the gala's job, or covered by others. */
export type Status = "have" | "need" | "covered";

export type Piece = {
  id: string;
  icon: string;
  label: string;
  /** For the progress track on a phone. */
  short: string;
  text: string;
  status: Status;
  /** The status board's chip. */
  chip: string;
};

/** Where the plan stands today, in order. Only the build is what the gala raises money for. */
export const PIECES: Piece[] = [
  {
    id: "land",
    icon: "tree",
    label: "Land",
    short: "Land",
    text: "Donated by a board member",
    status: "have",
    chip: "Secured",
  },
  {
    id: "builders",
    icon: "hammer",
    label: "Contractors",
    short: "Builders",
    text: "Lined up at favorable pricing",
    status: "have",
    chip: "Secured",
  },
  {
    id: "operators",
    icon: "handshake",
    label: "Operators",
    short: "Operators",
    text: "Ready to run it",
    status: "have",
    chip: "Ready",
  },
  {
    id: "build",
    icon: "house-line",
    label: "Build",
    short: "Build",
    text: "Finish the remodel and new rooms",
    status: "need",
    chip: "Funding now",
  },
  {
    id: "staff",
    icon: "users-three",
    label: "Staff",
    short: "Staff",
    text: "Covered by partners and the board",
    status: "covered",
    chip: "Committed",
  },
];

export const piece = (id: string) => PIECES.find((p) => p.id === id) ?? PIECES[0];

/** The tag on the one piece the gala pays for. */
export const YOUR_TICKET = "Your ticket goes here";

/** The plan's two steps, for the room-and-a-job panel. */
export const PLAN = [
  { icon: "house-line", text: "First, remodel a house" },
  { icon: "buildings", text: "Then, 36 beds off Drake Avenue" },
] as const;

export type Who = { id: "recovery" | "homeless" | "veterans" | "fixed"; icon: string; label: string; line: string };

/** Who the housing is for. Round 9 (owner): "Recovery" for sober living, "Homeless" for the
 * Downtown Rescue Mission (no organization named), no court-mandated or older-adults pills.
 * Round 10: `line` names the person whose journey the pill tells (journeySteps.ts). */
export const WHO: Who[] = [
  { id: "recovery", icon: "plant", label: "Recovery", line: "Someone coming out of recovery" },
  { id: "homeless", icon: "hand-heart", label: "Homeless", line: "Someone coming from homelessness" },
  { id: "veterans", icon: "medal", label: "Veterans", line: "A veteran who needs a home" },
  { id: "fixed", icon: "wallet", label: "Fixed income", line: "Someone on a fixed income" },
];
