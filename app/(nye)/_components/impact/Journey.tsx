"use client";

// "Who it's for" (round 10 pick, "Model + story"): the four pills (Recovery, Homeless, Veterans,
// Fixed income) as real radios, the "A room + A job" lockup, then two tabs: the workforce housing
// model as icon rows, and the picked person's journey, one step per line (journeySteps.ts holds
// the words). No pill lights while "The model" shows; picking one opens their journey (final
// review). No lit signs here: the checklist's gold Build row is the section's one.

import { type KeyboardEvent, useId, useRef, useState } from "react";
import { lineFor, MODEL, STEPS, type WhoId } from "./journeySteps";
import { type Who, WHO } from "./story";
import j from "./Journey.module.css";

export function WhoItsFor() {
  const [picked, setPicked] = useState<WhoId>(WHO[0].id);
  const [tab, setTab] = useState<"model" | "journey">("model");
  const who = WHO.find((w) => w.id === picked) ?? WHO[0];

  function pick(id: WhoId) {
    setPicked(id);
    setTab("journey");
  }

  return (
    <div className={`${j.card} tone-green`}>
      <Pills picked={tab === "journey" ? picked : null} onPick={pick} />
      <ModelStory who={who} tab={tab} onTab={setTab} />
    </div>
  );
}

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
            // A click on the pill already picked still opens its journey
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

/* The journey: the eight steps on a vertical line */

function Path({ who }: { who: WhoId }) {
  return (
    <ol className={`${j.path} ${j.pathCompact}`} aria-label="Their journey">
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

/* The two tabs: the model, then the picked person's journey */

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
          <Path who={who.id} />
        </div>
      )}
    </>
  );
}
