import type { ReactNode } from "react";
import { Badges, Facts, photoFor, StopPhoto, StopLine } from "./parts";
import { STOPS } from "./stops";
import { VenuePin } from "../venue/VenueHint";
import c from "./Compact.module.css";

// PROTOTYPE, round 6 show option 1: "Compact timeline". The time leads each row in a fixed
// column, the icon sits on the spine, one short line and chips follow, and a small square photo
// closes the row. Hover or focus lifts the row and zooms its photo. Midnight is lit gold.

export function Compact({ heroShowsDanceFloor, extras, auction }: ShowProps) {
  return (
    <ol className={c.list}>
      {STOPS.map((stop) => {
        const photo = photoFor(stop, heroShowsDanceFloor);
        return [
          <li key={stop.id} className={`${c.row} ${stop.peak ? `${c.peak} tone-gold` : ""}`}>
            <span className={c.time}>{stop.time}</span>
            <span className={`${c.node} ${stop.venue ? `${c.venueNode} tone-blue` : ""}`} aria-hidden="true">
              <i className={`ph ph-${stop.icon}`} />
            </span>
            <div className={c.body}>
              <h3 className={`h3 ${c.title}`}>{stop.title}</h3>
              <StopLine stop={stop} className={c.line} />
              {stop.venue ? <VenuePin /> : null}
              <Facts facts={stop.facts} />
              <Badges tags={stop.tags} />
              {stop.auction ? auction : null}
            </div>
            {photo ? <StopPhoto which={photo} sizes="120px" className={c.thumb} /> : <span className={c.noThumb} />}
          </li>,
          stop.id === "midnight" ? extras : null,
        ];
      })}
    </ol>
  );
}

export type ShowProps = { heroShowsDanceFloor: boolean; extras: ReactNode; auction: ReactNode };
