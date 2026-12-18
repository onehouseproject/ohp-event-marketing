import type { ReactNode } from "react";
import { VSL } from "../event";
import { HeroOffer } from "../_prototype/hero/HeroOffer";
import { ExtrasSlot } from "../_prototype/extras/ExtrasSlot";
import { TimerSlot } from "../_prototype/timer/TimerSlot";
import { LazyVsl } from "./LazyVsl";
import { ProofRows, TopBar } from "./shared";
import { HeroStill } from "./Venue";
import s from "./Hero.module.css";

/** The hero's picture while the video is off. It is also why the DJ stop has no photo. */
export const HERO_STILL = "danceFloor";

/**
 * The first screen: the headline, the stage, then the offer and the one button. The stage is
 * the sales video when `VSL.show` is true, and otherwise the dance floor in the same frame
 * (owner, 2026-12-11). No prize rides the stage: `offerNote`, after the ticket options, carries
 * the free drawing's quiet line.
 *
 * PROTOTYPE, round 3: `layout="split"` (order option 5) sets the offer beside the stage on a
 * wide screen, so the picker and the button are in the first screen.
 */
export function Hero({ offerNote, layout = "stack" }: { offerNote?: ReactNode; layout?: "stack" | "split" } = {}) {
  return (
    <section className={`${s.hero} ${layout === "split" ? s.split : ""}`}>
      <div className={s.heroInner}>
        <TopBar />
        <div className={s.heroStack}>
          <p className="eyebrow">Thu, Dec 31 · Huntsville · 21+</p>
          <h1 className={`display-l ${s.headline}`}>{"Your New Year's Eve plans, handled."}</h1>
          <div className={s.stage}>{VSL.show ? <LazyVsl /> : <HeroStill which={HERO_STILL} />}</div>
          <div className={s.offer}>
            {/* PROTOTYPE, round 6: four riffs on the Stay & Play picker, each with its own path to
                every ticket in place of the "Just the party?" link (owner, 2026-12-17) */}
            <HeroOffer />
            <TimerSlot where="hero" />
            <ProofRows />
            <ExtrasSlot where="hero" />
            {offerNote}
          </div>
        </div>
      </div>
    </section>
  );
}
