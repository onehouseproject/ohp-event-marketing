import Image from "next/image";
import ohpLogo from "../_assets/ohp-logo-white.svg";
import { ImpactLink } from "../_prototype/cues/ImpactLink";
import { FourReceipts } from "../_prototype/tickets/Receipts";
import s from "./TicketTable.module.css";
import u from "./shared.module.css";

// Every button opens the same Givebutter ticket list: Givebutter cannot open checkout with
// one ticket already chosen. Keep the ticket names here identical to the names in Givebutter
// so a visitor finds the one they clicked.
//
// All four tickets show at once as receipts (owner, round 4: a toggle would hide tickets). The
// countdown banner, not this section, says when prices change. Nothing here ties a ticket to a
// prize or counts chips (owner, 2026-12-11).

/** Who is selling, in the place where a visitor decides. */
function Organizer() {
  return (
    <div className={s.organizer}>
      <Image src={ohpLogo} alt="One House Project" className={s.organizerLogo} />
      <div className={s.organizerText}>
        {/* Final review (2026-12-18, owner): the route to #impact lives in this sentence, saying
            what the ticket supports, instead of a separate "Why it matters" signpost. */}
        <p>
          <strong>Presented by One House Project, Inc.</strong>, a 501(c)(3) public charity{" "}
          <ImpactLink>building workforce housing in Huntsville</ImpactLink>.
        </p>
        <p>Secure checkout by Givebutter. Your tickets arrive by email.</p>
      </div>
    </div>
  );
}

/** "Choose your tickets": the four tickets, then the organizer. */
export function TicketTable() {
  return (
    <section className={s.section} id="tickets">
      <div className={s.inner}>
        <h2 className={`display-m ${u.h2}`}>Choose your tickets</h2>
        <FourReceipts />
        <Organizer />
      </div>
    </section>
  );
}
