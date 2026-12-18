"use client";

import { type ReactNode, useId, useState } from "react";
import l from "./location.module.css";

// PROTOTYPE, round 8 location option 4: one fixed-height panel, three tabs. ARIA tabs with
// arrow keys; every panel stays in the page (hidden), so nothing is lost to readers or search.

export function LocationTabs({ tabs }: { tabs: { key: string; icon: string; label: string; body: ReactNode }[] }) {
  const [active, setActive] = useState(tabs[0].key);
  const id = useId();
  const move = (dir: number) => {
    const i = tabs.findIndex((t) => t.key === active);
    const next = tabs[(i + dir + tabs.length) % tabs.length];
    setActive(next.key);
    document.getElementById(`${id}-tab-${next.key}`)?.focus();
  };
  return (
    <div className={l.tabs}>
      <div role="tablist" aria-label="About the location" className={l.tabList}>
        {tabs.map((t) => (
          <button
            key={t.key}
            id={`${id}-tab-${t.key}`}
            type="button"
            role="tab"
            aria-selected={active === t.key}
            aria-controls={`${id}-panel-${t.key}`}
            tabIndex={active === t.key ? 0 : -1}
            className={`${l.tab} ${active === t.key ? `${l.tabOn} tone-blue` : ""}`}
            onClick={() => setActive(t.key)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") move(1);
              if (e.key === "ArrowLeft") move(-1);
            }}
          >
            <i className={`ph ph-${t.icon}`} aria-hidden="true" /> {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div
          key={t.key}
          id={`${id}-panel-${t.key}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${t.key}`}
          hidden={active !== t.key}
          className={l.tabPanel}
        >
          {t.body}
        </div>
      ))}
    </div>
  );
}
