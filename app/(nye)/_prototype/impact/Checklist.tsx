"use client";

// "Where we are": the have / need story as a checklist. Land, contractors and operators are done;
// the build is the one open, highlighted row (what the gala raises money for); staff is committed
// by partners and board members, never the ticket's job (owner). One color logic: strong green =
// complete, pale green = committed, gold = still needed (the section's one lit item). The rows
// are tinted by status (round 10 pick), and readers always get the status in words.

import { type Piece, PIECES, PLAN, YOUR_TICKET } from "./story";
import c from "./Checklist.module.css";

type Status = Piece["status"];

const STATUS_WORD: Record<Status, string> = { have: "Complete", need: "Needed", covered: "Committed" };

/** The status mark, a bare Phosphor (regular) icon; the row's tint carries the color. */
const MARKS: Record<Status, string> = { have: "check-circle", covered: "handshake", need: "circle-dashed" };

function Mark({ status }: { status: Status }) {
  return (
    <span className={`${c.mark} ${c.look_bare} ${c[`mark_${status}`]}`} aria-hidden="true">
      <i className={`ph ph-${MARKS[status]}`} />
    </span>
  );
}

/** The gold tag on the build. */
function TicketTag() {
  return (
    <span className={`${c.ticketTag} tone-gold`}>
      <i className="ph ph-ticket" aria-hidden="true" /> {YOUR_TICKET}
    </span>
  );
}

/** The row's end: the build's ticket tag, or the committed chip. */
function RowEnd({ status }: { status: Status }) {
  if (status === "need") return <TicketTag />;
  if (status === "covered") return <span className={`${c.chip} ${c.chip_covered}`}>Committed</span>;
  return null;
}

export function Checklist() {
  return (
    <div className={`${c.card} ${c.tinted} tone-green`}>
      <div className={c.cardTop}>
        <p className={`overline ${c.cardHead}`}>Where we are</p>
      </div>
      <ul className={c.check}>
        {PIECES.map((p) => (
          <li key={p.id} className={`${c.row} ${c[`row_${p.status}`]} ${p.status === "need" ? "tone-gold" : ""}`}>
            <Mark status={p.status} />
            <span className={c.srOnly}>{STATUS_WORD[p.status]}:</span>
            <span className={c.text}>
              <strong>{p.label}</strong>
              <span>{p.text}</span>
            </span>
            <RowEnd status={p.status} />
          </li>
        ))}
      </ul>
      {/* The plan sits under where we are, its natural next step */}
      <div className={c.next}>
        <p className={`overline ${c.cardHead}`}>What&apos;s next</p>
        <ol className={c.plan}>
          {PLAN.map((step) => (
            <li key={step.text}>
              <i className={`ph ph-${step.icon}`} aria-hidden="true" />
              <span>{step.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
