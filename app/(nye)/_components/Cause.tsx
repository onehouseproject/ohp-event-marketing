import { ImpactStory } from "../_prototype/impact/Impact";
import s from "./Cause.module.css";

/**
 * Where the money goes: the impact of the night.
 *
 * PROTOTYPE, round 9 (2026-12-17): the owner picked round 8's "Who it's for" design. The section
 * now says what the impact is and how: a title and caption (`impactHead`), where the plan stands
 * (`progress`, the have / need story), who it's for with "A room + a job", and a button back to
 * the tickets. `id="impact"` is the target for the impact cues elsewhere on the page. Earlier
 * rounds are saved in tmp/nye-prototype-round-N/.
 */
export function Cause() {
  return (
    <section className={`${s.cause} tone-green`} id="impact">
      <div className={s.causeInner}>
        <ImpactStory />
      </div>
    </section>
  );
}
