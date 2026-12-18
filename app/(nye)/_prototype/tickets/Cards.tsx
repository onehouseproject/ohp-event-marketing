// PROTOTYPE, round 4 tickets option 5: "Full → now cards". The hero's Full → Now pills carried
// into four cards, two by two: Stay & Play on top, single tickets under. Each card says what it
// is in one line; how it adds up and what's included open from a tip and an icon strip.
import { Claim, IconStrip, MathNote, OFFERS, ORDER, TITLE, Tip, TONE, usd, WHAT } from "../math/parts";
import s from "./Cards.module.css";

export function FullNowCards() {
  return (
    <ul className={s.grid}>
      {ORDER.map((key) => {
        const o = OFFERS[key];
        const bundle = key === "stayAndPlay" || key === "solo";
        return (
          <li key={key} className={`${s.card} ${TONE[key]} ${key === "stayAndPlay" ? s.lead : ""}`}>
            <p className={s.head}>
              <span className="overline">{bundle ? "Stay & Play" : "Ticket"}</span>
              <span className={s.title}>{TITLE[key]}</span>
            </p>
            <Tip align="start" note={<MathNote offer={o} />} className={s.whatTip}>
              <span className={s.what}>
                {WHAT[key]} <i className="ph ph-info" aria-hidden="true" />
              </span>
            </Tip>
            <p className={s.pills}>
              <span className={s.pill}>
                <span className="overline">Full</span>
                <s className={s.full}>{usd(o.full)}</s>
              </span>
              <i className={`ph ph-arrow-right ${s.arrow}`} aria-hidden="true" />
              <span className={`${s.pill} ${s.pillNow}`}>
                <span className="overline">Now</span>
                <span className={s.now}>{usd(o.launch)}</span>
              </span>
              <span className={s.per}>{o.per}</span>
            </p>
            <IconStrip offer={key} align="start" small />
            <span className={s.action}>
              <Claim offer={key} primary={key === "stayAndPlay"} block />
            </span>
          </li>
        );
      })}
    </ul>
  );
}
