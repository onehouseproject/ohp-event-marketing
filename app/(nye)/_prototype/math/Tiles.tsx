// PROTOTYPE, round 3 math option 4: "Build your night". Each Stay & Play offer is a sum you can
// see: a tile per part (its full price struck over its price now) joined by +, then = a total
// tile. Hover or tap a tile for what it includes. Single tickets are one tile each.

import type { Offer, OfferKey, OfferPart } from "../../event";
import {
  Claim,
  OFFERS,
  PartNote,
  partFull,
  partIcon,
  partsOf,
  Tip,
  TONE,
  usd,
} from "./parts";
import s from "./Tiles.module.css";

function PartTile({ offer, part, align }: { offer: OfferKey; part: OfferPart; align: "start" | "center" | "end" }) {
  const full = partFull(part);
  const lit = part.kind === "room" && part.price === 3;
  return (
    <Tip align={align} note={<PartNote offer={offer} part={part} />} className={s.tileTip}>
      <span className={s.tile}>
        <i className={`ph ph-${partIcon(offer, part)} ${s.tileIcon}`} aria-hidden="true" />
        <span className={s.tileLabel}>{part.label}</span>
        {full > part.price ? <s className={s.tileFull}>{usd(full)}</s> : null}
        <span className={lit ? `${s.tileNow} ${s.lit} tone-gold` : s.tileNow}>{usd(part.price)}</span>
      </span>
    </Tip>
  );
}

function Total({ offer }: { offer: Offer }) {
  return (
    <span className={s.total}>
      <span className={s.totalFull}>
        full price <s>{usd(offer.full)}</s>
      </span>
      <span className={s.totalNow}>{usd(offer.launch)}</span>
      <span className="eyebrow">{offer.per}</span>
    </span>
  );
}

function Equation({ offer, primary }: { offer: "stayAndPlay" | "solo"; primary: boolean }) {
  const o = OFFERS[offer];
  const parts = partsOf(o);
  return (
    <article className={`${s.row} ${TONE[offer]} ${primary ? s.lead : ""}`}>
      <p className={`h4 ${s.rowTitle}`}>stay &amp; play {offer === "solo" ? "solo" : "for two"}</p>
      <div className={s.equation}>
        {parts.map((part, i) => (
          <span key={i} className={s.cell}>
            {i > 0 ? <span className={s.op} aria-hidden="true">+</span> : null}
            <PartTile offer={offer} part={part} align={i === 0 ? "start" : "center"} />
          </span>
        ))}
        <span className={`${s.cell} ${s.totalCell}`}>
          <span className={s.op} aria-hidden="true">=</span>
          <Total offer={o} />
        </span>
      </div>
      <span className={s.action}>
        <Claim offer={offer} primary={primary} size="md" />
      </span>
    </article>
  );
}

function SingleTile({ offer }: { offer: "vip" | "ga" }) {
  const o = OFFERS[offer];
  return (
    <div className={`${s.single} ${TONE[offer]}`}>
      <PartTile offer={offer} part={partsOf(o)[0]} align="start" />
      <span className="eyebrow">{o.per}</span>
      <Claim offer={offer} size="sm" />
    </div>
  );
}

export function TilesTickets() {
  return (
    <div className={s.wrap}>
      <Equation offer="stayAndPlay" primary />
      <Equation offer="solo" primary={false} />
      <div className={s.singles}>
        <p className={`h4 ${s.rowTitle}`}>just the party</p>
        <div className={s.singleRow}>
          <SingleTile offer="vip" />
          <SingleTile offer="ga" />
        </div>
      </div>
    </div>
  );
}

/** The rider: the same sum, stacked. */
export function TilesRider({ compact }: { compact: boolean }) {
  const o = OFFERS.stayAndPlay;
  const parts = partsOf(o);
  const solo = partsOf(OFFERS.solo);
  return (
    <div className={`${s.rider} tone-gold ${compact ? s.riderCompact : ""}`}>
      <p className={`h4 ${s.rowTitle}`}>stay &amp; play for two</p>
      <ul className={s.stack}>
        {parts.map((part, i) => (
          <li key={i}>
            <span className={s.stackOp} aria-hidden="true">{i > 0 ? "+" : ""}</span>
            <Tip align="start" note={<PartNote offer="stayAndPlay" part={part} />} className={s.stackTip}>
              <span className={s.stackLine}>
                <i className={`ph ph-${partIcon("stayAndPlay", part)}`} aria-hidden="true" />
                <span className={s.stackLabel}>{part.label}</span>
                <s>{usd(partFull(part))}</s>
                <span className={part.price === 3 ? `${s.stackNow} ${s.lit}` : s.stackNow}>{usd(part.price)}</span>
              </span>
            </Tip>
          </li>
        ))}
        <li className={s.stackTotal}>
          <span className={s.stackOp} aria-hidden="true">=</span>
          <Total offer={o} />
        </li>
      </ul>
      <Claim offer="stayAndPlay" primary placement={compact ? "rail" : "package"} size={compact ? "md" : "lg"} block />
      <a href="#tickets" className={s.soloLink}>
        Coming solo? {usd(OFFERS.solo.launch)}: VIP {usd(solo[0].price)} + a room {usd(solo[1].price)}
      </a>
    </div>
  );
}
