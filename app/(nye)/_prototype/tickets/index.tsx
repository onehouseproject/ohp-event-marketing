import type { ReactNode } from "react";
import type { Option } from "../variants";
import { OneBill } from "./Bill";
import { FullNowCards } from "./Cards";
import { Compare } from "./Compare";
import { FourReceipts } from "./Receipts";
import { StruckTable } from "./Table";

// PROTOTYPE, round 4 (2026-12-17). Five `?tickets=` options for "Choose your tickets". The owner
// worried a toggle would hide tickets, so every option shows all four at once, and the Hotel Room
// add-on card is gone. The run of show keeps round 3's tabbed receipt (math 3).
//   1 Struck table          round 2's itemized table, which the owner liked
//   2 Four receipts         the rider's receipt, four across, no tabs
//   3 One itemized bill     all four on one long receipt, a button per ticket
//   4 Side-by-side compare  tickets as columns, what each holds as rows of checks
//   5 Full → now cards      the hero's Full → Now pills in four cards

const OPTIONS: Record<Option, () => ReactNode> = {
  1: StruckTable,
  2: FourReceipts,
  3: OneBill,
  4: Compare,
  5: FullNowCards,
};

export function TicketOptions({ option }: { option: Option }) {
  const Tickets = OPTIONS[option];
  return <Tickets />;
}
