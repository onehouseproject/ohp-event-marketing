import type { ShowProps } from "./Compact";
import { Badges, Facts, photoFor, StopPhoto, StopLine } from "./parts";
import { STOPS } from "./stops";
import { StripNav } from "./StripNav";
import t from "./Strip.module.css";

// PROTOTYPE, round 6 show option 3: "Swipe the night". The stops as a strip of cards that
// scroll sideways along a lit time rail, one card per stop: the time big, a photo or an icon,
// the title, one line and chips. The page stays short; the night is one swipe long.

export function Strip({ heroShowsDanceFloor, extras, auction }: ShowProps) {
  return (
    <StripNav>
      <ol className={t.list}>
        {STOPS.map((stop) => {
          const photo = photoFor(stop, heroShowsDanceFloor);
          return [
            <li key={stop.id} className={`${t.card} ${stop.peak ? `${t.peak} tone-gold` : ""}`}>
              <span className={t.time}>{stop.time}</span>
              {photo ? (
                <StopPhoto which={photo} sizes="260px" className={t.photo} />
              ) : (
                <span className={t.iconPanel} aria-hidden="true">
                  <i className={`ph ph-${stop.icon}`} />
                </span>
              )}
              <h3 className={`h3 ${t.title}`}>{stop.title}</h3>
              <StopLine stop={stop} className={t.line} />
              <Facts facts={stop.facts} />
              <Badges tags={stop.tags} className={t.badges} />
              {stop.auction ? auction : null}
            </li>,
            stop.id === "midnight" ? extras : null,
          ];
        })}
      </ol>
    </StripNav>
  );
}
