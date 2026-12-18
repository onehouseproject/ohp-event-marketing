// The impact section's call to action (round 10 pick, "Support the mission"): anyone this section
// convinces is convinced by the mission, so the button gives them a way to support it, not only
// a way back to the tickets (owner). One band across the section; the button is gold, the design
// system's money color, so it answers the gold "Your ticket goes here" build row above. It sits in
// a `data-book` span, so the sticky pill's button steps aside while it shows. The button opens the
// Givebutter campaign (placement "impact"), which takes plain donations ("I'd just like to
// donate"). No amounts, goals or programs are named (none are known).

import { TicketLink } from "../../_components/givebutter";
import { MISSION_URL } from "./story";
import s from "./Support.module.css";

export function Actions() {
  return (
    <div className={`${s.mission} tone-gold`}>
      <p className={s.missionLine}>
        <i className="ph ph-hand-heart" aria-hidden="true" /> Want to do more? Give to the build.
      </p>
      <div className={s.row}>
        <span data-book="" className={s.book}>
          <TicketLink placement="impact" className="btn btn-gold btn-lg">
            <i className="ph ph-hand-heart" aria-hidden="true" /> Support the mission
          </TicketLink>
        </span>
        <a href={MISSION_URL} target="_blank" rel="noopener" className={s.quiet}>
          Learn more <i className="ph ph-arrow-up-right" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
