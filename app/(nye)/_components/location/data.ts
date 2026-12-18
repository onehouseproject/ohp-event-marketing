import type { StaticImageData } from "next/image";

// What the Location section says: three captioned photos, the hotel's name and address, the
// links, and four facts. Each fact is one short fragment; `long` is the full sentence, kept for
// readers and tooltips.

export type LocationPhoto = { src: StaticImageData; alt: string; caption: string };

export type LocationFact = { icon: string; label: string; text: string; long: string };

export const FACTS: LocationFact[] = [
  {
    icon: "map-pin",
    label: "Where",
    text: "Redstone gate, Memorial Pkwy",
    long: "Off Memorial Parkway, by Redstone Arsenal's main gate.",
  },
  {
    icon: "path",
    label: "Distance",
    text: "5 mi to downtown",
    long: "Five miles from downtown Huntsville and the Von Braun Center.",
  },
  {
    icon: "clock",
    label: "Stay & Play",
    text: "Check-in 3 PM, checkout 11 AM",
    long: "For Stay & Play guests: check-in from 3 PM, checkout by 11 AM.",
  },
  {
    icon: "fork-knife",
    label: "On site",
    text: "Breakfast: Garden Grille & Bar",
    long: "Garden Grille & Bar on site, where breakfast is served.",
  },
];
