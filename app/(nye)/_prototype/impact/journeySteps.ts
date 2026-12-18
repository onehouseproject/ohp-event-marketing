// PROTOTYPE, round 10 (2026-12-17). The workforce housing model and each person's journey, for
// the five `?journey=` designs in Journey.tsx. Owner's facts only. Services are what residents
// are connected to through case management: nothing here promises One House Project itself
// gives medical care or therapy. People-first words; never "low-skill".
//
// The owner's journey template listed "Get placed" twice (steps 2 and 4); it is one step here,
// "Move in", after the referral, so the journey has eight steps, not nine.

export type WhoId = "recovery" | "homeless" | "veterans" | "fixed";

export type JourneyStep = {
  id: string;
  icon: string;
  /** The step's name in a list or a stepper. */
  title: string;
  /** One or two words, for the rail's labels. */
  short: string;
  /** Which of the three phases it belongs to. */
  phase: "land" | "work" | "career";
  /** The words every person shares, unless their own line replaces it. Empty when the title
   * says it all (final review, 2026-12-18: no line that only repeats its step's name). */
  shared: string;
  /** A person's own line for this step, where the owner gave detail. */
  own?: Partial<Record<WhoId, string>>;
};

export const STEPS: JourneyStep[] = [
  {
    id: "leave",
    icon: "door-open",
    title: "A way out",
    short: "Way out",
    phase: "land",
    shared: "Ready for a fresh start.",
    own: {
      recovery: "Out of recovery and needs a place to land.",
      homeless: "Leaving homelessness, often with nothing.",
      veterans: "Ready to settle, with community around them.",
      fixed: "On a fixed income, sometimes with health limits.",
    },
  },
  {
    id: "referral",
    icon: "handshake",
    title: "A referral",
    short: "Referral",
    phase: "land",
    shared: "Referred by a local nonprofit or church.",
    own: {
      homeless: "Referred by a local nonprofit or church, with a case manager.",
    },
  },
  {
    id: "move-in",
    icon: "key",
    title: "Move in",
    short: "Move in",
    phase: "land",
    shared: "A private room in affordable co-housing.",
    own: {
      recovery: "A private room, accountability and sober coaching.",
      homeless: "A bed and the basics on day one, linked to medical care.",
      veterans: "A private room, connected to rides, healthcare and therapy.",
      fixed: "An affordable private room.",
    },
  },
  {
    id: "gig",
    icon: "lightning",
    title: "Paid gig work",
    short: "Gig work",
    phase: "work",
    shared: "",
    own: {
      homeless: "Work that needs little training.",
      fixed: "Work that fits their health.",
    },
  },
  {
    id: "partner",
    icon: "users-three",
    title: "A workforce partner",
    short: "Partner",
    phase: "work",
    shared: "",
  },
  {
    id: "training",
    icon: "student",
    title: "Training toward a career",
    short: "Training",
    phase: "work",
    shared: "",
  },
  {
    id: "career",
    icon: "trend-up",
    title: "A career",
    short: "Career",
    phase: "career",
    shared: "",
  },
  {
    id: "independent",
    icon: "house-line",
    title: "A place of their own",
    short: "Independent",
    phase: "career",
    shared: "",
  },
];

export const lineFor = (step: JourneyStep, who: WhoId) => step.own?.[who] ?? step.shared;

export const PHASES = [
  { id: "land", icon: "bed", label: "Land", text: "A safe place to land" },
  { id: "work", icon: "briefcase", label: "Work", text: "Paid work and training" },
  { id: "career", icon: "trend-up", label: "Career", text: "A career, then a home of their own" },
] as const;

/** The workforce housing model, as icon rows (owner's words, cut to one short line each). */
export const MODEL = [
  { icon: "house-simple", text: "A step above shelters and low-income housing" },
  { icon: "users", text: "A private room in shared, affordable housing" },
  { icon: "coins", text: "A job at a livable wage from the start" },
  { icon: "student", text: "Training toward a career" },
  { icon: "lifebuoy", text: "A case manager in their corner" },
  { icon: "handshake", text: "Referrals from Huntsville nonprofits" },
] as const;

/** One line that sums up the model, for designs with no room for the rows. */
export const MODEL_LINE =
  "Workforce housing: a private room in affordable co-housing, a job at a livable wage, training toward a career and a case manager.";
