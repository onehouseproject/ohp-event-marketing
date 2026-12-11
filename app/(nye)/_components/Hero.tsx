import type { ReactNode } from "react";
import { PRICES, VSL } from "../event";
import { LazyVsl } from "./LazyVsl";
import { BookButton, LimitedOffer, ProofRows, TopBar } from "./shared";
import { HeroStill } from "./Venue";
import s from "./Hero.module.css";
import u from "./shared.module.css";

/** The hero's picture while the video is off. It is also why the DJ stop has no photo. */
export const HERO_STILL = "danceFloor";

/**
 * The first screen: the headline, the stage, then the offer and the one button. The stage is
 * the sales video when `VSL.show` is true, and otherwise the dance floor in the same frame
 * (owner, 2026-12-11). No prize rides the stage: `offerNote`, after the ticket options, carries
 * the free drawing's quiet line.
 */
export function Hero({ offerNote }: { offerNote?: ReactNode } = {}) {
  return (
    <section className={s.hero}>
      <div className={s.heroInner}>
        <TopBar />
        <div className={s.heroStack}>
          <p className="eyebrow">Thu, Dec 31 · Huntsville · 21+</p>
          <h1 className={`display-l ${s.headline}`}>{"Your New Year's Eve plans, handled."}</h1>
          <div className={s.stage}>{VSL.show ? <LazyVsl /> : <HeroStill which={HERO_STILL} />}</div>
          <div className={s.offer}>
            <p className={s.priceRow}>
              <span className={`display-s ${s.price}`}>{PRICES.stayAndPlay}</span>
              <span className="eyebrow">for two</span>
              <LimitedOffer bubble="end" />
            </p>
            <BookButton block placement="hero" />
            <ProofRows />
            <a href="#tickets" className={u.textLink}>
              Just the party? Single tickets from {PRICES.generalAdmission}
            </a>
            {offerNote}
          </div>
        </div>
      </div>
    </section>
  );
}
