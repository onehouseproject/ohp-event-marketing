// PROTOTYPE, round 4 tickets option 1: "Struck table". Round 2's itemized table, which the owner
// liked: one row per ticket, every part struck from its full price, then the total struck from
// full. Stay & Play for Two carries the one primary button.
import { type Offer, type OfferKey } from "../../event";
import { Claim, ORDER, OFFERS, PartNote, PartPrice, partIcon, partsOf, Tip, TONE, usd } from "../math/parts";
import t from "./Table.module.css";

function Name({ offer }: { offer: Offer }) {
  return (
    <span className={t.name}>
      <span className={t.nameText}>{offer.name}</span>
      <span className={t.per}>{offer.per}</span>
    </span>
  );
}

function rowClass(key: OfferKey) {
  return `${t.row} ${TONE[key]} ${key === "stayAndPlay" ? t.lead : ""}`;
}

export function StruckTable() {
  return (
    <ul className={t.list}>
      {ORDER.map((key) => {
        const offer = OFFERS[key];
        return (
          <li key={key} className={rowClass(key)}>
            <Name offer={offer} />
            <span className={t.items}>
              {partsOf(offer).map((part, i) => (
                <span key={i} className={t.item}>
                  {i > 0 ? <span className={t.plus}>+</span> : null}
                  <Tip align={i === 0 ? "start" : "center"} note={<PartNote offer={key} part={part} />}>
                    <span className={t.itemName}>
                      <i className={`ph ph-${partIcon(key, part)}`} aria-hidden="true" />
                      {part.label}
                    </span>
                  </Tip>
                  <PartPrice part={part} />
                </span>
              ))}
            </span>
            <span className={t.total}>
              {offer.full > offer.launch && offer.parts ? (
                <s aria-label={`full price ${usd(offer.full)}`}>{usd(offer.full)}</s>
              ) : null}
              <span className={t.big}>{usd(offer.launch)}</span>
            </span>
            <span className={t.action}>
              <Claim offer={key} primary={key === "stayAndPlay"} />
            </span>
          </li>
        );
      })}
    </ul>
  );
}
