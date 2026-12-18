import type { ReactNode } from "react";
import type { Option } from "../variants";
import { PickerRider, PickerTickets } from "./Picker";
import { ReceiptRider, ReceiptTickets } from "./Receipt";
import { SimpleRider, SimpleTickets } from "./Simple";
import { StubsRider, StubsTickets } from "./Stubs";
import { TilesRider, TilesTickets } from "./Tiles";

// PROTOTYPE, round 3 (2026-12-17). Five `?math=` options for "Choose your tickets" and the Run of
// Show rider. Rounds 1 and 2's math and price options are saved in tmp/.
//   1 Picker, like the hero  the hero's radio rows carried down; the picked row opens its sum
//   2 Just two cards         For two and Solo as two cards; everything else is one quiet line
//   3 Tabbed receipt         one itemized receipt at a time: full price, your price, you save
//   4 Build your night       each offer as tiles joined by + and = a total tile
//   5 Gala tickets           each offer as a door ticket; the tear-off stub holds the prices

const TICKETS: Record<Option, () => ReactNode> = {
  1: PickerTickets,
  2: SimpleTickets,
  3: ReceiptTickets,
  4: TilesTickets,
  5: StubsTickets,
};

const RIDERS: Record<Option, (props: { compact: boolean }) => ReactNode> = {
  1: PickerRider,
  2: SimpleRider,
  3: ReceiptRider,
  4: TilesRider,
  5: StubsRider,
};

export function MathTickets({ option }: { option: Option }) {
  const Tickets = TICKETS[option];
  return <Tickets />;
}

export function MathRider({ option, compact }: { option: Option; compact: boolean }) {
  const Rider = RIDERS[option];
  return <Rider compact={compact} />;
}

/** Option 2 folds the room add-on into its one quiet line. */
export const showsRoomAddon = (option: Option) => option !== 2;
