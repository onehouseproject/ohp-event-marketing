// Facts about the New Year's Eve Event that more than one file needs.

export const EVENT_NAME = "New Year's Eve Gala";

/**
 * Ticket prices as printed. The Givebutter tickets charge the same amounts, and the share
 * image (`nye/opengraph-image.png`) has the Stay & Play price drawn in.
 *
 * Three figures in the copy follow from these and are typed where they are used:
 * "$398" (two VIP tickets), "$648" (two VIP tickets and a Hotel Room bought separately)
 * and "$1" (what the room adds to two VIP tickets). Change them together.
 */
export const PRICES = {
  stayAndPlay: "$399",
  vip: "$198",
  generalAdmission: "$149",
  hotelRoom: "$250",
} as const;

/**
 * Launch pricing (owner, 2026-12-17; docs/research/2026-12-17-nye-solo-stay-pricing.md wins
 * where this disagrees). Every price on the page is a launch price until `LAUNCH.endsAt`; the
 * final-week prices are really charged after it. Say "from Dec 25" for them, never "regular"
 * or "was": these tickets have sold at the launch prices for weeks.
 *
 * Round 2 (owner, later on 2026-12-17): VIP alone is $198 at launch, not $199. The page shows
 * "full price against current price": each offer's `full` struck through beside its launch
 * price, and the countdown bar, not repeated text, says when full prices start. For the
 * bundles `full` is the parts at their own prices from Dec 25 (VIP $296, Hotel Room $250). $399 and the $3 room are in
 * the Meta ads and stay fixed through the launch. The $3 room exists only inside a bundle.
 */
export const LAUNCH = {
  /** Open item: the owner said "by Dec 24"; the live page and emails said through Dec 25. */
  endsAt: "2026-12-24T23:59:59-06:00",
  lastDay: "December 24",
  lastDayShort: "Dec 24",
  finalFrom: "Dec 25",
  /** Open item: whether the 50-package limit stays. */
  packageLimit: 50,
  /** Open item: the suggested solo cap. */
  soloCap: 15,
} as const;

export type OfferKey = "stayAndPlay" | "solo" | "vip" | "ga";

/** One priced part of a bundle. `listPrice` is the same thing bought on its own. */
export type OfferPart = {
  kind: "vip" | "room";
  label: string;
  price: number;
  listPrice?: number;
  /** Said beside the price when it needs explaining (the solo VIP at its Dec 25 price). */
  priceNote?: string;
};

export type Offer = {
  key: OfferKey;
  name: string;
  shortName: string;
  /** Who the price is for: "for two", "for one", "per person". */
  per: string;
  launch: number;
  /** The price from `LAUNCH.finalFrom`, or null if the ticket isn't sold then. */
  final: number | null;
  /** For a bundle: the parts that add up to `launch`. */
  parts?: OfferPart[];
  /** For a bundle: the same parts bought separately from Dec 25. */
  separately?: number;
  /** The full price the page strikes through: the parts at their Dec 25 prices, or the ticket's. */
  full: number;
};

export const OFFERS: Record<OfferKey, Offer> = {
  stayAndPlay: {
    key: "stayAndPlay",
    name: "Stay & Play for Two",
    shortName: "Stay & Play",
    per: "for two",
    launch: 399,
    final: 549,
    parts: [
      { kind: "vip", label: "VIP ticket", price: 198, listPrice: 296 },
      { kind: "vip", label: "VIP ticket", price: 198, listPrice: 296 },
      { kind: "room", label: "Hotel room", price: 3, listPrice: 250 },
    ],
    separately: 842,
    full: 842,
  },
  solo: {
    key: "solo",
    name: "Stay & Play Solo",
    shortName: "Solo",
    per: "for one",
    launch: 299,
    /** Open item: Solo stays on sale after Dec 25 (owner, 2026-12-17); its package price then is not set. */
    final: null,
    parts: [
      { kind: "vip", label: "VIP ticket", price: 296 },
      { kind: "room", label: "Hotel room", price: 3, listPrice: 250 },
    ],
    separately: 546,
    full: 546,
  },
  vip: {
    key: "vip",
    name: "VIP",
    shortName: "VIP",
    per: "per person",
    launch: 198,
    final: 296,
    full: 296,
  },
  ga: {
    key: "ga",
    name: "General admission",
    shortName: "General",
    per: "per person",
    launch: 149,
    final: 199,
    full: 199,
  },
};

/** The Hotel Room on its own, for guests with any ticket. Its price doesn't change. */
export const HOTEL_ROOM = { price: 250 } as const;

/** "$399" from 399. */
export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

/** One thing a ticket includes, with its Phosphor icon. */
export type Inclusion = { icon: string; text: string };

/** What each part includes (owner, 2026-11-15 and 2026-12-17). */
export const INCLUDES: Record<"vip" | "ga" | "room", Inclusion[]> = {
  vip: [
    { icon: "ticket", text: "The party, the game tables and the countdown" },
    { icon: "martini", text: "2 drink tickets: beer, wine, a cocktail or a soft drink" },
    { icon: "fork-knife", text: "Unlimited food" },
    { icon: "crown", text: "VIP area access" },
    { icon: "champagne", text: "The midnight toast" },
    { icon: "car", text: "Parking" },
  ],
  ga: [
    { icon: "ticket", text: "The party, the game tables and the countdown" },
    { icon: "champagne", text: "The midnight toast" },
    { icon: "car", text: "Parking" },
    { icon: "credit-card", text: "Food and drinks pay as you go; the bar takes cards" },
  ],
  room: [
    { icon: "bed", text: "A room upstairs the night of December 31" },
    { icon: "receipt", text: "Room tax included" },
    { icon: "coffee", text: "Breakfast for two the next morning" },
    { icon: "elevator", text: "No drive home: take the elevator" },
  ],
};

/** What one VIP ticket includes, as short lines (owner, 2026-12-17). */
export const VIP_INCLUDES = [
  "2 drink tickets",
  "Unlimited food",
  "VIP area access",
  "Midnight toast",
  "Access to the event",
  "Parking",
] as const;

/** The privacy notice. The footer and the giveaway form (#21) link it. */
export const PRIVACY_URL = "/privacy";

/** The limit on Stay & Play for Two, as one sentence. */
export const LAUNCH_LINE = "Launch prices through December 24.";

/** The same limit spelled out, for the info bubble beside "Limited time offer." */
export const LAUNCH_LIMIT_NOTE =
  "Every price on this page is a launch price through December 24. From December 25: Stay & Play for Two $549, VIP $296, general admission $199. Stay & Play Solo ends with the launch.";

/** The free drawing's new framing (owner, round 2): ticket buyers are entered automatically. */
export const DRAWING_AUTO_ENTRY = {
  hero: "Anybody who buys a ticket is automatically entered.",
  announced: "The winner is announced at the gala on New Year's Eve.",
  /** Stays beside any auto-entry claim: buying is one way in, never the only way. */
  noPurchase: "No purchase necessary. You don't need a ticket to enter: anyone can enter free at the bottom of this page.",
  /** The short form beside the kitchen card and hook (owner, round 4): the rules explain the rest. */
  short: "No purchase necessary. See",
} as const;

/** Where the Event happens. From the hotel's page on hilton.com, read 2026-11-15. */
export const VENUE = {
  name: "Hilton Garden Inn Huntsville South/Redstone Arsenal",
  shortName: "Hilton Garden Inn Huntsville South",
  street: "301 Boulevard South SW",
  city: "Huntsville, AL 35802",
  hotelUrl:
    "https://www.hilton.com/en/hotels/hsvsogi-hilton-garden-inn-huntsville-south-redstone-arsenal/",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Hilton+Garden+Inn+Huntsville+South%2FRedstone+Arsenal%2C+301+Boulevard+South+SW%2C+Huntsville%2C+AL+35802",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Hilton+Garden+Inn+Huntsville+South%2FRedstone+Arsenal%2C+301+Boulevard+South+SW%2C+Huntsville%2C+AL+35802&z=13&output=embed",
} as const;

/** The studio that donates the kitchen design package. */
export const COMPASS_URL = "https://compass-design.studio";

/**
 * What the prize's $6,000 value covers, for the info bubble on the prize card and the
 * drawing's FAQ answer.
 */
export const PRIZE_VALUE_NOTE =
  "The $6,000 covers the design work. Construction and the materials you pick aren't included.";

/** The Givebutter campaign that sells this Event's tickets. */
export const GIVEBUTTER = {
  accountId: "BWLFFUVs4GTgmfRz",
  campaignCode: "RE4TYY",
  campaignUrl: "https://givebutter.com/onehousenye",
} as const;

/**
 * The sales video, hosted on Mux. `muxPlaybackId` is the asset's Playback ID
 * (not its Asset ID). While it is empty, the video block shows a placeholder.
 * `posterAtSeconds` picks the frame shown before the visitor presses play.
 * `show: false` takes the video off the page and puts the hero picture in its frame. The owner
 * turned it off on 2026-12-11 for the Meta ad launch, restored it on 2026-12-15 and took it off
 * again on 2026-12-16. The recording still has the casino-night and $6,000 prize lines the Meta
 * review flagged (see its reports).
 */
export const VSL: { show: boolean; muxPlaybackId: string; posterAtSeconds: number; length: string } = {
  show: false,
  muxPlaybackId: "zgF01v7Z6Dszss1Ab01CDpRbyYQSnbGwEBasns6dNLgZ4",
  posterAtSeconds: 40,
  length: "4 min 35 sec",
};

/**
 * What play chips can't do, said quietly in the footer. The FAQ's chips answer says the same.
 * Owner, 2026-12-11: chips win nothing, said compliantly but not front and center.
 */
export const CHIPS_NOTE =
  "Chips are for play only: they have no cash value and can't be exchanged for cash, prizes or drawing entries.";

/**
 * The free kitchen design drawing: one $6,000 package from Compass Design Studio, open to
 * anyone and apart from tickets, donations, attendance and chips (owner, 2026-11-27 and
 * 2026-12-11). The server rejects every entry at or after `closesAt`, and the winner is
 * announced at `drawAt`, midnight. `onPage: false` hides the hero line, the drawing section and its
 * FAQ row in one change, if a Meta reviewer objects to the drawing itself. `autoOpen: false`
 * keeps the entry splash from opening by itself over a ticket ad's landing page.
 * `sendEntries: false` makes the form show its confirmation without writing to HighLevel, so a
 * test build adds no contacts; in production it would lose every entry. True since the owner
 * confirmed the drawing's terms (2026-12-11), so previews of this page write real entries too.
 * Only `tags.entry`, the drawing pool, is new; the other tags keep their HighLevel filters.
 */
export const GIVEAWAY = {
  onPage: true,
  autoOpen: false,
  sendEntries: true,
  drawDate: "Thursday, December 31",
  drawDateShort: "Thu, Dec 31",
  /** The closing time on the splash's chip. */
  closesChip: "Entries close Dec 31 at noon CT",
  /** The closing time in the drawing section's small print. */
  closesShort: "Entries close noon CT, Dec 31.",
  /** The prize's approximate retail value, as the rules state it. */
  prizeValue: "$6,000",
  closesAt: "2026-12-31T12:00:00-06:00",
  // Owner, 2026-12-18: the winner is announced at midnight, so the page turns to "drawn" then.
  drawAt: "2027-01-01T00:00:00-06:00",
  timeZone: "America/Chicago",
  tags: {
    /** Every accepted entry. This is the drawing pool. */
    entry: "nye-2026-kitchen-drawing-entry",
    /** Only when the form created the contact. Marketing sends skip it unless the contact also has `emailNews`. */
    newContact: "nye-2026-giveaway-new-contact",
    /** The email box was ticked. */
    emailNews: "nye-2026-event-news",
    /** The call box was ticked and the stored phone is the number the entrant typed. */
    callOk: "nye-2026-call-ok",
  },
} as const;

/** The official rules. */
export const GIVEAWAY_RULES_URL = "/giveaway-rules";

/** The entry wording under the submit button. "Official Rules" and "Privacy Notice" are links. */
export const GIVEAWAY_ENTRY_WORDING = {
  before:
    "No purchase, donation or attendance is necessary to enter or win. Tickets, donations and play chips do not improve your chances. Open to Alabama residents 21 and older. We'll use your email to confirm your entry and contact you if selected. By entering, you agree to the ",
  rules: "Official Rules",
  between: " and acknowledge our ",
  privacy: "Privacy Notice",
  after: ".",
} as const;

/** Pending counsel (#18): the label of the email opt-in box. */
export const GIVEAWAY_EMAIL_OPT_IN_LABEL = "Email me about One House Project event promotions and news.";

/** Pending counsel (#18): the label of the call opt-in box. It needs a phone number. */
export const GIVEAWAY_CALL_OPT_IN_LABEL = "Call me about tickets before they sell out.";

/** Pending counsel (#18): the info bubble on the "Optional" label above the two boxes. */
export const GIVEAWAY_OPT_IN_NOTE =
  "Tick the first box and we'll email you One House Project event news and offers. Tick the second and we may call the number you gave about tickets. Everyone who enters gets an entry confirmation by email, and the winner gets a winner email. Unsubscribe from any email with its link, or ask us to stop calling at any time. Ticking a box, or leaving it empty, has no effect on your entry or your odds.";

/** The line under the splash's closing chip. */
export const GIVEAWAY_BUYER_LINE = "Free to enter. No ticket, purchase or attendance needed.";

/**
 * The silent auction's lot (owner, 2026-12-14): a weekend at a beach house on South Padre Island,
 * Texas. The top bidder picks any open weekend and pays nothing more for the stay. It is won by
 * bidding, never by chance, so copy says "bid on", never "win", and keeps it apart from the
 * kitchen design drawing. The street address stays off the page. The house faces the beach
 * access across Gulf Boulevard with nothing in between (owner, 2026-12-14); copy says so
 * plainly instead of "beachfront", which a bidder may read as on the sand.
 */
export const AUCTION = {
  title: "A beach house weekend on South Padre Island",
  facts: [
    ["waves", "Beach access right across the street"],
    ["bed", "5 bedrooms and 5 baths, sleeps 13"],
    ["house-line", "3 stories, 2 kitchens, 4,500 square feet"],
    ["calendar-blank", "Pick any open weekend. The stay costs nothing more."],
  ],
  howToBid: "Bid sheets are out in the event space all night. Every bid goes to One House Project.",
} as const;
