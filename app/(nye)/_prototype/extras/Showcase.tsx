"use client";

import { type KeyboardEvent, type ReactNode, useEffect, useId, useState } from "react";
import { AutoEntryFine } from "./Fine";
import { BEACH_COPY, KITCHEN_COPY } from "./copy";
import s from "./extras.module.css";

// PROTOTYPE, round 3, extras option 4. One showcase under the run of show's "auction, vendors
// and games" stop, in place of the beach postcard: two tabs, the beach weekend up for bid and the
// kitchen design every ticket enters you for, each a big picture and three facts. It carries
// `id="auction"` and opens on the beach tab; a #kitchen address opens the kitchen tab.

type TabKey = "beach" | "kitchen";

export function Showcase({ beachPhoto, kitchenPhoto }: { beachPhoto: ReactNode; kitchenPhoto: ReactNode }) {
  const [tab, setTab] = useState<TabKey>("beach");
  const id = useId();

  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#kitchen") setTab("kitchen");
      if (window.location.hash === "#auction") setTab("beach");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const tabs: { key: TabKey; label: string; small: string; tone: string }[] = [
    { key: "beach", label: "Beach weekend", small: "Up for bid", tone: "tone-orange" },
    { key: "kitchen", label: "Kitchen design", small: "Free drawing", tone: "tone-gold" },
  ];

  function onKey(event: KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    event.stopPropagation();
    const next = tab === "beach" ? "kitchen" : "beach";
    setTab(next);
    document.getElementById(`${id}-${next}-tab`)?.focus();
  }

  return (
    <div className={s.show} id="auction">
      <span id="kitchen" className={s.anchor} />
      <div className={s.showTabs} role="tablist" aria-label="Up for bid and the free drawing">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            id={`${id}-${t.key}-tab`}
            aria-controls={`${id}-${t.key}`}
            aria-selected={tab === t.key}
            tabIndex={tab === t.key ? 0 : -1}
            className={`${s.showTab} ${t.tone}`}
            onClick={() => setTab(t.key)}
            onKeyDown={onKey}
          >
            <small>{t.small}</small>
            {t.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${id}-beach`}
        aria-labelledby={`${id}-beach-tab`}
        hidden={tab !== "beach"}
        className={`${s.showPanel} tone-orange`}
      >
        {beachPhoto}
        <div className={s.showText}>
          <p className={`eyebrow ${s.toneEyebrow}`}>Silent auction</p>
          <h4 className={`h3 ${s.cardTitle}`}>{BEACH_COPY.title}</h4>
          <ul className={s.factList}>
            {BEACH_COPY.facts.map(([icon, text]) => (
              <li key={text}>
                <i className={`ph ph-${icon}`} aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
          <p className={s.cardLine}>{BEACH_COPY.howToBid}</p>
        </div>
      </div>
      <div
        role="tabpanel"
        id={`${id}-kitchen`}
        aria-labelledby={`${id}-kitchen-tab`}
        hidden={tab !== "kitchen"}
        className={`${s.showPanel} tone-gold`}
      >
        {kitchenPhoto}
        <div className={s.showText}>
          <p className={`eyebrow ${s.toneEyebrow}`}>Free drawing</p>
          <h4 className={`h3 ${s.cardTitle}`}>{KITCHEN_COPY.title}</h4>
          <ul className={s.factList}>
            {KITCHEN_COPY.facts.map(([icon, text]) => (
              <li key={text}>
                <i className={`ph ph-${icon}`} aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
          <p className={s.cardLine}>
            {KITCHEN_COPY.auto} {KITCHEN_COPY.announced}
          </p>
          <AutoEntryFine />
        </div>
      </div>
    </div>
  );
}
