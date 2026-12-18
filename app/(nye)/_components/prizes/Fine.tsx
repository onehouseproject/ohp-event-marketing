import { DRAWING_AUTO_ENTRY, GIVEAWAY_RULES_URL } from "../../event";
import s from "./prizes.module.css";

// The drawing's small print.

/** The short form (owner): "No purchase necessary. See official rules." */
export function ShortFine() {
  return (
    <p className={s.fine}>
      {DRAWING_AUTO_ENTRY.short} <a href={GIVEAWAY_RULES_URL}>official rules</a>.
    </p>
  );
}

/** The sign-up's small print (owner): the official rules carry the full terms, so one line does it. */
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
