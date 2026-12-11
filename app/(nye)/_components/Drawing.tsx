import Image from "next/image";
import kitchen from "../_assets/compass-work/kitchen-green.jpg";
import { COMPASS_URL, GIVEAWAY, GIVEAWAY_RULES_URL } from "../event";
import { CompassWork } from "./CompassWork";
import { EnterButton } from "./giveaway/GiveawaySplash";
import { CompassCredit, PrizeFacts } from "./Prize";
import s from "./Drawing.module.css";
import u from "./shared.module.css";

// The free kitchen design drawing as its own section, apart from the night and the tickets
// (owner, 2026-12-11). It keeps `id="win"`, so the December 3 email's links still land here.
// "card" is the full prize card that used to sit in the run of show; "band" is one compact row.

/** The small print every version carries: free entry, who can enter, when, and the rules. */
function FinePrint() {
  return (
    <p className={s.fine}>
      No purchase, donation or attendance needed. Alabama residents 21+. {GIVEAWAY.closesShort}{" "}
      Drawn at 2 p.m. CT. <a href={GIVEAWAY_RULES_URL}>Official rules</a>
    </p>
  );
}

const EYEBROW = "Free drawing · No ticket needed";

/** The drawing, as a full card or a compact band. */
export function Drawing({ look = "card" }: { look?: "card" | "band" }) {
  if (look === "band") {
    return (
      <section className={s.bandSection} id="win">
        <div className={`${s.band} tone-gold`}>
          <div className={s.bandPhoto}>
            <Image
              src={kitchen}
              alt="A green kitchen designed by Compass Design Studio"
              sizes="(max-width: 700px) 100vw, 320px"
              placeholder="blur"
              className={s.bandImg}
            />
          </div>
          <div className={s.bandText}>
            <p className="eyebrow">{EYEBROW}</p>
            <p className={s.bandTitle}>
              <span className={`stat-value ${s.bandAmount}`}>{GIVEAWAY.prizeValue}</span> kitchen
              design package from Compass Design Studio
            </p>
            <FinePrint />
          </div>
          <EnterButton className={s.bandEnter} />
        </div>
      </section>
    );
  }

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
          <PrizeFacts />
          <div className={s.enter}>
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
