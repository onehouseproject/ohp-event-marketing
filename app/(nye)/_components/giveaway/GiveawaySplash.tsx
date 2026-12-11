"use client";

import Image from "next/image";
import kitchen from "../../_assets/compass-work/kitchen-green.jpg";
import { GIVEAWAY, GIVEAWAY_BUYER_LINE } from "../../event";
import { GiveawayDialog } from "./GiveawayDialog";
import { GiveawayForm } from "./GiveawayForm";
import { openSplash, useSplash } from "./splashOpen";
import { useEntry, usePhase } from "./state";
import s from "./GiveawaySplash.module.css";

// The free kitchen design drawing on /nye: a splash over the page that opens only when asked,
// from the hero's line, the drawing section's button or /nye#giveaway. It reuses the December 4
// giveaway's splash and form (issue #21). The window is read in the browser; the server enforces
// the same cutoff.

const PRIZES = [
  ["compass-tool", "Your new layout, drawn"],
  ["swatches", "Finishes and fixtures picked"],
  ["blueprint", "Plans ready for a contractor"],
] as const;

const CLOSED_NOTE = {
  closed: "Entries are closed. We draw the winner at 2 p.m. CT today.",
  drawn: "We drew the winner on December 31. Thanks to everyone who entered.",
} as const;

/**
 * The hero's line that opens the splash, placed after the ticket options. It carries
 * `id="giveaway"`, so /nye#giveaway lands on it if scripts fail. It hides once entries close.
 * It says "free drawing" and never "win": it sits on the screen that holds the price.
 */
export function SplashHeroNote() {
  const entry = useEntry();
  const phase = usePhase();
  if (phase !== "open") return null;
  return (
    <a
      id="giveaway"
      href="#giveaway"
      className={`${s.heroNote} tone-gold`}
      onClick={(event) => {
        event.preventDefault();
        openSplash();
      }}
    >
      <i className="ph ph-gift" aria-hidden="true" />
      {entry === null ? (
        <span>
          <strong>Free drawing</strong> for a $6,000 kitchen design. No ticket needed.
        </span>
      ) : (
        <span>
          <strong>You&apos;re entered</strong> in the kitchen design drawing.
        </span>
      )}
    </a>
  );
}

/** The button in the drawing section that opens the splash, or the entrant's confirmation. */
export function EnterButton({ className = "" }: { className?: string }) {
  const entry = useEntry();
  const phase = usePhase();
  if (phase !== "open") {
    return <p className={`${s.sectionNote} ${className}`}>{CLOSED_NOTE[phase]}</p>;
  }
  return entry === null ? (
    <button type="button" className={`btn btn-gold btn-lg ${className}`} onClick={openSplash}>
      <i className="ph ph-gift" aria-hidden="true" /> Enter free
    </button>
  ) : (
    <p className={`${s.sectionNote} ${className}`} role="status">
      <strong>You&apos;re entered.</strong> Good luck, {entry}.
    </p>
  );
}

/**
 * The splash: a kitchen from Compass's own work, "free drawing", the prize's value lit, what the
 * package holds, then the closing time, the free-entry line and the form. After the cutoff, a
 * closed or drawn note takes the form's place. `autoOpen` and `simulate` let the review
 * prototype show the other opening rule and test the form without sending an entry.
 */
export function GiveawaySplash({
  autoOpen = GIVEAWAY.autoOpen,
  simulate = false,
}: { autoOpen?: boolean; simulate?: boolean } = {}) {
  const dialog = useSplash(autoOpen);
  const entry = useEntry();
  const phase = usePhase();

  return (
    <GiveawayDialog dialogRef={dialog.ref} label="Enter the free kitchen design drawing">
      <div className={s.photo}>
        <Image src={kitchen} alt="" sizes="520px" placeholder="blur" className={s.photoImg} />
      </div>
      <div className={s.head}>
        {/* Once entered, the lit "you're in" takes this sign's place: two lit signs at most */}
        {entry === null ? <p className={`neon-sign tone-gold ${s.sign}`}>free drawing</p> : null}
        <p className={`${s.deal} tone-gold`}>
          <span className={`stat-value ${s.dealValue}`}>{GIVEAWAY.prizeValue}</span>
        </p>
        <p className={s.dealWhat}>Kitchen design package from Compass Design Studio</p>
        <ul className={s.tiles}>
          {PRIZES.map(([icon, label]) => (
            <li key={icon}>
              <i className={`ph ph-${icon}`} aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>

      {phase === "open" ? (
        <>
          {entry === null ? (
            <div className={s.when}>
              <p className={`badge ${s.chip}`}>
                <i className="ph ph-hourglass-medium" aria-hidden="true" /> {GIVEAWAY.closesChip}
              </p>
              <p className={s.buyers}>{GIVEAWAY_BUYER_LINE}</p>
            </div>
          ) : null}
          <GiveawayForm onBeforeBook={dialog.close} simulate={simulate} />
          {entry === null ? (
            <button type="button" className={s.skip} onClick={dialog.close}>
              No thanks, back to the party
            </button>
          ) : null}
        </>
      ) : (
        <p className={s.closed} role="status">
          {CLOSED_NOTE[phase]}
        </p>
      )}
    </GiveawayDialog>
  );
}
