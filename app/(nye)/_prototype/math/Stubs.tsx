// PROTOTYPE, round 3 math option 5: "Gala tickets". Each offer looks like the ticket you'd hold
// at the door: the body says who it admits and what it holds (icons, math behind a tip), and the
// tear-off stub carries the full price struck, the price now and the button.

import type { OfferKey } from "../../event";
import { ADMITS, Claim, IconStrip, MathNote, OFFERS, ORDER, Tip, TONE, usd, WHAT } from "./parts";
import s from "./Stubs.module.css";

const NAME: Record<OfferKey, string> = {
  stayAndPlay: "stay & play for two",
  solo: "stay & play solo",
  vip: "vip",
  ga: "general admission",
};

function Ticket({ offer, primary, vertical = false, compact = false }: { offer: OfferKey; primary: boolean; vertical?: boolean; compact?: boolean }) {
  const o = OFFERS[offer];
  return (
    <article className={`${s.ticket} ${TONE[offer]} ${primary ? s.lead : ""} ${vertical ? s.vertical : ""}`}>
      <div className={s.body}>
        <span className={`overline ${s.admits}`}>{ADMITS[offer]}</span>
        <p className={`h4 ${s.name}`}>{NAME[offer]}</p>
        <Tip align="start" note={<MathNote offer={o} />} className={s.whatTip}>
          <span className={s.what}>
            {WHAT[offer]} <i className="ph ph-info" aria-hidden="true" />
          </span>
        </Tip>
        {compact ? null : <IconStrip offer={offer} align="start" small />}
      </div>
      <div className={s.stub}>
        <span className={s.full}>
          full price <s>{usd(o.full)}</s>
        </span>
        <span className={s.now}>{usd(o.launch)}</span>
        <span className="eyebrow">{o.per}</span>
        <Claim
          offer={offer}
          primary={primary}
          size={vertical && !compact ? "lg" : "sm"}
          placement={vertical ? (compact ? "rail" : "package") : undefined}
          block
        />
      </div>
    </article>
  );
}

export function StubsTickets() {
  return (
    <div className={s.list}>
      {ORDER.map((key) => (
        <Ticket key={key} offer={key} primary={key === "stayAndPlay"} />
      ))}
    </div>
  );
}

export function StubsRider({ compact }: { compact: boolean }) {
  return (
    <div className={s.rider}>
      <Ticket offer="stayAndPlay" primary vertical compact={compact} />
      <a href="#tickets" className={s.soloLink}>
        Coming solo? {usd(OFFERS.solo.launch)} with your own room
      </a>
    </div>
  );
}
