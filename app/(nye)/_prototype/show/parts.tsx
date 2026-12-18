import { VenuePhoto } from "../../_components/Venue";
import { type PhotoKey, type StopData, type StopFact, TAG_TONE, type Tag } from "./stops";
import p from "./parts.module.css";

// PROTOTYPE, round 6. Pieces the four schedule designs share.

/** Which tickets include a stop, as small badges. */
export function Badges({ tags, className = "" }: { tags: Tag[]; className?: string }) {
  if (!tags.length) return null;
  return (
    <span className={`${p.badges} ${className}`}>
      {tags.map((tag) => (
        <span key={tag} className={`badge ${TAG_TONE[tag]}`}>
          {tag}
        </span>
      ))}
    </span>
  );
}

/** Short facts as icon chips. */
export function Facts({ facts, className = "" }: { facts?: StopFact[]; className?: string }) {
  if (!facts?.length) return null;
  return (
    <ul className={`${p.facts} ${className}`}>
      {facts.map((fact) => (
        <li key={fact.text}>
          <i className={`ph ph-${fact.icon}`} aria-hidden="true" />
          {fact.text}
        </li>
      ))}
    </ul>
  );
}

/** A stop's picture with no caption, cropped by the design's own frame class. */
export function StopPhoto({ which, sizes, className = "" }: { which: PhotoKey; sizes: string; className?: string }) {
  return (
    <div className={`${p.photo} ${className}`}>
      <VenuePhoto which={which} caption={false} sizes={sizes} />
    </div>
  );
}

/** The stops a design shows; the dance floor photo is dropped while the hero shows it. */
export function photoFor(stop: StopData, heroShowsDanceFloor: boolean): PhotoKey | undefined {
  if (stop.photo === "danceFloor" && heroShowsDanceFloor) return undefined;
  return stop.photo;
}

/** A stop's caption. When the stop names a partner, the name in the line links to its site. */
export function StopLine({ stop, className = "" }: { stop: StopData; className?: string }) {
  if (!stop.line) return null;
  const at = stop.partner ? stop.line.indexOf(stop.partner.name) : -1;
  if (!stop.partner || at < 0) return <p className={className}>{stop.line}</p>;
  const { name, href } = stop.partner;
  return (
    <p className={className}>
      {stop.line.slice(0, at)}
      <a href={href} target="_blank" rel="noopener" className={p.partner}>
        {name}&nbsp;<i className="ph ph-arrow-up-right" aria-hidden="true" />
      </a>
      {stop.line.slice(at + name.length)}
    </p>
  );
}
