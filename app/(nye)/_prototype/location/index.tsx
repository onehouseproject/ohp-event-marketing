import { type LocationPhoto } from "./data";
import { Address, Facts, Links, PhotoTile } from "./parts";
import l from "./location.module.css";

// The Location section's body (round 8 pick, "Photo strip"): the three photos in one short row,
// then the address, the facts in one row and the links. No primary button here.

type Props = { photos: LocationPhoto[] };

export function Location({ photos }: Props) {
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
