// PROTOTYPE, round 4 tickets option 4: "Side-by-side compare". A comparison grid: the four
// tickets as columns, what each holds as rows of icons and checks, then full price struck, your
// price and a button per column. Answers "what's the difference?" at a glance; each row's label
// opens a tip with the detail. On a phone the row labels shrink to icons and the buttons move
// under the grid.
import type { ReactNode } from "react";
import { HOTEL_ROOM, type OfferKey } from "../../event";
import { Claim, OFFERS, ORDER, TITLE, Tip, TONE, usd } from "../math/parts";
import s from "./Compare.module.css";

const YES = <i className={`ph ph-check ${s.yes}`} aria-label="Included" />;
const NO = <span className={s.no} aria-label="Not included">·</span>;
const ROOM = (
  <span className={`${s.lit} tone-gold`}>
    <s>{usd(HOTEL_ROOM.price)}</s> {usd(OFFERS.stayAndPlay.parts?.find((x) => x.kind === "room")?.price ?? 3)}
  </span>
);

const ROWS: { icon: string; label: string; note: string; cells: Record<OfferKey, ReactNode> }[] = [
  {
    icon: "confetti",
    label: "The party",
    note: "The party, the game tables and the countdown",
    cells: { stayAndPlay: YES, solo: YES, vip: YES, ga: YES },
  },
  {
    icon: "champagne",
    label: "Midnight toast",
    note: "A glass for the toast at midnight",
    cells: { stayAndPlay: YES, solo: YES, vip: YES, ga: YES },
  },
  { icon: "car", label: "Parking", note: "Parking at the hotel", cells: { stayAndPlay: YES, solo: YES, vip: YES, ga: YES } },
  {
    icon: "crown",
    label: "VIP area",
    note: "Access to the VIP area all night",
    cells: { stayAndPlay: YES, solo: YES, vip: YES, ga: NO },
  },
  {
    icon: "martini",
    label: "Drink tickets",
    note: "Two drink tickets with each VIP ticket. Everyone else pays as they go; the bar takes cards.",
    cells: { stayAndPlay: <b>4</b>, solo: <b>2</b>, vip: <b>2</b>, ga: NO },
  },
  {
    icon: "fork-knife",
    label: "Unlimited food",
    note: "Food all night with a VIP ticket. General admission pays as they go.",
    cells: { stayAndPlay: YES, solo: YES, vip: YES, ga: NO },
  },
  {
    icon: "bed",
    label: "Hotel room",
    note: "A room upstairs for the night, room tax included",
    cells: { stayAndPlay: ROOM, solo: ROOM, vip: NO, ga: NO },
  },
  {
    icon: "coffee",
    label: "Breakfast",
    note: "Breakfast at the hotel the next morning",
    cells: { stayAndPlay: YES, solo: YES, vip: NO, ga: NO },
  },
];

export function Compare() {
  return (
    <div className={s.wrap}>
      <table className={s.table}>
        <caption className={s.srOnly}>Compare the four tickets</caption>
        <thead>
          <tr>
            <td className={s.corner} />
            {ORDER.map((key) => (
              <th key={key} scope="col" className={`${s.col} ${TONE[key]} ${key === "stayAndPlay" ? s.lead : ""}`}>
                <span className={s.colKind}>{key === "stayAndPlay" || key === "solo" ? "Stay & Play" : "Ticket"}</span>
                <span className={s.colName}>{TITLE[key] === "General admission" ? "General" : TITLE[key]}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => (
            <tr key={row.label}>
              <th scope="row" className={s.rowHead}>
                <Tip align="start" note={<span className={s.note}>{row.note}</span>}>
                  <span className={s.rowLabel}>
                    <i className={`ph ph-${row.icon}`} aria-hidden="true" />
                    <span className={s.rowText}>{row.label}</span>
                  </span>
                </Tip>
              </th>
              {ORDER.map((key) => (
                <td key={key} className={`${s.cell} ${key === "stayAndPlay" ? `${s.lead} ${TONE[key]}` : ""}`}>
                  {row.cells[key]}
                </td>
              ))}
            </tr>
          ))}
          <tr className={s.priceRow}>
            <th scope="row" className={s.rowHead}>
              <span className={s.rowLabel}>
                <i className="ph ph-tag" aria-hidden="true" />
                <span className={s.rowText}>Full price</span>
              </span>
            </th>
            {ORDER.map((key) => (
              <td key={key} className={`${s.cell} ${key === "stayAndPlay" ? `${s.lead} ${TONE[key]}` : ""}`}>
                <s className={s.full}>{usd(OFFERS[key].full)}</s>
              </td>
            ))}
          </tr>
          <tr className={s.yoursRow}>
            <th scope="row" className={s.rowHead}>
              <span className={s.rowLabel}>
                <i className="ph ph-ticket" aria-hidden="true" />
                <span className={s.rowText}>Your price</span>
              </span>
            </th>
            {ORDER.map((key) => (
              <td key={key} className={`${s.cell} ${key === "stayAndPlay" ? `${s.lead} ${TONE[key]}` : ""}`}>
                <span className={s.now}>{usd(OFFERS[key].launch)}</span>
                <span className={s.per}>{OFFERS[key].per}</span>
              </td>
            ))}
          </tr>
          <tr className={s.buttonRow}>
            <td />
            {ORDER.map((key) => (
              <td key={key} className={`${s.cell} ${s.bottom} ${key === "stayAndPlay" ? `${s.lead} ${TONE[key]}` : ""}`}>
                <Claim offer={key} primary={key === "stayAndPlay"} size="sm" />
              </td>
            ))}
          </tr>
        </tbody>
      </table>
      {/* On a phone the four columns are too narrow for buttons: one row each under the grid */}
      <ul className={s.phoneButtons}>
        {ORDER.map((key) => (
          <li key={key} className={TONE[key]}>
            <span className={s.phoneName}>
              {OFFERS[key].name} <b>{usd(OFFERS[key].launch)}</b>
            </span>
            <Claim offer={key} size="sm" />
          </li>
        ))}
      </ul>
    </div>
  );
}
