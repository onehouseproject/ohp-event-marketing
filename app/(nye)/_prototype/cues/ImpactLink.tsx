// PROTOTYPE, final review (2026-12-18). The owner kept a route to the impact section wherever
// people buy, but asked for it woven into each section's own words instead of a separate
// "Why it matters" signpost: a few words of the sentence link to #impact, with a small arrow
// that points the way (down from above the section, up from the closing).

import type { ReactNode } from "react";
import c from "./cues.module.css";

export function ImpactLink({ children, up = false, arrow = true }: { children: ReactNode; up?: boolean; arrow?: boolean }) {
  return (
    <a href="#impact" className={c.inline}>
      {children}
      {arrow ? (
        <>
          {"\u00a0"}
          <i className={`ph ph-arrow-${up ? "up" : "down"} ${c.arrow}`} aria-hidden="true" />
        </>
      ) : null}
    </a>
  );
}
