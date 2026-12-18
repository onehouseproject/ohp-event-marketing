import type { Option } from "../variants";

// PROTOTYPE, round 3 (2026-12-17). Five ways to arrange /nye for a visitor arriving from a Meta
// ad that promised the $399 Stay & Play, the $3 hotel room and the free kitchen design drawing
// (`?order=1..5`). Every option keeps the free drawing sign-up (`drawing`, `id="win"`) after the
// tickets and the questions, so nobody signs up and leaves (owner). `extras` is the standalone
// kitchen-and-beach section; some extras options render nothing there, and every order reads
// well without it. Round 1's five orders are saved in tmp/nye-prototype-round-1/.

export type SectionKey =
  | "hero"
  | "hooks"
  | "show"
  | "venue"
  | "tickets"
  | "extras"
  | "cause"
  | "questions"
  | "more"
  | "drawing"
  | "closing";

export type HeroLayout = "stack" | "split";

export const ORDERS: Record<Option, { name: string; thesis: string; hero: HeroLayout; sections: SectionKey[] }> = {
  1: {
    name: "Today's order",
    thesis: "The baseline: sell the night, the hotel and the extras, then the tickets.",
    hero: "stack",
    sections: ["hero", "show", "venue", "extras", "tickets", "cause", "questions", "drawing", "closing"],
  },
  2: {
    name: "Tickets first",
    thesis: "The ad already sold the night: the prices come straight after the hero, the story after.",
    hero: "stack",
    sections: ["hero", "tickets", "extras", "show", "venue", "cause", "questions", "drawing", "closing"],
  },
  3: {
    name: "Ad hooks strip",
    thesis: "Repeat the ad's three hooks as tiles under the hero, then answer them: tickets, then extras.",
    hero: "stack",
    sections: ["hero", "hooks", "tickets", "extras", "show", "venue", "cause", "questions", "drawing", "closing"],
  },
  4: {
    name: "Short page, story folded",
    thesis: "A warm click needs price, extras and answers; the night, the hotel and the cause fold away.",
    hero: "stack",
    sections: ["hero", "tickets", "extras", "questions", "more", "drawing", "closing"],
  },
  5: {
    name: "Offer beside photo",
    thesis: "On a wide screen the picker and button sit beside the photo, all in the first screen.",
    hero: "split",
    sections: ["hero", "extras", "show", "venue", "tickets", "cause", "questions", "drawing", "closing"],
  },
};
