import { VSL } from "../event";
import { HeroOffer } from "./HeroOffer";
import { LazyVsl } from "./LazyVsl";
import { ProofRows, TopBar } from "./shared";
import { HeroStill } from "./Venue";
import s from "./Hero.module.css";

/** The hero's picture while the video is off. It is also why the DJ stop has no photo. */
export const HERO_STILL = "danceFloor";

/**
 * The first screen: the headline, the stage, then the offer and the one button. The stage is
 * the sales video when `VSL.show` is true, and otherwise the dance floor in the same frame
 * (owner, 2026-12-11). The offer is two ticket buttons, For two and Solo (owner, 2026-12-18). No prize rides the stage, and the hero doesn't link to the drawing's
 * sign-up (owner, 2026-12-17).
 */
export function Hero() {
  return (
    <section className={s.hero}>
      <div className={s.heroInner}>
        <TopBar />
        <div className={s.heroStack}>
          <p className="eyebrow">Thu, Dec 31 · Huntsville · 21+</p>
          <h1 className={`display-l ${s.headline}`}>{"Your New Year's Eve plans, handled."}</h1>
          <div className={s.stage}>{VSL.show ? <LazyVsl /> : <HeroStill which={HERO_STILL} />}</div>
          <div className={s.offer}>
            <HeroOffer />
            <ProofRows />
          </div>
        </div>
      </div>
    </section>
  );
}
