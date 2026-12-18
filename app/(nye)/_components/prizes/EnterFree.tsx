"use client";

// The drawing sign-up's "Enter" button (owner: just "Enter"), an outline button that opens the
// entry splash, or the entrant's confirmation once entered.
import { openSplash } from "../giveaway/splashOpen";
import { useEntry, usePhase } from "../giveaway/state";
import s from "./prizes.module.css";

export function EnterFree() {
  const entry = useEntry();
  const phase = usePhase();
  if (phase !== "open") return <p className={s.status}>Entries are closed.</p>;
  if (entry !== null) {
    return (
      <p className={s.status} role="status">
        <strong>You&apos;re entered.</strong> Good luck, {entry}.
      </p>
    );
  }
  return (
    <button type="button" className="btn btn-secondary" onClick={openSplash}>
      <i className="ph ph-gift" aria-hidden="true" /> Enter
    </button>
  );
}
