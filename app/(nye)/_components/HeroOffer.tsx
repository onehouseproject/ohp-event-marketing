// The hero's two offers as two ticket-shaped buttons (owner, 2026-12-18, hero prototype round 3,
// "Ticket stub"): Stay & Play for two filled gold, Stay & Play solo outlined in gold (gold is
// money and checkout on this page). Each lists what's in it with the receipts' icons (crown VIP,
// bed Hotel) and carries its price on a torn-off stub: the full price struck, then the price now.
// Each opens Givebutter (placement `hero` or `solo`); the pair sits in `data-book` so the sticky
// pill steps aside. Under them, a quieter row jumps to "Choose your tickets".

import { OFFERS, PRICES, usd } from "../event";
import { TicketLink, type TicketPlacement } from "./givebutter";
import s from "./HeroOffer.module.css";

type Pick = "stayAndPlay" | "solo";
type Part = { icon: "crown" | "bed"; word: string };

const VIP: Part = { icon: "crown", word: "VIP" };
const HOTEL: Part = { icon: "bed", word: "Hotel" };

const CHOICES: { key: Pick; name: string; placement: TicketPlacement; parts: Part[] }[] = [
  { key: "stayAndPlay", name: "Stay & Play for two", placement: "hero", parts: [VIP, VIP, HOTEL] },
  { key: "solo", name: "Stay & Play solo", placement: "solo", parts: [VIP, HOTEL] },
];

/** What's in it, as the ticket section draws it: a crown per VIP ticket, a bed for the hotel. */
function Parts({ parts }: { parts: Part[] }) {
  return (
    <span className={s.parts}>
      {parts.map((part, i) => (
        <span key={i} className={s.partGroup}>
          {i > 0 ? (
            <span className={s.plus} aria-hidden="true">
              +
            </span>
          ) : null}
          <span className={s.part}>
            <i className={`ph ph-${part.icon}`} aria-hidden="true" />
            {part.word}
          </span>
        </span>
      ))}
    </span>
  );
}

/** The stub: the full price struck (readers hear "full price"), then the price now. */
function Stub({ pick }: { pick: Pick }) {
  const offer = OFFERS[pick];
  const now = usd(offer.launch);
  return (
    <span className={s.stub}>
      <s className={s.full}>
        <span className={s.srOnly}>full price </span>
        {usd(offer.full)}
      </s>
      <span className={s.now}>
        <span className={s.srOnly}>now </span>
        <span className={s.cur}>{now.slice(0, 1)}</span>
        {now.slice(1)}
      </span>
    </span>
  );
}

export function HeroOffer() {
  return (
    <div className={s.offer}>
      <span data-book="" className={s.buttons}>
        {CHOICES.map((c) => (
          <TicketLink
            key={c.key}
            placement={c.placement}
            className={`btn btn-block tone-gold ${s.ticket} ${c.key === "stayAndPlay" ? s.lead : s.side}`}
          >
            <span className={s.text}>
              <span className={s.name}>
                <i className="ph ph-ticket" aria-hidden="true" />
                {c.name}
              </span>
              <Parts parts={c.parts} />
            </span>
            <Stub pick={c.key} />
          </TicketLink>
        ))}
      </span>
      <a href="#tickets" className={s.other}>
        <span className={s.otherName}>
          <i className="ph ph-ticket" aria-hidden="true" /> Other tickets
        </span>
        <span className={s.otherPrice}>
          from {PRICES.generalAdmission} <i className="ph ph-arrow-down" aria-hidden="true" />
        </span>
      </a>
    </div>
  );
}
