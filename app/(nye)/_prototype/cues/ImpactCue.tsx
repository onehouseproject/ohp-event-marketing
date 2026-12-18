"use client";

// PROTOTYPE, round 9 (2026-12-17). Small routing points to the impact section (`#impact`),
// woven in wherever someone is buying, so a visitor wondering "why should I buy, does this do
// good?" can jump to it (owner). Five looks (`?cues=1..5`), one component; `where` says the
// spot and styles it. Cues are never lit and never a primary button.
//   1 Text links      a quiet line: house icon, "Where your ticket goes"
//   2 Green badges    a tone-green "Builds housing" badge on each receipt and by each buy point
//   3 Info tips       an info icon that opens one line on the impact and "See the impact"
//   4 Mini checklist  "Land, Builders, Operators" checked, "Funding" open: the ticket's part
//   5 Signposts       a thin divider with a house icon and "Why it matters"
// Spots: the hero (under "Claim your night"), each receipt (head), under the four receipts,
// the schedule's "You save" rider and the closing. The hooks strip has none: its tiles are
// links to #tickets, and a link can't sit inside a link. The impact section sits below every
// spot but the closing, so the arrow points up there.

import { useEffect, useRef, useState } from "react";
import { useVariants } from "../VariantContext";
import c from "./cues.module.css";

export type CueSpot = "hero" | "receipt" | "tickets" | "rider" | "closing";

const TO_IMPACT = "#impact";

/** Which looks show at which spot: per-card looks go on each receipt, the rest once under them. */
const SHOWS: Record<CueSpot, number[]> = {
  hero: [1, 2, 3, 4, 5],
  receipt: [2, 3],
  tickets: [1, 4, 5],
  rider: [1, 2, 3, 4, 5],
  closing: [1, 2, 3, 4, 5],
};

const TIP_LINE =
  "Land, builders and an operator are ready. The gala funds the remodel and new rooms near downtown Huntsville, each with a job.";

function Arrow({ where }: { where: CueSpot }) {
  return <i className={`ph ph-arrow-${where === "closing" ? "up" : "down"} ${c.arrow}`} aria-hidden="true" />;
}

export function ImpactCue({ where }: { where: CueSpot }) {
  const { cues } = useVariants();
  if (!SHOWS[where].includes(cues)) return null;
  const spot = c[where];
  switch (cues) {
    case 2:
      return <GreenBadge where={where} spot={spot} />;
    case 3:
      return <InfoTip where={where} spot={spot} />;
    case 4:
      return <MiniChecklist where={where} spot={spot} />;
    case 5:
      return <Signpost where={where} spot={spot} />;
    default:
      return <TextLink where={where} spot={spot} />;
  }
}

type LookProps = { where: CueSpot; spot: string };

/* 1. Text links */
function TextLink({ where, spot }: LookProps) {
  return (
    <a href={TO_IMPACT} className={`${c.text} ${spot}`}>
      <i className="ph ph-house-line" aria-hidden="true" />
      Where your ticket goes
      <Arrow where={where} />
    </a>
  );
}

/* 2. Green badges */
function GreenBadge({ where, spot }: LookProps) {
  return (
    <a href={TO_IMPACT} className={`badge tone-green ${c.badge} ${spot}`}>
      <i className="ph ph-house-line" aria-hidden="true" />
      Builds housing
      <Arrow where={where} />
    </a>
  );
}

/* 3. Info tips: hover or focus opens it on a desktop; a tap toggles it */
function InfoTip({ where, spot }: LookProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);
  return (
    <span ref={ref} className={`${c.tip} ${spot} ${open ? c.tipOpen : ""}`}>
      <button type="button" className={c.tipButton} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <i className="ph ph-info" aria-hidden="true" />
        <span className={where === "receipt" ? c.srOnly : undefined}>Where it goes</span>
      </button>
      <span className={`${c.tipPop} tone-green`} role="note">
        <span className={c.tipLine}>{TIP_LINE}</span>
        <a href={TO_IMPACT} className={c.tipLink}>
          See the impact <Arrow where={where} />
        </a>
      </span>
    </span>
  );
}

/* 4. Mini checklist */
const CHECKS = ["Land", "Builders", "Operators"] as const;

function MiniChecklist({ where, spot }: LookProps) {
  return (
    <a
      href={TO_IMPACT}
      className={`${c.checklist} tone-green ${spot}`}
      aria-label="The plan: land, builders and operators are in place; funding is next, and your ticket helps. See the impact."
    >
      {CHECKS.map((item) => (
        <span key={item} className={c.checkItem}>
          <i className="ph ph-check-circle" aria-hidden="true" />
          {item}
        </span>
      ))}
      <span className={`${c.checkItem} ${c.checkOpen}`}>
        <i className="ph ph-circle-dashed" aria-hidden="true" />
        Funding
      </span>
      <Arrow where={where} />
    </a>
  );
}

/* 5. Signposts */
function Signpost({ where, spot }: LookProps) {
  return (
    <span className={`${c.sign} ${spot}`}>
      <span className={c.signRule} aria-hidden="true" />
      <a href={TO_IMPACT} className={c.signLink}>
        <i className="ph ph-house-line" aria-hidden="true" />
        Why it matters
        <Arrow where={where} />
      </a>
      <span className={c.signRule} aria-hidden="true" />
    </span>
  );
}
