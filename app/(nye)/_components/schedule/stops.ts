// The schedule's stops as data. The owner found the old run of show "overwhelming", so captions
// are short and times, icons, ticket badges and chips carry the rest. Midnight announces the
// kitchen design drawing's winner and the silent auction's winning bids. The beach is bid on,
// never won by a ticket; the drawing never sits beside the game tables.

export type Tag = "Stay & Play" | "VIP" | "Everyone";

export const TAG_TONE: Record<Tag, string> = {
  "Stay & Play": "tone-gold",
  VIP: "tone-pink",
  Everyone: "tone-blue",
};

export type PhotoKey = "room" | "redCarpet" | "danceFloor" | "toast" | "breakfast";

export type StopFact = { icon: string; text: string };

export type StopData = {
  id: string;
  time: string;
  /** A short time for tight spots (chips, the strip's big number). */
  short: string;
  title: string;
  icon: string;
  tags: Tag[];
  line?: string;
  facts?: StopFact[];
  /** 2026-12-18 (owner): the entertainment partner, linked where its name appears in `line`. */
  partner?: { name: string; href: string };
  photo?: PhotoKey;
  /** The stop the night builds to. */
  peak?: boolean;
  /** This stop's node is the venue pin; it carries the hotel's address (#venue). */
  venue?: boolean;
  /** Where the auction's postcard mounts (only while the drawing is off the page). */
  auction?: boolean;
};

// Final review (2026-12-18): no "Everyone" tags (everyone is the default; only Stay & Play rows
// are tagged), and the all-night chips are one plain line, VIP then General. The DJ is in the title.
// 2026-12-18 (owner): the 9 PM stop leads with entertainment and links the partner that runs the tables.
export const STOPS: StopData[] = [
  {
    id: "check-in",
    time: "From 3 PM",
    short: "3 PM",
    title: "Check in upstairs",
    icon: "map-pin",
    venue: true,
    tags: ["Stay & Play"],
    line: "Room's booked. Park, drop bags, get ready.",
    photo: "room",
  },
  {
    id: "doors",
    time: "8 PM",
    short: "8 PM",
    title: "Doors open",
    icon: "door-open",
    tags: [],
    line: "Food is served and the bar is open.",
    photo: "redCarpet",
  },
  {
    id: "floor",
    time: "9 PM",
    short: "9 PM",
    title: "Evening entertainment",
    icon: "sparkle",
    tags: [],
    line: "Game tables by Huntsville Casino Parties. Not real gambling.",
    partner: { name: "Huntsville Casino Parties", href: "https://www.huntsvillecasinoparties.com/" },
    auction: true,
  },
  {
    id: "food",
    time: "All night",
    short: "All night",
    title: "Food, drinks and the DJ",
    icon: "music-notes",
    tags: [],
    line: "VIP: unlimited food and 2 drink tickets. General: pay as you go, cards OK.",
    photo: "danceFloor",
  },
  {
    id: "midnight",
    time: "Midnight",
    short: "12 AM",
    title: "Midnight toast",
    icon: "champagne",
    tags: [],
    line: "Ring in the New Year with us.",
    facts: [
      { icon: "trophy", text: "Kitchen design winner announced" },
      { icon: "gavel", text: "Auction winning bids announced" },
    ],
    photo: "toast",
    peak: true,
  },
  {
    id: "home",
    time: "1 AM",
    short: "1 AM",
    title: "The elevator home",
    icon: "elevator",
    tags: ["Stay & Play"],
    line: "No ride needed. Head upstairs whenever.",
  },
  {
    id: "morning",
    time: "The next morning",
    short: "Jan 1",
    title: "Sleep in, then breakfast",
    icon: "coffee",
    tags: ["Stay & Play"],
    line: "Breakfast for two included.",
    photo: "breakfast",
  },
];
