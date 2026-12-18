import Image from "next/image";
import ohpLogo from "../_assets/ohp-logo-white.svg";
import { ExtrasSlot } from "../_prototype/extras/ExtrasSlot";
import { getVariants } from "../_prototype/server";
import { ImpactLink } from "../_prototype/cues/ImpactLink";
import { TicketOptions } from "../_prototype/tickets";
import s from "./TicketTable.module.css";
import u from "./shared.module.css";

// Every button opens the same Givebutter ticket list: Givebutter cannot open checkout with
// one ticket already chosen. Keep the ticket names here identical to the names in Givebutter
// so a visitor finds the one they clicked.
//
// PROTOTYPE (2026-12-17, round 4): the `tickets` option picks one of five shapes, all four
// tickets visible in each, in _prototype/tickets/; fold the winner back in here. The Hotel Room
// add-on card is gone (owner). The countdown banner, not this section,
// says when prices change. No shape ties a ticket to a prize or counts chips (owner, 2026-12-11).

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
  const { tickets } = getVariants();
  return (
    <section className={s.section} id="tickets">
      <div className={s.inner}>
        <h2 className={`display-m ${u.h2}`}>Choose your tickets</h2>
        <TicketOptions option={tickets} />
        {/* PROTOTYPE: a drawing note under the tickets, if the extras option uses one */}
        <ExtrasSlot where="tickets" />
        <Organizer />
      </div>
    </section>
  );
}
