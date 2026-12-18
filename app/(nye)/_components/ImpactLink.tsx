// A few words of a sentence that link to "Why it matters" (#impact), with a small arrow that
// points the way (down from above the section, up from the closing). The owner wanted a route to
// the impact wherever people buy, woven into each section's own words (final review), and on
// 2026-12-18 picked the highlighter: a deep green band behind the words (green is money raised).

import type { ReactNode } from "react";
import c from "./ImpactLink.module.css";

export function ImpactLink({ children, up = false, arrow = true }: { children: ReactNode; up?: boolean; arrow?: boolean }) {
  return (
    <a href="#impact" className={`${c.link} tone-green`}>
      <span className={c.words}>{children}</span>
      {arrow ? (
        <>
          {"\u00a0"}
          <span className={c.arrow} aria-hidden="true">
            <i className={`ph ph-arrow-${up ? "up" : "down"}`} />
          </span>
        </>
      ) : null}
    </a>
  );
}
