import type { ShowProps } from "./Compact";
import { Badges, Facts, photoFor, StopPhoto, StopLine } from "./parts";
import { STOPS } from "./stops";
import g from "./Photos.module.css";

// PROTOTYPE, round 6 show option 4: "Photo cards". The night as pictures in a two-column grid:
// each card is its photo with the time set on it, then the title and one line. Stops without a
// photo become slim icon cards. Midnight spans the full width. Hover or focus lifts a card and
// zooms its photo; nothing is hidden behind the hover.

export function Photos({ heroShowsDanceFloor, extras, auction }: ShowProps) {
  return (
    <ol className={g.grid}>
      {STOPS.map((stop) => {
        const photo = photoFor(stop, heroShowsDanceFloor);
        const cls = [g.card, photo ? "" : g.slim, stop.peak ? `${g.peak} tone-gold` : ""].join(" ");
        return [
          <li key={stop.id} className={cls}>
            {photo ? (
              <div className={g.media}>
                <StopPhoto
                  which={photo}
                  sizes={stop.peak ? "(max-width: 640px) 100vw, 760px" : "(max-width: 640px) 100vw, 380px"}
                  className={g.photo}
                />
                <span className={g.timeOn}>{stop.time}</span>
              </div>
            ) : (
              <span className={g.iconBox} aria-hidden="true">
                <i className={`ph ph-${stop.icon}`} />
              </span>
            )}
            <div className={g.text}>
              {photo ? null : <span className={g.time}>{stop.time}</span>}
              <h3 className={`h3 ${g.title}`}>{stop.title}</h3>
              <StopLine stop={stop} className={g.line} />
              <Facts facts={stop.facts} />
              <Badges tags={stop.tags} />
            </div>
            {stop.auction ? <div className={g.wide}>{auction}</div> : null}
          </li>,
          stop.id === "midnight" ? extras : null,
        ];
      })}
    </ol>
  );
}
