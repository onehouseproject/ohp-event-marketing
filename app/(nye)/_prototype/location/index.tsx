import type { ReactNode } from "react";
import type { Option } from "../variants";
import { FACTS, type LocationPhoto } from "./data";
import { Address, Facts, Links, MapBox, MapDisclosure, PhotoTile } from "./parts";
import { PhotoSwap } from "./PhotoSwap";
import { LocationTabs } from "./Tabs";
import l from "./location.module.css";

// PROTOTYPE, round 8 (2026-12-17). Five compact layouts for the Location section
// (`?location=1..5`). The owner found the old section good but too tall; like the schedule,
// every layout keeps all its facts (data.ts) in far less height, with icons, hover captions and
// a disclosure or tabs in place of stacked blocks. None has a primary button.
//   1 Split card    one card: a photo mosaic left; address, facts, links and a map fold right
//   2 Photo strip   a short strip of the three photos and the map, then one row of the rest
//   3 Map first     the map is the picture; the address card and photo thumbs sit on it
//   4 Tabs          address and links beside one fixed-height panel: Photos | Map | Getting here
//   5 Fact grid     one photo that swaps between the three, beside a 2x2 grid of fact tiles

type Props = { photos: LocationPhoto[] };

/* 1. Split card */
function SplitCard({ photos }: Props) {
  const [lead, ...rest] = photos;
  return (
    <div className={l.split}>
      <div className={l.splitMosaic}>
        <PhotoTile photo={lead} sizes="(max-width: 900px) 100vw, 360px" className={l.splitLead} />
        {rest.map((p) => (
          <PhotoTile key={p.caption} photo={p} sizes="(max-width: 900px) 50vw, 180px" />
        ))}
      </div>
      <div className={l.splitText}>
        <Address />
        <Facts />
        <Links />
        <MapDisclosure />
      </div>
    </div>
  );
}

/* 2. Photo strip */
function PhotoStrip({ photos }: Props) {
  return (
    <div className={l.strip}>
      <div className={l.stripRow}>
        {photos.map((p) => (
          <PhotoTile key={p.caption} photo={p} sizes="(max-width: 700px) 70vw, 300px" className={l.stripTile} />
        ))}
        {/* Final review (2026-12-18): no map tile (it never loaded); Get directions covers it */}
      </div>
      <div className={l.stripInfo}>
        <Address />
        <Facts className={l.stripFacts} />
        <Links />
      </div>
    </div>
  );
}

/* 3. Map first */
function MapFirst({ photos }: Props) {
  return (
    <div className={l.mapFirst}>
      <MapBox className={l.mapFirstMap} />
      <div className={l.mapFirstCard}>
        <Address />
        <Facts />
        <Links />
      </div>
      <div className={l.mapFirstThumbs}>
        {photos.map((p) => (
          <PhotoTile key={p.caption} photo={p} sizes="120px" className={l.mapThumb} />
        ))}
      </div>
    </div>
  );
}

/* 4. Tabs */
function Tabbed({ photos }: Props) {
  return (
    <div className={l.tabbed}>
      <div className={l.tabbedSide}>
        <Address />
        <Links />
      </div>
      <LocationTabs
        tabs={[
          {
            key: "photos",
            icon: "images",
            label: "Photos",
            body: (
              <div className={l.tabPhotos}>
                {photos.map((p, i) => (
                  <PhotoTile
                    key={p.caption}
                    photo={p}
                    captionAlways
                    sizes="(max-width: 900px) 50vw, 300px"
                    className={i === 0 ? l.tabPhotoLead : ""}
                  />
                ))}
              </div>
            ),
          },
          { key: "map", icon: "map-trifold", label: "Map", body: <MapBox className={l.tabMap} /> },
          { key: "here", icon: "signpost", label: "Getting here", body: <Facts labels className={l.tabFacts} /> },
        ]}
      />
    </div>
  );
}

/* 5. Fact grid */
function FactGrid({ photos }: Props) {
  return (
    <div className={l.grid}>
      <PhotoSwap photos={photos} />
      <div className={l.gridSide}>
        <ul className={`${l.gridFacts} tone-blue`}>
          {FACTS.map((f) => (
            <li key={f.icon} className={l.gridFact} title={f.long}>
              <i className={`ph ph-${f.icon}`} aria-hidden="true" />
              <strong>{f.label}</strong>
              <span>{f.text}</span>
            </li>
          ))}
        </ul>
        <div className={l.gridAddress}>
          <Address />
          <Links />
        </div>
        <MapDisclosure />
      </div>
    </div>
  );
}

const LAYOUTS: Record<Option, (props: Props) => ReactNode> = {
  1: SplitCard,
  2: PhotoStrip,
  3: MapFirst,
  4: Tabbed,
  5: FactGrid,
};

export function Location({ option, photos }: { option: Option } & Props) {
  const Layout = LAYOUTS[option] ?? SplitCard;
  return <Layout photos={photos} />;
}
