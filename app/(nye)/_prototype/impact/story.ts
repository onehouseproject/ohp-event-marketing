// The "Why it matters" section's words, from the owner's facts only: no invented numbers, dates,
// partners, goals or percent raised. The first house's bed count is not known, so nothing gives
// it one. The checklist labels are just "Build" and "Staff" (owner).

export const MISSION_URL = "https://www.onehouseproject.com/";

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
