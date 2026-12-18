import Image from "next/image";
import ohpLogo from "../_assets/ohp-logo-white.svg";
import { GIVEAWAY, GIVEAWAY_RULES_URL, PRIVACY_URL } from "../event";
import { ImpactLink } from "../_prototype/cues/ImpactLink";
import { BookButton } from "./shared";
import s from "./Closing.module.css";
import u from "./shared.module.css";

/**
 * The last ask: one line and one button. PROTOTYPE, round 8 (owner, 2026-12-17): the footer is
 * radically simpler, so the lead and the "Single tickets from $149" link are gone. The legal
 * strip keeps only what the page can't drop: who runs the night, 21+, that play chips are worth
 * nothing (Meta review, 2026-12-11), the privacy notice (Meta Pixel) and the drawing's rules.
 */
export function Closing() {
  return (
    <section className={s.closing}>
      <div className="bulb-row" />
      <div className={s.closingInner}>
        {/* Final review (2026-12-18, owner): a simpler line, and the route back up to the impact
            section is the line itself ("36 new beds"), not a separate signpost. */}
        <h2 className={`display-m ${u.h2}`}>
          New year. <ImpactLink arrow={false}>36 new beds</ImpactLink> for Huntsville.
        </h2>
        <BookButton placement="closing" />
      </div>
      <footer className={s.footer}>
        <div className={s.footerInner}>
          <Image src={ohpLogo} alt="One House Project" className={u.ohp} />
          <p>
            Presented by One House Project, Inc., a 501(c)(3) public charity. 21+ with photo ID.
            Play chips have no cash value.{" "}
            <a href={PRIVACY_URL}>Privacy notice</a>
            {GIVEAWAY.onPage ? (
              <>
                {" · "}
                <a href={GIVEAWAY_RULES_URL}>Official rules</a>
              </>
            ) : null}
          </p>
        </div>
      </footer>
    </section>
  );
}
