import type { ReactNode } from "react";
import { PRICES, VSL } from "../event";
import { BookButton, LimitedOffer, ProofRows, TopBar } from "./shared";
import { HeroStill, type HeroPhoto } from "./Venue";
import { LazyVsl } from "./LazyVsl";
import s from "./Hero.module.css";
import u from "./shared.module.css";

export type HeroStage = HeroPhoto | "video";

/**
 * The first screen: the headline, the stage, then the offer and the one button. The stage is
 * the sales video when `VSL.show` is true, and otherwise a picture of the night in the same
 * frame (owner, 2026-12-11). No prize rides the stage by default: `offerNote`, after the ticket
 * options, carries the free drawing's line. `ribbon` brings back a free-drawing bar under the
 * stage, for the review prototype's comparison.
 */
export function Hero({
  offerNote,
  stage = VSL.show ? "video" : "redCarpet",
  ribbon = false,
}: { offerNote?: ReactNode; stage?: HeroStage; ribbon?: boolean } = {}) {
  return (
    <section className={s.hero} id="top">
      <div className={s.heroInner}>
        <TopBar />
        <div className={s.heroStack}>
          <p className="eyebrow">Thu, Dec 31 · Huntsville · 21+</p>
          <h1 className={`display-l ${s.headline}`}>{"Your New Year's Eve plans, handled."}</h1>
          <div className={s.stage}>
            {stage === "video" ? <LazyVsl /> : <HeroStill which={stage} />}
            {ribbon ? (
              <a href="#win" className={`${s.ribbon} tone-gold`}>
                <i className="ph ph-gift" aria-hidden="true" />
                <span>
                  Free drawing: win a <strong>$6,000 kitchen design package</strong>
                </span>
                <span className={s.ribbonMore}>
                  No ticket needed <i className="ph ph-arrow-down" aria-hidden="true" />
                </span>
              </a>
            ) : null}
          </div>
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
