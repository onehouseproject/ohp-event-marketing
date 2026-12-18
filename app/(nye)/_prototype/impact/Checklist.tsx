"use client";

// PROTOTYPE, round 10 (2026-12-17). The have / need story: the owner picked round 9's checklist
// (progress 1). Five rows: land, contractors and operators done; the build is the one open,
// highlighted row (what the gala raises money for); staff is committed by partners and board
// members, never the ticket's job. Round 10 (owner): greener checks, a lighter green for
// committed, labels "Build" and "Staff", and `?statusMark=1..5` for how complete and committed
// differ. Every option keeps one color logic: strong green = complete, pale green = committed,
// gold = still needed (the section's one lit item). Readers always get the status in words.
//   1 Solid vs outline  a filled green check circle vs an outlined pale-green check
//   2 Two icons         a check for complete, a handshake for committed
//   3 Row tint          complete rows wash green from the left, committed paler, build gold
//   4 Word chips        every row ends in "Complete", "Committed" or "Needed", with a legend
//   5 Ring fill         a ring full for complete, three quarters for committed, empty for need
// Rounds 8 and 9's other have / need designs are in tmp/nye-prototype-round-9/.

import type { Option } from "../variants";
import { useVariants } from "../VariantContext";
import { type Piece, PIECES, PLAN, YOUR_TICKET } from "./story";
import c from "./Checklist.module.css";

type Status = Piece["status"];

const STATUS_WORD: Record<Status, string> = { have: "Complete", need: "Needed", covered: "Committed" };

/** How each option draws the mark: a filled disc, an outlined ring or a bare icon, and which
 * Phosphor (regular) icon sits in it. The page loads only the regular weight, so "filled" is a
 * green disc behind a regular check. */
type Look = "solid" | "outline" | "dashed" | "bare";
const MARKS: Record<1 | 2 | 3 | 4, Record<Status, [Look, string]>> = {
  1: { have: ["solid", "check"], covered: ["outline", "check"], need: ["dashed", "plus"] },
  2: { have: ["solid", "check"], covered: ["outline", "handshake"], need: ["dashed", "plus"] },
  3: { have: ["bare", "check-circle"], covered: ["bare", "handshake"], need: ["bare", "circle-dashed"] },
  4: { have: ["solid", "check"], covered: ["outline", "seal-check"], need: ["dashed", "plus"] },
};

/** The status mark: an icon in a disc or ring, or for option 5 a ring filled by how far along. */
function Mark({ status, option }: { status: Status; option: Option }) {
  if (option === 5) {
    return (
      <span className={`${c.ring} ${c[`ring_${status}`]}`} aria-hidden="true">
        <span className={c.ringHole}>
          {status === "have" ? <i className="ph ph-check" /> : null}
          {status === "covered" ? <i className="ph ph-handshake" /> : null}
        </span>
      </span>
    );
  }
  const [look, icon] = MARKS[option as 1 | 2 | 3 | 4][status];
  return (
    <span className={`${c.mark} ${c[`look_${look}`]} ${c[`mark_${status}`]}`} aria-hidden="true">
      <i className={`ph ph-${icon}`} />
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

/** Option 4's chip, which says the status out loud. */
function WordChip({ status }: { status: Status }) {
  return <span className={`${c.chip} ${c[`chip_${status}`]}`}>{STATUS_WORD[status]}</span>;
}

/** The row's end: the build's ticket tag, then option 4's word chip or the committed chip. */
function RowEnd({ status, option }: { status: Status; option: Option }) {
  if (option === 4) {
    return (
      <span className={c.ends}>
        {status === "need" ? <TicketTag /> : null}
        <WordChip status={status} />
      </span>
    );
  }
  if (status === "need") return <TicketTag />;
  if (status === "covered") return <span className={`${c.chip} ${c.chip_covered}`}>Committed</span>;
  return null;
}

function Legend() {
  return (
    <p className={c.legend} aria-hidden="true">
      <span className={c.legendItem}>
        <span className={`${c.dot} ${c.dot_have}`} /> Complete
      </span>
      <span className={c.legendItem}>
        <span className={`${c.dot} ${c.dot_covered}`} /> Committed
      </span>
      <span className={c.legendItem}>
        <span className={`${c.dot} ${c.dot_need}`} /> Needed
      </span>
    </p>
  );
}

export function Checklist() {
  const { statusMark } = useVariants();
  const option: Option = statusMark >= 1 && statusMark <= 5 ? statusMark : 1;
  return (
    <div className={`${c.card} ${c[`opt${option}`]} tone-green`}>
      <div className={c.cardTop}>
        <p className={`overline ${c.cardHead}`}>Where we are</p>
        {option === 4 ? <Legend /> : null}
      </div>
      <ul className={c.check}>
        {PIECES.map((p) => (
          <li key={p.id} className={`${c.row} ${c[`row_${p.status}`]} ${p.status === "need" ? "tone-gold" : ""}`}>
            <Mark status={p.status} option={option} />
            {option === 4 ? null : <span className={c.srOnly}>{STATUS_WORD[p.status]}:</span>}
            <span className={c.text}>
              <strong>{p.label}</strong>
              <span>{p.text}</span>
            </span>
            <RowEnd status={p.status} option={option} />
          </li>
        ))}
      </ul>
      {/* Round 10 tightening: the plan sits under where we are, its natural next step */}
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
