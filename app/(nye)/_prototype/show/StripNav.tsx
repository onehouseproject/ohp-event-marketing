"use client";

import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import t from "./Strip.module.css";

// PROTOTYPE, round 6 show option 3. Scroll buttons for the strip; the strip itself scrolls by
// touch, trackpad or keyboard without them.

export function StripNav({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className={t.wrap}>
      <div className={t.controls}>
        <span className={t.hint}>
          <i className="ph ph-hand-swipe-right" aria-hidden="true" /> Swipe through the night
        </span>
        <button type="button" className={t.arrow} onClick={() => go(-1)} disabled={edges.start} aria-label="Earlier in the night">
          <i className="ph ph-arrow-left" aria-hidden="true" />
        </button>
        <button type="button" className={t.arrow} onClick={() => go(1)} disabled={edges.end} aria-label="Later in the night">
          <i className="ph ph-arrow-right" aria-hidden="true" />
        </button>
      </div>
      <div ref={track} className={t.track} tabIndex={0} role="region" aria-label="Event schedule, scrolls sideways">
        {children}
      </div>
    </div>
  );
}
