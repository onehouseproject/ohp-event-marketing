"use client";

// PROTOTYPE, round 2; round 8 (owner): the label is just "Enter". The free sign-up's button for the bottom of the page, in a quieter look
// than the drawing card's gold one: "secondary" (an outline button) or "text" (a link-style
// button). It opens the same entry splash, and shows the entrant's confirmation once entered.
import { openSplash } from "../../_components/giveaway/splashOpen";
import { useEntry, usePhase } from "../../_components/giveaway/state";
import s from "./extras.module.css";

export function EnterFree({ look = "secondary" }: { look?: "secondary" | "text" }) {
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
  return look === "text" ? (
    <button type="button" className={s.textButton} onClick={openSplash}>
      Enter <i className="ph ph-arrow-right" aria-hidden="true" />
    </button>
  ) : (
    <button type="button" className="btn btn-secondary" onClick={openSplash}>
      <i className="ph ph-gift" aria-hidden="true" /> Enter
    </button>
  );
}
