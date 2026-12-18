import Image from "next/image";
import { VENUE } from "../../event";
import { LazyMap } from "../../_components/LazyMap";
import { FACTS, type LocationPhoto } from "./data";
import l from "./location.module.css";

// PROTOTYPE, round 8. Pieces the five Location layouts share.

/** The hotel's full name and address. */
export function Address({ className = "" }: { className?: string }) {
  return (
    <address className={`${l.address} ${className}`}>
      <strong className={l.name}>{VENUE.name}</strong>
      <span className={l.street}>
        {VENUE.street}, {VENUE.city}
      </span>
    </address>
  );
}

/** "Get directions" (a secondary button: this section has no primary) and the hotel's own page. */
export function Links({ className = "" }: { className?: string }) {
  return (
    <span className={`${l.links} ${className}`}>
      <a href={VENUE.directionsUrl} target="_blank" rel="noopener" className="btn btn-secondary btn-sm">
        <i className="ph ph-navigation-arrow" aria-hidden="true" /> Get directions
      </a>
      <a href={VENUE.hotelUrl} target="_blank" rel="noopener" className={l.hotelLink}>
        hilton.com <i className="ph ph-arrow-up-right" aria-hidden="true" />
      </a>
    </span>
  );
}

/** The four facts as icon rows. */
export function Facts({ className = "", labels = false }: { className?: string; labels?: boolean }) {
  return (
    <ul className={`${l.facts} tone-blue ${className}`}>
      {FACTS.map((fact) => (
        <li key={fact.icon} title={fact.long}>
          <i className={`ph ph-${fact.icon}`} aria-hidden="true" />
          <span>
            {labels ? <strong className={l.factLabel}>{fact.label}</strong> : null}
            {fact.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** A photo filling its box, its caption on a scrim that lifts on hover or focus. */
export function PhotoTile({
  photo,
  sizes,
  className = "",
  captionAlways = false,
}: {
  photo: LocationPhoto;
  sizes: string;
  className?: string;
  captionAlways?: boolean;
}) {
  return (
    <figure className={`${l.tile} ${captionAlways ? l.captionAlways : ""} ${className}`} tabIndex={0}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} placeholder="blur" className={l.tileImg} />
      <figcaption className={l.tileCaption}>{photo.caption}</figcaption>
    </figure>
  );
}

/** The embedded map, loaded only near the screen, dimmed to sit on the night ground. */
export function MapBox({ className = "" }: { className?: string }) {
  return <LazyMap className={`${l.map} ${className}`} src={VENUE.mapEmbedUrl} title={`Map showing ${VENUE.name}`} />;
}

/** The map behind a "Show the map" disclosure, for layouts where it isn't the lead. */
export function MapDisclosure({ className = "" }: { className?: string }) {
  return (
    <details className={`${l.mapFold} ${className}`}>
      <summary>
        <i className="ph ph-map-trifold" aria-hidden="true" /> Show the map
        <i className={`ph ph-caret-down ${l.foldCaret}`} aria-hidden="true" />
      </summary>
      <MapBox className={l.mapFoldBox} />
    </details>
  );
}
