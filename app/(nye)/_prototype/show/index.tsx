import type { ReactNode } from "react";
import type { Option } from "../variants";
import { Accordion } from "./Accordion";
import { Compact, type ShowProps } from "./Compact";
import { Photos } from "./Photos";
import { Strip } from "./Strip";

// PROTOTYPE, round 6 (2026-12-17). Four `?show=` designs for the event schedule (the run of
// show). The owner said the old one felt "overwhelming": every design keeps the timeline and
// every fact, with about half the caption words (stops.ts).
//   1 Compact timeline  time column, icon on the spine, one line, chips, a small photo
//   2 Tap to open       seven one-line rows; a tap opens the line, chips and photo
//   3 Swipe the night   a sideways strip of stop cards along a lit time rail
//   4 Photo cards       a two-column photo grid; midnight spans the width

const DESIGNS: Record<1 | 2 | 3 | 4, (props: ShowProps) => ReactNode> = {
  1: Compact,
  2: Accordion,
  3: Strip,
  4: Photos,
};

export function ShowStops({ option, ...props }: { option: Option } & ShowProps) {
  const Design = DESIGNS[(option > 4 ? 1 : option) as 1 | 2 | 3 | 4];
  return <Design {...props} />;
}
