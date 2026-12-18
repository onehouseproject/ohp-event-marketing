// PROTOTYPE, round 9: each receipt can carry a small impact cue under its title (`cues` 2 and 3).
// PROTOTYPE, round 4 tickets option 2: "Four receipts". The run of show's tabbed receipt (the
// owner's pick for the rider), laid out four across with no tabs, so every ticket shows at once.
// Each receipt: its lines with dotted leaders, full price struck, your price, what you save.
import type { OfferKey } from "../../event";
import {
  Claim,
  OFFERS,
  ORDER,
  PartNote,
  PartPrice,
  partIcon,
  partsOf,
  saving,
  TITLE,
  Tip,
  TONE,
  usd,
} from "../math/parts";
import { ImpactCue } from "../cues/ImpactCue";
import s from "./Receipts.module.css";

function Receipt({ offer: key }: { offer: OfferKey }) {
  const o = OFFERS[key];
  const bundle = key === "stayAndPlay" || key === "solo";
  return (
    <li
      className={`${s.paper} ${TONE[key]} ${key === "stayAndPlay" ? s.lead : ""}`}
    >
      <p className={s.head}>
        {/* Final review (2026-12-18): no "Ticket" eyebrow on single tickets, and no line item:
            on a single ticket it said the price twice. Bundles keep their lines, which explain them. */}
        {bundle ? <span className="overline">Stay &amp; Play</span> : null}
        <span className={s.title}>{TITLE[key]}</span>
        <ImpactCue where="receipt" />
      </p>
      {bundle ? (
        <ul className={s.lines}>
          {partsOf(o).map((part, i) => (
            <li key={i}>
              <Tip align="start" note={<PartNote offer={key} part={part} />}>
                <span className={s.lineName}>
                  <i
                    className={`ph ph-${partIcon(key, part)}`}
                    aria-hidden="true"
                  />
                  {part.kind === "room"
                    ? "Hotel"
                    : part.label.replace(" ticket", "")}
                  <i className={`ph ph-info ${s.info}`} aria-hidden="true" />
                </span>
              </Tip>
              <span className={s.leader} aria-hidden="true" />
              <PartPrice part={part} />
            </li>
          ))}
        </ul>
      ) : null}
      <dl className={s.totals}>
        <div>
          <dt>Full price</dt>
          <dd>
            <s>{usd(o.full)}</s>
          </dd>
        </div>
        <div className={s.yours}>
          <dt>Your price</dt>
          <dd>{usd(o.launch)}</dd>
        </div>
        <div className={s.keep}>
          <dt>You save</dt>
          <dd>{usd(saving(o))}</dd>
        </div>
      </dl>
      <span className={s.action}>
        <Claim offer={key} primary={key === "stayAndPlay"} block />
      </span>
    </li>
  );
}

export function FourReceipts() {
  return (
    <ul className={s.grid}>
      {ORDER.map((key) => (
        <Receipt key={key} offer={key} />
      ))}
    </ul>
  );
}
