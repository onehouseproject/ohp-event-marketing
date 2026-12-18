import { VSL } from "../event";
import { ExtrasSlot } from "../_prototype/extras/ExtrasSlot";
import { getVariants } from "../_prototype/server";
import { ShowStops } from "../_prototype/show";
import { AuctionCard } from "./Auction";
import { HERO_STILL } from "./Hero";
import s from "./RunOfShow.module.css";
import u from "./shared.module.css";

/**
 * The night told by the clock. The venue opens it, and on a wide screen the package stays
 * beside it the whole way down. On a phone the package follows the timeline and the sticky bar
 * keeps the button in reach. While the video is off the hero shows the dance floor, so the DJ
 * stop goes without its photo rather than repeat it.
 *
 * PROTOTYPE, round 6 (2026-12-17): "From start to finish" / "Event schedule" (owner), and the
 * `show` option picks one of four designs in _prototype/show/, all built from the same stops
 * (_prototype/show/stops.ts). Midnight now announces the kitchen design drawing's winner and
 * the silent auction's winning bids. The auction may sit in a stop because it is won by
 * bidding, not by chance: say "bid", never "win", for it (owner, 2026-12-14).
 *
 * Round 7 (2026-12-17): the compact timeline is locked, and the big venue banner is gone (owner:
 * too dominant; the venue section right below explains the place). `venue` picks one of five
 * quiet hints in _prototype/venue/. The banner carried the page's one note that the pictures are
 * illustrations, so that note closed the schedule until round 8.
 *
 * Round 8 (owner): the header is "Schedule", the venue pin lives in the check-in stop, and the
 * pictures note is gone. The rider is no longer a checkout button: `rider` picks one of five
 * ways to show all four tickets (_prototype/rider/), each a link to "Choose your tickets", since
 * a visitor this far down hasn't been convinced yet (owner). The sticky bar keeps the one CTA.
 */
export function RunOfShow() {
  const heroShowsDanceFloor = !VSL.show && HERO_STILL === "danceFloor";
  return (
    <section className={s.show}>
      <div className={s.body}>
        <div className={s.main}>
          <h2 className={`display-m ${u.h2}`}>Schedule</h2>
          <ShowStops
            option={getVariants().show}
            heroShowsDanceFloor={heroShowsDanceFloor}
            auction={<AuctionCard />}
            extras={<ExtrasSlot key="extras" where="show" />}
          />
        </div>
        {/* Final review (2026-12-18): the "What you save today" rider is gone; it repeated the
            ticket cards' savings one scroll later. The sticky bar keeps the deadline and a button. */}
      </div>
    </section>
  );
}
