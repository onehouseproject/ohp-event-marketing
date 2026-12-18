import { GIVEAWAY } from "../../event";

// The prize cards' words. The drawing is free and every ticket buyer is entered automatically;
// the auction is bid on, never won. Neither mentions chips, cards or casino words (Meta review,
// 2026-12-11).

/** The kitchen card's words (owner): an appeal-first title and one line. */
export const KITCHEN_CARD = {
  // Final review (2026-12-18): "design", not "designer" (cold readers took it for a person),
  // and the eyebrow no longer repeats the title.
  eyebrow: `Free drawing · ${GIVEAWAY.prizeValue}`,
  title: "Win a kitchen design",
  verb: "Win",
  object: "a kitchen design",
  line: "Every ticket purchase is automatically entered.",
  donor: "Compass Design Studio",
} as const;

export const BEACH_CARD = {
  eyebrow: "South Padre Island · At the gala",
  title: "Bid on a luxury vacation",
  verb: "Bid on",
  object: "a luxury vacation",
  line: "Silent auction for a beach vacation.",
  donor: "Stan and Sandra Browning",
} as const;
