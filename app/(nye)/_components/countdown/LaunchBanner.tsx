"use client";

// The launch banner (owner, round 3 copy 1): "Launch prices end Dec 24" and the clock, short so it
// fits one line on a phone. Once it scrolls away, the sticky pill takes over.

import { useEffect, useRef, useState } from "react";
import { StickyPill } from "./StickyPill";
import { BANNER_LINE, type Countdown, END_LABEL, ENDED_LINE, UNTIL, useCountdown } from "./useCountdown";
import t from "./LaunchBanner.module.css";

/** The ticking text, or the line before the clock starts, or the ended line. */
function Clock({ c }: { c: Countdown | null }) {
  if (!c) return <span className={t.digits}>{UNTIL}</span>;
  if (c.ended) return <span className={t.digits}>{ENDED_LINE}</span>;
  return (
    <span className={t.digits} role="timer" aria-label={END_LABEL}>
      {c.short}
    </span>
  );
}

/** The launch banner at the very top, then the sticky countdown pill once it scrolls away. */
export function LaunchBanner() {
  const c = useCountdown();
  const banner = useRef<HTMLElement>(null);
  const [gone, setGone] = useState(false);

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
          <span className={t.bannerLine}>{c?.ended ? ENDED_LINE : BANNER_LINE}</span>
          {c?.ended ? null : (
            <span className={t.bannerClock}>
              <Clock c={c} />
            </span>
          )}
        </p>
      </aside>
      <StickyPill gone={gone} />
    </>
  );
}
