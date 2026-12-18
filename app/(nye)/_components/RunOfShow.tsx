import { VSL } from "../event";
import { Compact } from "../_prototype/show/Compact";
import { AuctionCard } from "./Auction";
import { HERO_STILL } from "./Hero";
import s from "./RunOfShow.module.css";
import u from "./shared.module.css";

/**
 * "Schedule": the night as a compact timeline (round 7 pick), built from the stops in
 * _prototype/show/stops.ts. The venue pin sits in the check-in stop. While the video is off the
 * hero shows the dance floor, so the DJ stop goes without its photo rather than repeat it.
 * Midnight announces the drawing's winner and the auction's winning bids. The auction may sit
 * in a stop because it is won by bidding, not by chance: say "bid", never "win" (owner,
 * 2026-12-14). The sticky pill keeps the one booking button.
 */
export function RunOfShow() {
  const heroShowsDanceFloor = !VSL.show && HERO_STILL === "danceFloor";
  return (
    <section className={s.show}>
      <div className={s.body}>
        <div className={s.main}>
          <h2 className={`display-m ${u.h2}`}>Schedule</h2>
          <Compact heroShowsDanceFloor={heroShowsDanceFloor} auction={<AuctionCard />} />
        </div>
      </div>
    </section>
  );
}
