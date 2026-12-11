"use client";

import Link from "next/link";
import { useState } from "react";
import { GROUPS, RECOMMENDED, type PageOptions } from "./options";
import s from "./ReviewPanel.module.css";

// PROTOTYPE (2026-12-11): the panel on /nye/review that switches the design choices. Each choice
// is a link to the same page with that pick in the address, so a pick can be shared or reloaded.

/** What every version of the page already carries, whatever the picks. */
const ALWAYS = [
  ["#tickets", "The \"Eligible for prizes\" row is gone from the ticket table."],
  ["#tickets", "Chips read \"Starting play chips\", with a bubble: chips win nothing."],
  [null, "The $6,000 prize is no longer a stop in the evening's schedule."],
  [null, "The expired Dec 4 giveaway is gone. Its pop-up is now the drawing's entry form."],
  [null, "\"Every ticket helps build a home\" replaces \"Every chip builds a home\" (heading and link preview)."],
  [null, "FAQ: the chips answer says chips win nothing; \"Do I need a ticket for the kitchen design drawing?\" replaces \"What can I win?\"."],
  [null, "Footer: the chips line drops \"No cash prizes\"; one line says the drawing is free, with the rules."],
  ["/giveaway-rules", "Rules: the kitchen drawing's draft rules; the Dec 4 rules move to their own page."],
  [null, "The video is off behind one switch. Its code and upload are untouched."],
  [null, "Drawing entries send a custom DrawingEntry event to Meta, never Lead."],
  [null, "Prototype only: the entry form here pretends to submit and sends nothing."],
] as const;

/** The address for the current picks with one changed. Recommended picks stay out of it. */
function hrefWith(options: PageOptions, key: keyof PageOptions, value: string): string {
  const next = { ...options, [key]: value } as Record<string, string>;
  const params = new URLSearchParams();
  for (const group of GROUPS) {
    if (next[group.key] !== RECOMMENDED[group.key]) params.set(group.key, next[group.key]);
  }
  const query = params.toString();
  return query ? `?${query}` : "?";
}

/** One line per pick, for pasting back into the conversation. */
function summary(options: PageOptions): string {
  return GROUPS.map((group) => {
    const choice = group.choices.find((c) => c.value === options[group.key]);
    const mark = group.choices[0].value === options[group.key] ? " (recommended)" : "";
    return `${group.label}: ${choice?.label ?? ""}${mark}`;
  }).join("\n");
}

export function ReviewPanel({ options }: { options: PageOptions }) {
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(summary(options));
      setCopied("Copied. Paste it into the conversation.");
    } catch {
      setCopied("Copy was blocked. Select the picks above and copy them by hand.");
    }
  }

  if (!open) {
    return (
      <button type="button" className={s.toggle} onClick={() => setOpen(true)}>
        <i className="ph ph-sliders-horizontal" aria-hidden="true" /> Review options
      </button>
    );
  }

  return (
    <aside className={s.panel} aria-label="Review options">
      <div className={s.head}>
        <p className={s.title}>Review the new page</p>
        <button type="button" className={s.close} onClick={() => setOpen(false)} aria-label="Hide the review panel">
          <i className="ph ph-x" aria-hidden="true" />
        </button>
      </div>
      <p className={s.intro}>
        Pick one choice per row. The first choice in each row is the recommendation. The changes
        listed at the bottom are in every version.
      </p>

      {GROUPS.map((group) => {
        const picked = group.choices.find((c) => c.value === options[group.key]) ?? group.choices[0];
        return (
          <section key={group.key} className={s.group}>
            <div className={s.groupHead}>
              <p className={s.groupLabel}>{group.label}</p>
              <a href={group.anchor} className={s.jump}>
                Show me
              </a>
            </div>
            <div className={s.choices}>
              {group.choices.map((choice, index) => {
                const current = choice.value === options[group.key];
                return (
                  <Link
                    key={choice.value}
                    href={hrefWith(options, group.key, choice.value)}
                    scroll={false}
                    replace
                    className={`${s.choice} ${current ? s.current : ""}`}
                    aria-current={current ? "true" : undefined}
                  >
                    {choice.label}
                    {index === 0 ? <span className={s.rec}>Recommended</span> : null}
                  </Link>
                );
              })}
            </div>
            <p className={s.note}>{picked.note}</p>
          </section>
        );
      })}

      <div className={s.actions}>
        <button type="button" className="btn btn-primary btn-sm" onClick={copy}>
          <i className="ph ph-copy" aria-hidden="true" /> Copy my picks
        </button>
        <Link href="?" scroll={false} replace className={s.reset}>
          Back to recommended
        </Link>
      </div>
      <p className={s.copied} role="status">
        {copied}
      </p>

      <details className={s.always}>
        <summary>In every version ({ALWAYS.length})</summary>
        <ul>
          {ALWAYS.map(([href, text]) => (
            <li key={text}>{href ? <a href={href}>{text}</a> : text}</li>
          ))}
        </ul>
      </details>
    </aside>
  );
}
