// PROTOTYPE (2026-12-11): the design choices the owner picks from on /nye/review. Once the
// owner approves, the picks become the page's only version and this folder and the route go.

export type PageOptions = {
  stage: "redCarpet" | "danceFloor" | "banner" | "video";
  heroPrize: "line" | "ribbon" | "none";
  drawingAt: "afterCause" | "beforeClosing" | "afterRunOfShow";
  drawingLook: "card" | "band";
  chips: "lit" | "quiet";
  popup: "onAsk" | "auto";
};

type Choice<K extends keyof PageOptions> = {
  value: PageOptions[K];
  label: string;
  /** One line on what this choice trades, shown when it is picked. */
  note: string;
};

type Group<K extends keyof PageOptions> = {
  key: K;
  label: string;
  /** Where on the page to look, for the jump link. */
  anchor: string;
  choices: Choice<K>[];
};

/** The first choice in each group is the recommendation. */
export const GROUPS: { [K in keyof PageOptions]: Group<K> }[keyof PageOptions][] = [
  {
    key: "stage",
    label: "Hero picture, with the video off",
    anchor: "#top",
    choices: [
      {
        value: "redCarpet",
        label: "Red carpet",
        note: "A couple arriving through the lobby. Shows the night with no table or chip, and the 8 PM stop drops its copy of the photo.",
      },
      {
        value: "danceFloor",
        label: "Dance floor",
        note: "More energy, but a felt table shows at the edge and a glass is raised. The DJ stop drops its copy of the photo.",
      },
      {
        value: "banner",
        label: "Lobby fireplace",
        note: "Guests with drinks by the fireplace. Calm, and it repeats the run of show's opening picture.",
      },
      {
        value: "video",
        label: "The video, as today",
        note: "For comparison only. The video's script sells the $6,000 prize, so it stays off until that section is cut.",
      },
    ],
  },
  {
    key: "heroPrize",
    label: "The drawing on the first screen",
    anchor: "#top",
    choices: [
      {
        value: "line",
        label: "Quiet line",
        note: "\"Free drawing for a $6,000 kitchen design. No ticket needed.\" after the ticket options. No \"win\" on the screen with the price.",
      },
      {
        value: "ribbon",
        label: "Gold ribbon",
        note: "The old ribbon, reworded, right under the picture and above \"$399 for two\". More pull, and the red team's top worry: prize and price on one screen.",
      },
      {
        value: "none",
        label: "Nothing",
        note: "The drawing shows only in its own section further down. Safest, and the fewest entries.",
      },
    ],
  },
  {
    key: "drawingAt",
    label: "Where the drawing section sits",
    anchor: "#win",
    choices: [
      {
        value: "afterCause",
        label: "After the cause",
        note: "The cause section stands between the tickets and the drawing, so the drawing never reads as a fourth ticket.",
      },
      {
        value: "beforeClosing",
        label: "After the FAQ",
        note: "Near the end, for visitors who scrolled past every ticket. Fewer people reach it.",
      },
      {
        value: "afterRunOfShow",
        label: "After the run of show",
        note: "Higher up, closest to where the prize used to be. More pull, and it sits right above the venue and the tickets.",
      },
    ],
  },
  {
    key: "drawingLook",
    label: "How big the drawing section is",
    anchor: "#win",
    choices: [
      {
        value: "card",
        label: "Full card",
        note: "The old prize card with the Compass slides, the facts and the donor credit, now with an Enter free button.",
      },
      {
        value: "band",
        label: "Compact band",
        note: "One row: a kitchen photo, the $6,000, the small print and the button. Lower key, less to read.",
      },
    ],
  },
  {
    key: "chips",
    label: "The 3x chips row",
    anchor: "#tickets",
    choices: [
      {
        value: "lit",
        label: "Lit, as today",
        note: "\"Starting play chips\" with an info bubble saying chips win nothing. The 3x keeps its glow and its place.",
      },
      {
        value: "quiet",
        label: "Dimmed",
        note: "The 3x loses its glow and moves below seating; the hotel room row glows instead. Buys little once chips win nothing.",
      },
    ],
  },
  {
    key: "popup",
    label: "The entry pop-up",
    anchor: "#win",
    choices: [
      {
        value: "onAsk",
        label: "Only when asked",
        note: "Opens from the hero line, the section's button or /nye#giveaway. A ticket ad lands on the page, not on a prize.",
      },
      {
        value: "auto",
        label: "By itself",
        note: "Opens half a second after the page loads, as the Dec 4 giveaway did. Most entries, and a $6,000 prize over a ticket ad's landing page.",
      },
    ],
  },
];

/** The recommended page: the first choice in every group. */
export const RECOMMENDED: PageOptions = {
  stage: "redCarpet",
  heroPrize: "line",
  drawingAt: "afterCause",
  drawingLook: "card",
  chips: "lit",
  popup: "onAsk",
};

/** The picks in the address, each checked against its group; anything else is the recommendation. */
export function readOptions(params: Record<string, string | string[] | undefined>): PageOptions {
  const picked = { ...RECOMMENDED } as Record<keyof PageOptions, string>;
  for (const group of GROUPS) {
    const raw = params[group.key];
    const value = Array.isArray(raw) ? raw[0] : raw;
    if (group.choices.some((choice) => choice.value === value)) picked[group.key] = value as string;
  }
  return picked as PageOptions;
}
