import type { ShowProps } from "./Compact";
import { Badges, Facts, photoFor, StopPhoto, StopLine } from "./parts";
import { STOPS } from "./stops";
import a from "./Accordion.module.css";

// PROTOTYPE, round 6 show option 2: "Tap to open". The night reads at a glance as seven rows:
// time, icon, title and which tickets include it. A tap (or Enter) opens a row's line, chips and
// photo. Midnight starts open so its announcements show without a tap. Native <details>, so it
// works on a phone and with the keyboard without any script.

export function Accordion({ heroShowsDanceFloor, extras, auction }: ShowProps) {
  return (
    <ol className={a.list}>
      {STOPS.map((stop) => {
        const photo = photoFor(stop, heroShowsDanceFloor);
        return [
          <li key={stop.id} className={`${a.item} ${stop.peak ? `${a.peak} tone-gold` : ""}`}>
            <details className={a.details} open={stop.peak}>
              <summary className={a.summary}>
                <span className={a.time}>{stop.time}</span>
                <span className={a.icon} aria-hidden="true">
                  <i className={`ph ph-${stop.icon}`} />
                </span>
                <span className={`h3 ${a.title}`}>{stop.title}</span>
                <Badges tags={stop.tags} className={a.badges} />
                <i className={`ph ph-caret-down ${a.caret}`} aria-hidden="true" />
              </summary>
              <div className={a.panel}>
                <div className={a.panelText}>
                  <StopLine stop={stop} className={a.line} />
                  <Facts facts={stop.facts} />
                </div>
                {photo ? <StopPhoto which={photo} sizes="(max-width: 640px) 100vw, 240px" className={a.photo} /> : null}
              </div>
            </details>
            {stop.auction ? auction : null}
          </li>,
          stop.id === "midnight" ? extras : null,
        ];
      })}
    </ol>
  );
}
