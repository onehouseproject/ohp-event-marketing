"use client";

// "Why it matters" (`id="impact"` is on the wrapping section). Reading order: the title and
// caption, where the plan stands (the have / need checklist), who it's for with a room and a
// job, then a band to support the mission. The facts (owner): the land, the contractors and the
// operators are in hand; the gala raises money for one thing, finishing the remodel and building
// the new rooms; staff pay is committed by partners and board members, so it is never shown as
// the ticket's job. No amounts, goals or percent raised (none are known).

import { Checklist } from "./Checklist";
import { WhoItsFor } from "./Journey";
import { Actions } from "./Support";
import u from "../../_components/shared.module.css";
import s from "./impact.module.css";

export function ImpactStory() {
  return (
    <div className={s.section}>
      <div className={s.head}>
        <h2 className={`display-m ${u.h2}`}>Why it matters</h2>
        <p className={`lead ${u.lead}`}>Help us open a workforce housing facility in Huntsville.</p>
      </div>
      <div className={s.split}>
        <Checklist />
        <WhoItsFor />
        <div className={s.band}>
          <Actions />
        </div>
      </div>
    </div>
  );
}
