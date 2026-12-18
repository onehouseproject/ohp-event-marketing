"use client";

// PROTOTYPE, round 10 (2026-12-17): locked head 4 ("Why it matters"), the checklist (progress 1)
// and the signpost cues (cues 5); the parts live in Checklist.tsx, Journey.tsx and Support.tsx.
// Round 9 (2026-12-17). The impact section. The owner picked round 8's "Who it's for"
// (impact 5) and loved its pills and the "A room + a job" line; the other four designs are saved
// in tmp/nye-prototype-round-8/. Reading order: the title and caption, where the plan stands (the
// have / need story), who it's for with a room and a job, then the way back to the tickets.
//
// `?impactHead=1..5` picks the title and caption (story.ts HEADS); the owner dropped "All
// proceeds benefit One House Project's plan" for words that say what the impact is and how.
// `?progress=1..5` picks how the have / need story is told. The facts (owner): the land, the
// contractors and the operators are in hand; the gala raises money for one thing, finishing the
// remodel and building the new rooms; staff pay is committed by partners and board members, so
// it is never shown as the ticket's job. No amounts, goals or percent raised (none are known):
//   1 Checklist       five rows; the build is the open, highlighted one
//   2 Progress track  five stages on a line, "We are here" at the build; tap a stage to read it
//   3 Have / Need     two columns: three checks, then the build lit and staff marked covered
//   4 Missing piece   a house in blocks: land, builders, operators solid, the roof outlined
//   5 Status board    a project-status sign: rows with Secured, Ready, Funding now, Committed
//
// Round 10: the section's one primary button is a way to support the mission (`?support=`,
// Support.tsx); it sits in a `data-book` span so the sticky bar's button steps aside.

import type { Option } from "../variants";
import { useVariants } from "../VariantContext";
import { Checklist } from "./Checklist";
import { WhoItsFor } from "./Journey";
import { HEADS } from "./story";
import { Actions } from "./Support";
import u from "../../_components/shared.module.css";
import s from "./impact.module.css";

export function ImpactStory() {
  const { impactHead, journey } = useVariants();
  // Round 10: the Path and Three phases journeys need the full width, so the checklist and the
  // journey stack for those two instead of sitting side by side.
  const stack = journey === 1 || journey === 4;
  return (
    <div className={s.section}>
      <Head option={impactHead} />
      <div className={`${s.split} ${stack ? s.stack : ""}`}>
        <Checklist />
        <WhoItsFor />
        <div className={s.band}>
          <Actions />
        </div>
      </div>
    </div>
  );
}

/** Eyebrow, h2, one caption. */
function Head({ option }: { option: Option }) {
  const head = HEADS[option];
  return (
    <div className={s.head}>
      <h2 className={`display-m ${u.h2}`}>{head.title}</h2>
      <p className={`lead ${u.lead}`}>{head.caption}</p>
    </div>
  );
}

