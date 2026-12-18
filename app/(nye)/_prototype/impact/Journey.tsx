"use client";

// PROTOTYPE, round 10 (2026-12-17). Who it's for, told as each person's journey. The owner kept
// round 8's pills (Recovery, Homeless, Veterans, Fixed income) and the "A room + A job" lockup,
// and asked for the card to describe the workforce housing model, human first: picking a pill
// tells that person's journey, one step per line (journeySteps.ts holds the words). `?journey=1..5`:
//   1 Path           a vertical timeline of the eight steps, icons on a line
//   2 Stepper        one step at a time, Back and Next, a dot per step
//   3 Rail           eight step icons in a row; tap one to read it; swipes on a phone
//   4 Three phases   the steps grouped as Land, Work, Career
//   5 Model + story  two tabs: the model as icon rows, then the picked person's journey
// Every design keeps the pills as real radios, the lockup and the plan (a remodel first, then
// 36 beds). No lit signs here: the checklist's gold Build row is the section's one.

import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from "react";
import { useVariants } from "../VariantContext";
import { lineFor, MODEL, MODEL_LINE, PHASES, STEPS, type WhoId } from "./journeySteps";
import { PLAN, type Who, WHO } from "./story";
import j from "./Journey.module.css";

export function WhoItsFor() {
  const { journey } = useVariants();
  const [picked, setPicked] = useState<WhoId>(WHO[0].id);
  const [tab, setTab] = useState<"model" | "journey">("model");
  const who = WHO.find((w) => w.id === picked) ?? WHO[0];

  function pick(id: WhoId) {
    setPicked(id);
    // In "Model + story", picking a person opens their journey.
    setTab("journey");
  }

  // Round 10 pick (Model + story): one card, the same shell as "Where we are", pills inside.
  if (journey === 5) {
    return (
      <div className={`${j.card} tone-green`}>
        {/* Final review: no pill lights while "The model" shows; picking one opens their journey */}
        <Pills picked={tab === "journey" ? picked : null} onPick={pick} />
        <ModelStory who={who} tab={tab} onTab={setTab} />
      </div>
    );
  }

  return (
    <div className={`${j.col} tone-green`}>
      <Pills picked={picked} onPick={pick} />
      {journey === 2 ? (
        <Panel who={who}>
          <Stepper who={who.id} />
        </Panel>
      ) : journey === 3 ? (
        <Panel who={who}>
          <Rail who={who.id} />
        </Panel>
      ) : journey === 4 ? (
        <Panel who={who}>
          <Phases who={who.id} />
        </Panel>
      ) : (
        <Panel who={who}>
          <Path who={who.id} />
        </Panel>
      )}
    </div>
  );
}

/* ---------- Shared parts ---------- */

/** The four people, as a radio group. */
function Pills({ picked, onPick }: { picked: WhoId | null; onPick: (id: WhoId) => void }) {
  return (
    <fieldset className={j.pills}>
      <legend className={`overline ${j.legend}`}>Who it&apos;s for</legend>
      {WHO.map((w) => (
        <label key={w.id} className={`${j.pill} ${w.id === picked ? j.pillOn : ""}`}>
          <input
            type="radio"
            name="impact-who"
            value={w.id}
            checked={w.id === picked}
            onChange={() => onPick(w.id)}
            // A click on the pill already picked still opens its journey in "Model + story"
            onClick={() => onPick(w.id)}
            className={j.srOnly}
          />
          <i className={`ph ph-${w.icon}`} aria-hidden="true" />
          {w.label}
        </label>
      ))}
    </fieldset>
  );
}

/** "A room + A job": the lockup the owner kept. */
function RoomJob() {
  return (
    <p className={j.roomJob}>
      <span className={j.roomJobPart}>
        <i className="ph ph-bed" aria-hidden="true" /> A room
      </span>
      <span className={j.roomJobPlus} aria-hidden="true">
        +
      </span>
      <span className={j.roomJobPart}>
        <i className="ph ph-briefcase" aria-hidden="true" /> A job
      </span>
    </p>
  );
}

/** The picked person, the lockup, the design's body, then the plan. */
function Panel({ who, children }: { who: Who; children: ReactNode }) {
  return (
    <div className={j.panel}>
      <p className={`overline ${j.whoFor}`} aria-live="polite">
        <i className={`ph ph-${who.icon}`} aria-hidden="true" /> {who.line}
      </p>
      <RoomJob />
      <p className={j.modelLine}>{MODEL_LINE}</p>
      {children}
      <Plan />
    </div>
  );
}

/** A remodel first, then 36 beds. */
function Plan() {
  return (
    <ol className={j.plan}>
      {PLAN.map((step) => (
        <li key={step.text}>
          <i className={`ph ph-${step.icon}`} aria-hidden="true" />
          <span>{step.text}</span>
        </li>
      ))}
    </ol>
  );
}

/* ---------- 1. Path: the eight steps on a vertical line ---------- */

function Path({ who, compact = false }: { who: WhoId; compact?: boolean }) {
  return (
    <ol className={`${j.path} ${compact ? j.pathCompact : ""}`} aria-label="Their journey">
      {STEPS.map((step, i) => (
        <li key={step.id} className={j.pathStep}>
          <span className={j.pathNode} aria-hidden="true">
            <i className={`ph ph-${step.icon}`} />
          </span>
          <span className={j.pathText}>
            <strong>
              <span className={j.srOnly}>Step {i + 1}: </span>
              {step.title}
            </strong>
            {lineFor(step, who) ? <span>{lineFor(step, who)}</span> : null}
          </span>
        </li>
      ))}
    </ol>
  );
}

/* ---------- 2. Stepper: one step at a time ---------- */

function Stepper({ who }: { who: WhoId }) {
  const [at, setAt] = useState(0);
  const step = STEPS[at];
  const last = STEPS.length - 1;
  return (
    <div className={j.stepper}>
      <div className={j.stepCard} aria-live="polite">
        <span className={j.stepIcon} aria-hidden="true">
          <i className={`ph ph-${step.icon}`} />
        </span>
        <span className={j.stepText}>
          <span className={j.stepCount}>
            Step {at + 1} of {STEPS.length}
          </span>
          <strong>{step.title}</strong>
          <span>{lineFor(step, who)}</span>
        </span>
      </div>
      <div className={j.stepNav}>
        <button type="button" className={j.stepBtn} onClick={() => setAt(at - 1)} disabled={at === 0}>
          <i className="ph ph-arrow-left" aria-hidden="true" /> Back
        </button>
        <span className={j.dots}>
          {STEPS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={`${j.dot} ${i === at ? j.dotOn : ""} ${i < at ? j.dotDone : ""}`}
              onClick={() => setAt(i)}
              aria-label={`Step ${i + 1}: ${s.title}`}
              aria-current={i === at ? "step" : undefined}
            />
          ))}
        </span>
        <button type="button" className={j.stepBtn} onClick={() => setAt(at + 1)} disabled={at === last}>
          Next <i className="ph ph-arrow-right" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/* ---------- 3. Rail: eight icons in a row, tap one to read it ---------- */

function Rail({ who }: { who: WhoId }) {
  const [at, setAt] = useState(0);
  const step = STEPS[at];
  return (
    <div className={j.rail}>
      <ol className={j.railRow} aria-label="Their journey, step by step">
        {STEPS.map((s, i) => (
          <li key={s.id} className={`${j.railStop} ${i <= at ? j.railDone : ""}`}>
            <button
              type="button"
              className={`${j.railBtn} ${i === at ? j.railOn : ""}`}
              onClick={() => setAt(i)}
              aria-pressed={i === at}
            >
              <span className={j.railIcon} aria-hidden="true">
                <i className={`ph ph-${s.icon}`} />
              </span>
              <span className={j.railLabel}>{s.short}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className={j.railNote} aria-live="polite">
        <span className={j.stepCount}>
          Step {at + 1} of {STEPS.length}: {step.title}
        </span>
        {lineFor(step, who)}
      </p>
    </div>
  );
}

/* ---------- 4. Three phases: Land, Work, Career ---------- */

function Phases({ who }: { who: WhoId }) {
  return (
    <div className={j.phases}>
      {PHASES.map((phase) => (
        <section key={phase.id} className={j.phase} aria-label={phase.label}>
          <p className={j.phaseHead}>
            <i className={`ph ph-${phase.icon}`} aria-hidden="true" />
            <strong>{phase.label}</strong>
            <span>{phase.text}</span>
          </p>
          <ul className={j.phaseSteps}>
            {STEPS.filter((s) => s.phase === phase.id).map((s) => (
              <li key={s.id}>
                <i className={`ph ph-${s.icon}`} aria-hidden="true" />
                <span>
                  <strong>{s.title}.</strong> {lineFor(s, who)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

/* ---------- 5. Model + story: two tabs ---------- */

function ModelStory({
  who,
  tab,
  onTab,
}: {
  who: Who;
  tab: "model" | "journey";
  onTab: (tab: "model" | "journey") => void;
}) {
  const id = useId();
  const tabs = [
    { key: "model", label: "The model", icon: "house-simple" },
    { key: "journey", label: "Their journey", icon: "path" },
  ] as const;
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next = tab === "model" ? 1 : 0;
    onTab(tabs[next].key);
    refs.current[next]?.focus();
  }

  return (
    <>
      <RoomJob />
      <div className={j.tabs} role="tablist" aria-label="The model and their journey" onKeyDown={onKey}>
        {tabs.map((t, i) => (
          <button
            key={t.key}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-${t.key}-tab`}
            aria-selected={tab === t.key}
            aria-controls={`${id}-${t.key}`}
            tabIndex={tab === t.key ? 0 : -1}
            className={`${j.tab} ${tab === t.key ? j.tabOn : ""}`}
            onClick={() => onTab(t.key)}
          >
            <i className={`ph ph-${t.icon}`} aria-hidden="true" /> {t.label}
          </button>
        ))}
      </div>
      {tab === "model" ? (
        <div role="tabpanel" id={`${id}-model`} aria-labelledby={`${id}-model-tab`}>
          <ul className={j.model}>
            {MODEL.map((row) => (
              <li key={row.text}>
                <i className={`ph ph-${row.icon}`} aria-hidden="true" />
                <span>{row.text}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div role="tabpanel" id={`${id}-journey`} aria-labelledby={`${id}-journey-tab`}>
          <p className={`overline ${j.whoFor}`} aria-live="polite">
            <i className={`ph ph-${who.icon}`} aria-hidden="true" /> {who.line}
          </p>
          <Path who={who.id} compact />
        </div>
      )}
    </>
  );
}
