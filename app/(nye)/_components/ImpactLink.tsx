// A few words of a sentence that link to "Why it matters" (#impact), with a small arrow that
// points the way (down from above the section, up from the closing). The owner wanted a route to
// the impact wherever people buy, woven into each section's own words (final review).

import type { ReactNode } from "react";
import c from "./ImpactLink.module.css";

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
