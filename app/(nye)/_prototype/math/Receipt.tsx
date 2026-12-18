"use client";

// PROTOTYPE, round 3 math option 3: "Tabbed receipt". One receipt at a time, picked by tabs:
// each line struck from its full price, then full price, your price and what you save. It reads
// like the bill you'd want to get. The rider is the same receipt with two tabs.

import { useId, useState, type KeyboardEvent } from "react";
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
  saving,
  TITLE,
  Tip,
  TONE,
  usd,
} from "./parts";
import s from "./Receipt.module.css";

const TAB: Record<OfferKey, string> = { stayAndPlay: "For two", solo: "Solo", vip: "VIP", ga: "General" };

function Receipt({ offers, compact }: { offers: OfferKey[]; compact: boolean }) {
  const base = useId();
  const [picked, setPicked] = useState<OfferKey>(offers[0]);
  const o = OFFERS[picked];
  const tabId = (key: OfferKey) => `${base}-tab-${key}`;

  function onKey(event: KeyboardEvent<HTMLDivElement>) {
    const i = offers.indexOf(picked);
    let next = i;
    if (event.key === "ArrowRight") next = (i + 1) % offers.length;
    else if (event.key === "ArrowLeft") next = (i - 1 + offers.length) % offers.length;
    else return;
    event.preventDefault();
    setPicked(offers[next]);
    document.getElementById(tabId(offers[next]))?.focus();
  }

  return (
    <div className={`${s.wrap} ${compact ? s.compact : ""}`}>
      <div role="tablist" aria-label="Tickets" className={s.tabs} onKeyDown={onKey}>
        {offers.map((key) => (
          <button
            key={key}
            id={tabId(key)}
            type="button"
            role="tab"
            aria-selected={key === picked}
            aria-controls={`${base}-panel`}
            tabIndex={key === picked ? 0 : -1}
            className={`${s.tab} ${key === picked ? `${s.tabOn} ${TONE[key]}` : ""}`}
            onClick={() => setPicked(key)}
          >
            {TAB[key]}
          </button>
        ))}
      </div>
      <div
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={tabId(picked)}
        className={`${s.paper} ${TONE[picked]}`}
      >
        <p className={s.head}>
          <span className="overline">{picked === "stayAndPlay" || picked === "solo" ? "Stay & Play" : "Ticket"}</span>
          <span className={s.headTitle}>{TITLE[picked]}</span>
        </p>
        <ul className={s.lines}>
          {partsOf(o).map((part, i) => (
            <li key={i}>
              <Tip align="start" note={<PartNote offer={picked} part={part} />}>
                <span className={s.lineName}>
                  <i className={`ph ph-${partIcon(picked, part)}`} aria-hidden="true" />
                  {part.kind === "room" ? "Hotel" : part.label}
                  <i className={`ph ph-info ${s.info}`} aria-hidden="true" />
                </span>
              </Tip>
              <span className={s.leader} aria-hidden="true" />
              <PartPrice part={part} />
            </li>
          ))}
        </ul>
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
        {compact ? null : <IconStrip offer={picked} align="start" small />}
        <Claim
          offer={picked}
          primary
          placement={compact ? (picked === "stayAndPlay" ? "rail" : "solo") : undefined}
          size={compact ? "md" : "lg"}
          block
        />
      </div>
    </div>
  );
}

export function ReceiptTickets() {
  return <Receipt offers={ORDER} compact={false} />;
}

export function ReceiptRider({ compact }: { compact: boolean }) {
  return <Receipt offers={["stayAndPlay", "solo"]} compact={compact} />;
}
