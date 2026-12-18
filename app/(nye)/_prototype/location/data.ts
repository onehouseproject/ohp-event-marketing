import type { StaticImageData } from "next/image";

// PROTOTYPE, round 8 (2026-12-17). What the Location section carries, so all five `?location=`
// layouts say the same things. Before round 8 the section held: the eyebrow and title, a lead
// ("the party is in the event space; rooms are an elevator ride away", dropped by the owner),
// three captioned photos (the lobby, the event space set for the night, Garden Grille & Bar),
// the hotel's full name, street and city, "Get directions", "See the hotel on hilton.com", four
// facts and an embedded map. Every layout keeps all of it but the lead. The facts are cut to
// about half their words; `long` is the old sentence, kept for readers and tooltips.
// Round 9 (owner picked the photo strip): each fact cut again by about half, to one fragment
// (175 characters to 97); `long` still carries the full sentence as the tooltip.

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
