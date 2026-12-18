import { DRAWING_AUTO_ENTRY, GIVEAWAY_RULES_URL } from "../../event";
import s from "./extras.module.css";

// PROTOTYPE, round 3. The small print the kitchen-and-beach options share.

/** Stands beside every auto-entry claim: buying is one way in, never the only way. */
export function AutoEntryFine({ announced = false }: { announced?: boolean }) {
  return (
    <p className={s.fine}>
      {announced ? `${DRAWING_AUTO_ENTRY.announced} ` : null}
      {DRAWING_AUTO_ENTRY.noPurchase} <a href={GIVEAWAY_RULES_URL}>Official rules</a>
    </p>
  );
}

/** The short form (owner, round 4): "No purchase necessary. See official rules." */
export function ShortFine() {
  return (
    <p className={s.fine}>
      {DRAWING_AUTO_ENTRY.short} <a href={GIVEAWAY_RULES_URL}>official rules</a>.
    </p>
  );
}

/** The bottom sign-up's small print. Round 8 (owner): anyone can enter and the official rules
 * carry the full terms, so one line does it. */
export function SignUpFine() {
  return (
    <p className={s.fine}>
      No purchase necessary. See <a href={GIVEAWAY_RULES_URL}>official rules</a> for details.
    </p>
  );
}

/** `id="giveaway"` marks the sign-up, so /nye#giveaway lands here when the splash can't open. */
export function Anchor() {
  return <span id="giveaway" className={s.anchor} />;
}
