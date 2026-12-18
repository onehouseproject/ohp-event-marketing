import Image from "next/image";
import compassLockup from "../_assets/compass-lockup-horizontal-light-gold.svg";
import { COMPASS_URL, PRIZE_VALUE_NOTE } from "../event";
import s from "./Prize.module.css";
import { InfoLine } from "./shared";

// The pieces of the free kitchen design drawing's card.

/**
 * The donor credit. The Compass lockup is placed exactly as supplied, with clear space
 * around it and no glow: the studio's own rules for its mark.
 */
export function CompassCredit() {
  return (
    <div className={s.compass}>
      <span className="overline">Generously donated by</span>
      <a href={COMPASS_URL} target="_blank" rel="noopener" className={s.compassLink}>
        <Image src={compassLockup} alt="Compass Design Studio" className={s.compassMark} unoptimized />
      </a>
    </div>
  );
}

/** What the kitchen design package is, in four lines. */
export function PrizeFacts() {
  return (
    <ul className={`${s.facts} tone-gold`}>
      <li>
        <i className="ph ph-compass-tool" aria-hidden="true" />
        <span>
          <strong>A complete kitchen design</strong>: drawings of your new layout, with the
          finishes and fixtures picked out.
        </span>
      </li>
      <li>
        <i className="ph ph-blueprint" aria-hidden="true" />
        <span>
          <strong>See your new kitchen before anything gets torn out</strong>, then take the
          plans to a contractor for a quote.
        </span>
      </li>
      <li>
        <i className="ph ph-tag" aria-hidden="true" />
        <InfoLine note={PRIZE_VALUE_NOTE} quiet className={s.value}>
          Valued at <strong>$6,000</strong>.
        </InfoLine>
      </li>
      <li>
        <i className="ph ph-gift" aria-hidden="true" />
        <span>
          {/* PROTOTYPE, round 2 (owner, 2026-12-17) */}
          <strong>Every ticket buyer is entered automatically</strong>, and anyone can enter free.
          The winner is announced at the gala, and you don&apos;t need to attend to win.
        </span>
      </li>
    </ul>
  );
}
