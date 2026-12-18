"use client";

// PROTOTYPE, round 3 math option 1: "Picker, like the hero". The tickets and the rider use the
// hero's own shape: a radio row per offer with Full → Now pills. The picked row opens its math
// (each part struck from full, adding up to the price now) and one button claims it.

import { useId, useState } from "react";
import type { OfferKey } from "../../event";
import {
  Claim,
  IconStrip,
  OFFERS,
  ORDER,
  PartNote,
  PartPrice,
  partIcon,
  partsOf,
  TITLE,
  Tip,
  TONE,
  usd,
  WHAT,
} from "./parts";
import s from "./Picker.module.css";

function Pills({ offer, small }: { offer: OfferKey; small?: boolean }) {
  const o = OFFERS[offer];
  return (
    <span className={`${s.pills} ${small ? s.pillsSmall : ""}`}>
      <span className={s.pill}>
        <span className="overline">Full</span>
        <s className={s.full}>{usd(o.full)}</s>
      </span>
      <i className={`ph ph-arrow-right ${s.arrow}`} aria-hidden="true" />
      <span className={`${s.pill} ${s.pillNow} ${TONE[offer]}`}>
        <span className="overline">Now</span>
        <span className={s.now}>{usd(o.launch)}</span>
      </span>
    </span>
  );
}

/** The picked offer's parts adding up: chips joined by +, then = the price now. */
function Sum({ offer }: { offer: OfferKey }) {
  const o = OFFERS[offer];
  const parts = partsOf(o);
  return (
    <div className={s.sum}>
      <span className={s.sumParts}>
        {parts.map((part, i) => (
          <span key={i} className={s.sumCell}>
            {i > 0 ? <span className={s.op}>+</span> : null}
            <Tip align={i === 0 ? "start" : "center"} note={<PartNote offer={offer} part={part} />}>
              <span className={s.chip}>
                <i className={`ph ph-${partIcon(offer, part)}`} aria-hidden="true" />
                <PartPrice part={part} />
              </span>
            </Tip>
          </span>
        ))}
        {parts.length > 1 ? (
          <span className={s.sumCell}>
            <span className={s.op}>=</span>
            <strong className={s.total}>{usd(o.launch)}</strong>
          </span>
        ) : null}
      </span>
      <IconStrip offer={offer} align="start" small />
    </div>
  );
}

function Picker({ offers, compact, primary }: { offers: OfferKey[]; compact: boolean; primary: boolean }) {
  const name = useId();
  const [picked, setPicked] = useState<OfferKey>(offers[0]);
  const placement = compact ? (picked === "stayAndPlay" ? "rail" : "solo") : undefined;
  return (
    <div className={`${s.picker} ${compact ? s.compact : ""}`}>
      <fieldset className={s.choices}>
        <legend className={s.srOnly}>Pick your tickets</legend>
        {offers.map((key) => {
          const on = key === picked;
          return (
            <div key={key} className={`${s.choice} ${on ? `${s.on} ${TONE[key]}` : ""}`}>
              <label className={s.choiceHead}>
                <input
                  type="radio"
                  name={name}
                  value={key}
                  checked={on}
                  onChange={() => setPicked(key)}
                  className={s.radio}
                />
                <span className={s.dot} aria-hidden="true" />
                <span className={s.name}>
                  <strong>{TITLE[key]}</strong>
                  <small>{WHAT[key]}</small>
                </span>
                <Pills offer={key} small={compact} />
              </label>
              {on ? <Sum offer={key} /> : null}
            </div>
          );
        })}
      </fieldset>
      <Claim offer={picked} primary={primary} placement={placement} size={compact ? "md" : "lg"} block />
    </div>
  );
}

export function PickerTickets() {
  return <Picker offers={ORDER} compact={false} primary />;
}

export function PickerRider({ compact }: { compact: boolean }) {
  return (
    <div className={s.rider}>
      <p className={`h4 ${s.riderTitle}`}>stay &amp; play</p>
      <Picker offers={["stayAndPlay", "solo"]} compact={compact} primary />
    </div>
  );
}
