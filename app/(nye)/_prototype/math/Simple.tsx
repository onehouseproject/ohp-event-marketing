// PROTOTYPE, round 3 math option 2: "Just two cards". The simplest page yet: the two Stay & Play
// offers as two cards (price now, full price struck, one line on what it is), with their math
// and what's inside behind one info tip each. Single tickets and the room are one quiet line.

import type { OfferKey } from "../../event";
import { HOTEL_ROOM } from "../../event";
import { TicketLink } from "../../_components/givebutter";
import { Claim, IncludesList, MathNote, OFFERS, STRIP, TITLE, Tip, TONE, usd, WHAT } from "./parts";
import s from "./Simple.module.css";

function Card({ offer, primary }: { offer: "stayAndPlay" | "solo"; primary: boolean }) {
  const o = OFFERS[offer];
  return (
    <article className={`${s.card} ${TONE[offer]} ${primary ? s.lead : ""}`}>
      <p className={`h4 ${s.title}`}>stay &amp; play {TITLE[offer].toLowerCase()}</p>
      <p className={s.price}>
        <span className={`display-l ${s.now}`}>{usd(o.launch)}</span>
        <span className={s.fullLine}>
          full price <s>{usd(o.full)}</s>
        </span>
      </p>
      <Tip
        align="start"
        note={
          <span className={s.note}>
            <MathNote offer={o} />
            <IncludesList items={STRIP[offer]} />
          </span>
        }
      >
        <span className={s.what}>
          {WHAT[offer]} <i className="ph ph-info" aria-hidden="true" />
        </span>
      </Tip>
      <Claim offer={offer} primary={primary} size="lg" block />
    </article>
  );
}

function Single({ offer }: { offer: Extract<OfferKey, "vip" | "ga"> }) {
  const o = OFFERS[offer];
  return (
    <TicketLink className={s.singleLink} placement={offer === "vip" ? "table-vip" : "table-ga"}>
      {TITLE[offer]} {usd(o.launch)} <s>{usd(o.full)}</s>
    </TicketLink>
  );
}

export function SimpleTickets() {
  return (
    <div className={s.wrap}>
      <div className={s.cards}>
        <Card offer="stayAndPlay" primary />
        <Card offer="solo" primary={false} />
      </div>
      <p className={s.quiet}>
        <span>Just the party?</span> <Single offer="vip" /> <span className={s.dotSep}>·</span>{" "}
        <Single offer="ga" />
        <span className={s.dotSep}>·</span> <span>Have tickets already?</span>{" "}
        <TicketLink className={s.singleLink} placement="table-room">
          Add a room {usd(HOTEL_ROOM.price)}
        </TicketLink>
      </p>
    </div>
  );
}

export function SimpleRider({ compact }: { compact: boolean }) {
  const o = OFFERS.stayAndPlay;
  return (
    <div className={`${s.rider} tone-gold ${compact ? s.riderCompact : ""}`}>
      <p className={`h4 ${s.title}`}>stay &amp; play for two</p>
      <p className={s.price}>
        <span className={`display-m ${s.now}`}>{usd(o.launch)}</span>
        <span className={s.fullLine}>
          full price <s>{usd(o.full)}</s>
        </span>
      </p>
      <Tip
        align="start"
        note={
          <span className={s.note}>
            <MathNote offer={o} />
            <IncludesList items={STRIP.stayAndPlay} />
          </span>
        }
      >
        <span className={s.what}>
          {WHAT.stayAndPlay} <i className="ph ph-info" aria-hidden="true" />
        </span>
      </Tip>
      <Claim offer="stayAndPlay" primary placement={compact ? "rail" : "package"} size={compact ? "md" : "lg"} block />
      <a href="#tickets" className={s.soloLink}>
        Coming solo? {usd(OFFERS.solo.launch)} with your own room
      </a>
    </div>
  );
}
