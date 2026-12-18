import Image from "next/image";
import bunkRoom from "../_assets/auction/bunk-room.webp";
import front from "../_assets/auction/front.webp";
import livingRoom from "../_assets/auction/living-room.webp";
import pool from "../_assets/auction/pool.webp";
import { AUCTION, GIVEAWAY } from "../event";
import { BEACH, KITCHEN, Photo } from "../_prototype/extras/media";
import { Showcase } from "../_prototype/extras/Showcase";
import { getVariants } from "../_prototype/server";
import s from "./Auction.module.css";
import v from "./Venue.module.css";

// The silent auction's lot as a postcard under its stop in the run of show (owner, 2026-12-14).
// The photos come from the house's sale listing and carry its watermark. Before this ships, swap
// in the original files with the photographer's or listing agent's OK; never crop the mark out.
// See tmp/uploads/images/south-padre-house/README.md in the main checkout.

const THUMBS = [
  { src: livingRoom, alt: "A living room with a wide window looking out to the ocean" },
  { src: bunkRoom, alt: "A bedroom with a bed below a loft bunk and its ladder" },
  { src: front, alt: "The front of the house: three stories of white balconies above two garages" },
];

/**
 * The postcard under the run of show's auction stop. PROTOTYPE, round 3 (2026-12-17): the
 * `extras` option decides it. Options 2 and 5 move the beach weekend into their own section
 * (`_prototype/extras/ExtrasSlot.tsx`), so nothing shows here; option 4 shows the beach weekend
 * and the kitchen design as two tabs.
 */
export function AuctionCard() {
  if (!GIVEAWAY.onPage) return <BeachPostcard />;
  const { extras } = getVariants();
  if (extras === 2 || extras === 5) return null;
  if (extras === 4) {
    return (
      <Showcase
        beachPhoto={<Photo img={BEACH} sizes="(max-width: 640px) 100vw, 460px" />}
        kitchenPhoto={<Photo img={KITCHEN} sizes="(max-width: 640px) 100vw, 460px" />}
      />
    );
  }
  return <BeachPostcard />;
}

/** The beach house: a photo and three small ones beside the title, the facts and how to bid. */
export function BeachPostcard({ withId = true }: { withId?: boolean }) {
  return (
    <div className={`${s.card} tone-orange`} id={withId ? "auction" : undefined}>
      <div className={s.photos}>
        <div className={`${v.frame} ${s.main}`}>
          <Image
            src={pool}
            alt="The house's pool, with lounge chairs and palm trees under a blue sky"
            sizes="(max-width: 640px) 100vw, 400px"
            placeholder="blur"
            className={v.img}
          />
        </div>
        <ul className={s.thumbs}>
          {THUMBS.map((photo) => (
            <li key={photo.alt} className={`${v.frame} ${s.thumb}`}>
              <Image
                src={photo.src}
                alt={photo.alt}
                sizes="(max-width: 640px) 33vw, 130px"
                placeholder="blur"
                className={v.img}
              />
            </li>
          ))}
        </ul>
      </div>
      <div className={s.details}>
        <p className={`eyebrow ${s.eyebrow}`}>Silent auction · Up for bid</p>
        <p className={s.title}>{AUCTION.title}.</p>
        <ul className={s.facts}>
          {AUCTION.facts.map(([icon, text]) => (
            <li key={text}>
              <i className={`ph ph-${icon}`} aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
        <p className={s.how}>{AUCTION.howToBid}</p>
      </div>
    </div>
  );
}
