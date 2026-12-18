import { COMPASS_URL, GIVEAWAY, GIVEAWAY_RULES_URL } from "../event";
import { CompassWork } from "./CompassWork";
import { EnterButton } from "./giveaway/GiveawaySplash";
import { CompassCredit } from "./Prize";
import s from "./Drawing.module.css";
import u from "./shared.module.css";

// The free kitchen design drawing as its own section, apart from the night and the tickets
// (owner, 2026-12-11). The card is the prize card that used to sit in the run of show, now with
// its own Enter button. It keeps `id="win"`, so the December 3 email's links still land here.

/** The small print under the button. PROTOTYPE, round 8 (owner): anyone can enter, and the
 * official rules carry the full terms, so one line does it. */
function FinePrint() {
  return (
    <p className={s.fine}>
      No purchase necessary. See <a href={GIVEAWAY_RULES_URL}>official rules</a> for details.
    </p>
  );
}

const EYEBROW = "Free drawing · Every ticket buyer is entered";

/** The drawing's card: the Compass slides, the value, the facts, the button and the donor. */
export function Drawing() {
  return (
    <section className={u.section} id="win">
      <div className={u.inner}>
        <div className={`${s.card} tone-gold`}>
          <div className={s.head}>
            <p className="eyebrow">{EYEBROW}</p>
            <h2 className={`display-m ${u.h2}`}>Win a kitchen design for your home</h2>
          </div>
          <CompassWork />
          <div className={s.text}>
            <p className={`stat-value ${s.amount}`}>{GIVEAWAY.prizeValue}</p>
            <p className={s.title}>A kitchen design package from Compass Design Studio.</p>
          </div>
          {/* PROTOTYPE, round 8: the facts list is gone; the card says less (owner) */}
          <div className={s.enter}>
            {/* PROTOTYPE, round 2: the sign-up carries #giveaway now that the hero line is gone */}
            <span id="giveaway" />
            <EnterButton />
            <FinePrint />
          </div>
          <div className={s.donor}>
            <CompassCredit />
            <a href={COMPASS_URL} target="_blank" rel="noopener" className="btn btn-secondary">
              Visit Compass <i className="ph ph-arrow-up-right" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
