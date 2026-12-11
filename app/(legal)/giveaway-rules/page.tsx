import type { Metadata } from "next";
import s from "../legal.module.css";

// Set to the day the wording last changed. A literal string keeps the page static.
const LAST_UPDATED = "December 11, 2026";

/** Pending counsel (#18): shown until counsel's official rules replace the draft below. */
const DRAFT_BANNER =
  "Draft: placeholder text pending counsel review. These are not yet the official rules.";

const CONTACT = "canyon@onehouseproject.com";

export const metadata: Metadata = {
  title: "Kitchen Design Drawing Official Rules | One House Project",
  description: "The official rules for One House Project's free kitchen design drawing.",
};

// The free kitchen design drawing's draft rules (owner, 2026-12-11), adapted from the December 4
// giveaway's rules, which now live at /giveaway-rules/stay-and-play. Bracketed notes are facts
// to confirm before publishing. Counsel's final text replaces them, and the banner comes off
// when it does.
export default function GiveawayRulesPage() {
  return (
    <main className={s.page}>
      <div className={s.column}>
        <p className={s.banner} role="note">
          {DRAFT_BANNER}
        </p>
        <h1>Free Kitchen Design Drawing Official Rules</h1>
        <p className={s.updated}>Last updated {LAST_UPDATED}</p>

        <h2>Sponsor and eligibility</h2>
        <p>
          One House Project, Inc., 1778 New Market Rd, New Market, AL 35761. Open to Alabama
          residents age 21 or older at entry. People involved in administering the drawing and
          members of their immediate families or households are ineligible. Employees of Compass
          Design Studio and their immediate families or households are also ineligible. Void where
          prohibited. <a href="https://www.onehouseproject.com/">Sponsor address</a>
        </p>

        <h2>How to enter</h2>
        <p>
          Submit your email and name at the <a href="/nye#giveaway">free entry form</a>. Entries
          open when the form appears on events.onehouseproject.com/nye and must be received before{" "}
          <strong>12:00 p.m. Central Time on Thursday, December 31, 2026</strong>. Limit one entry
          per person. Buying a ticket, donating, attending the event, playing with chips or
          subscribing has no effect on entry or odds. Play chips earn no entries. Ticket holders
          enter through the same form. Entries in the December 4 Stay &amp; Play giveaway do not
          carry over.
        </p>

        <h2>Drawing and claim</h2>
        <p>
          At <strong>2:00 p.m. Central Time on Thursday, December 31, 2026</strong>, OHP will
          randomly select one potential winner from all eligible entries. The drawing is held apart
          from the event. Odds depend on the number of eligible entries received. OHP will notify
          the potential winner by email that afternoon. They must reply by{" "}
          <strong>5:00 p.m. Central Time on Thursday, January 7, 2027</strong> and return a signed
          eligibility declaration and a Form W-9, by email or e-signature. If they decline, miss
          the deadline or are ineligible, OHP will randomly select an alternate. You need not
          attend the event, buy a ticket or donate to win. With the winner&apos;s permission, OHP
          may announce their first name and city.
        </p>

        <h2>Prize</h2>
        <p>
          One kitchen design package donated by Compass Design Studio: a complete kitchen design
          for one residence, with drawings of the new layout and the finishes and fixtures
          selected. Approximate retail value $6,000 [confirm with Compass]. Design services only:
          construction, materials, installation and permits are not included. The residence must
          be owned by the winner, or the winner must have the owner&apos;s written permission
          [confirm Compass&apos;s service area]. The design must be scheduled with Compass by [date,
          confirm]. The prize is not transferable and has no cash substitute. The winner is
          responsible for any taxes; OHP [or Compass, confirm] issues Form 1099-MISC if required.
          If Compass cannot provide the prize, OHP will award a noncash prize of equal or greater
          value.
        </p>

        <h2>Platform release and contact</h2>
        <p>
          By entering, each participant releases and holds harmless Meta, including Facebook and
          Instagram, from liability arising from the drawing to the extent permitted by law. The
          drawing is sponsored and administered by One House Project, Inc. and is in no way
          sponsored, endorsed, administered by or associated with Facebook or Instagram.
          Questions may be sent to <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
        </p>

        <p>
          The rules of the December 4 Stay &amp; Play for Two giveaway, which has closed, are at{" "}
          <a href="/giveaway-rules/stay-and-play">/giveaway-rules/stay-and-play</a>.
        </p>
      </div>
    </main>
  );
}
