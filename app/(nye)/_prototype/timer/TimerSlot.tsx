"use client";

// PROTOTYPE, round 3 (2026-12-17). The countdown is locked to round 2's "banner to pill" (owner):
// a full banner at the top with every ticket's full price struck beside its price now, which
// becomes a small fixed pill once it scrolls away. `?copy=1..5` picks the banner's words; the
// owner asked for plain Christmas language in place of "Full prices from Dec 25". The launch
// ends Dec 24 at 11:59 PM Central, so "before Christmas" and "until Christmas" are both true.
// Round 2's other four bars are saved in tmp/nye-prototype-round-2/.
//
// Round 8 (2026-12-17): the banner stays at the very top; once it scrolls away the old pill and
// the separate booking bar are replaced by one sticky element that holds both the countdown and
// the button, picked by `?sticky=1..5` (_prototype/sticky/StickyNav.tsx).

import { useEffect, useRef, useState } from "react";
import { OFFERS, type OfferKey, usd } from "../../event";
import { useVariants } from "../VariantContext";
import type { Option } from "../variants";
import { StickyNav } from "../sticky/StickyNav";
import { type Countdown, END_LABEL, ENDED_LINE, UNTIL, useCountdown } from "./useCountdown";
import t from "./timer.module.css";

export type TimerWhere = "top" | "hero" | "price" | "tickets" | "sticky";

const SAVE_TWO = usd(OFFERS.stayAndPlay.full - OFFERS.stayAndPlay.launch);

/** The banner's words in each copy option: its line, the words before the clock, the pill's words. */
export const BANNER_COPY: Record<Option, { line: string; lead: string; pill: string }> = {
  // Final review (2026-12-18): one line, the deadline and the clock; the hero shows the prices.
  1: { line: "Launch prices end Dec 24", lead: "", pill: "Prices go up in" },
  2: { line: "Special pricing from now until Christmas", lead: "Ends in", pill: "Special pricing ends in" },
  3: { line: `Book before Christmas and save ${SAVE_TWO} for two`, lead: "Ends in", pill: `Save ${SAVE_TWO} · ends in` },
  4: { line: "These prices end on Christmas Eve", lead: "Time left", pill: "Ends Christmas Eve ·" },
  5: { line: "An early Christmas gift: our lowest prices on every ticket", lead: "Gone in", pill: "Christmas pricing ends in" },
};

/** Kept for the mount points across the page; only `top` renders. */
export function TimerSlot({ where }: { where: TimerWhere; offer?: OfferKey }) {
  if (where !== "top") return null;
  return <BannerPill />;
}

/** The ticking text, or the line before the clock starts, or the ended line. */
function Clock({ c, short = false }: { c: Countdown | null; short?: boolean }) {
  if (!c) return <span className={t.digits}>{UNTIL}</span>;
  if (c.ended) return <span className={t.digits}>{ENDED_LINE}</span>;
  return (
    <span className={t.digits} role="timer" aria-label={END_LABEL}>
      {short ? c.short : c.full}
    </span>
  );
}

/** A full banner at the top, then the sticky countdown-and-book element once it scrolls away. */
function BannerPill() {
  const { copy } = useVariants();
  const words = BANNER_COPY[copy];
  const c = useCountdown();
  const banner = useRef<HTMLElement>(null);
  const [gone, setGone] = useState(false);
  const live = c && !c.ended;

  useEffect(() => {
    const el = banner.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setGone(!entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <aside ref={banner} className={`${t.banner} tone-gold`} aria-label="Launch pricing">
        <p className={t.bannerHead}>
          <span className={t.bannerLine}>{c?.ended ? ENDED_LINE : words.line}</span>
          {c?.ended ? null : (
            <span className={t.bannerClock}>
              {live && words.lead ? <span className={t.bannerLead}>{words.lead}</span> : null}
              <Clock c={c} short />
            </span>
          )}
        </p>
      </aside>
      <StickyNav gone={gone} />
    </>
  );
}
