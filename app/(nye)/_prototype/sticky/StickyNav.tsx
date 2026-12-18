"use client";

// The sticky countdown pill (round 9, owner's pick): once the top banner scrolls away, the pill
// holds the countdown and grows a small "Claim your night" button. No price or offer, just the
// clock and the button (owner). The button shows only once the first booking button has scrolled
// past, and it steps aside while another booking button (`[data-book]`) is on screen, so a view
// never has two primary buttons. The countdown stays when the button hides. The pill publishes
// its height as `--countdown-h`.

import { TicketLink } from "../../_components/givebutter";
import { CtaLabel } from "../cta";
import { usePublishHeight, useBookVisibility } from "../timer/useBookVisibility";
import { type Countdown, END_LABEL, ENDED_LINE, PILL_WORDS, UNTIL, useCountdown } from "../timer/useCountdown";
import n from "./StickyNav.module.css";

/** The ticking text, or the line before the clock starts, or the ended line. */
function Clock({ c }: { c: Countdown | null }) {
  if (!c) return <span className={n.digits}>{UNTIL}</span>;
  if (c.ended) return <span className={n.digits}>{ENDED_LINE}</span>;
  return (
    <span className={n.digits} role="timer" aria-label={END_LABEL}>
      {c.short}
    </span>
  );
}

/** Timer icon, the pill's few words (dropped on a phone), the clock. */
function CountdownLine() {
  const c = useCountdown();
  const live = c && !c.ended;
  return (
    <span className={n.count}>
      <i className="ph ph-timer" aria-hidden="true" />
      {live ? <span className={n.countWords}>{PILL_WORDS}</span> : null}
      <Clock c={c} />
    </span>
  );
}

/** The one booking button, or nothing while another booking button is in view. */
function Book({ show }: { show: boolean }) {
  return (
    <span className={`${n.book} ${show ? n.bookOn : ""}`} aria-hidden={!show} inert={!show}>
      <TicketLink className="btn btn-primary btn-sm" placement="sticky">
        <i className="ph ph-ticket" aria-hidden="true" /> <CtaLabel offer="stayAndPlay" size="short" />
      </TicketLink>
    </span>
  );
}

export function StickyNav({ gone }: { gone: boolean }) {
  const { passed, otherVisible } = useBookVisibility();
  const book = passed && !otherVisible;
  const ref = usePublishHeight<HTMLDivElement>(gone);
  return (
    <div ref={ref} className={`${n.top} ${n.pillWrap} ${gone ? n.on : ""}`} aria-hidden={!gone} inert={!gone}>
      <div className={`${n.pill} tone-gold ${book ? n.pillOpen : ""}`}>
        <a href="#tickets" className={n.pillCount}>
          <CountdownLine />
        </a>
        <span className={n.pillDeal}>
          <span className={n.pillRule} aria-hidden="true" />
          <Book show={book} />
        </span>
      </div>
    </div>
  );
}
