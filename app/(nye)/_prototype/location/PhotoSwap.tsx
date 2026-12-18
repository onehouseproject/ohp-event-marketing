"use client";

import Image from "next/image";
import { useState } from "react";
import type { LocationPhoto } from "./data";
import l from "./location.module.css";

// PROTOTYPE, round 8 location option 5: one photo frame; three small thumbs under it swap the
// picture on hover, focus or tap, so the one photo carries all three places.

export function PhotoSwap({ photos }: { photos: LocationPhoto[] }) {
  const [shown, setShown] = useState(0);
  const photo = photos[shown];
  return (
    <figure className={l.swap}>
      <div className={l.swapFrame}>
        {photos.map((p, i) => (
          <Image
            key={p.caption}
            src={p.src}
            alt={i === shown ? p.alt : ""}
            aria-hidden={i !== shown}
            fill
            sizes="(max-width: 900px) 100vw, 520px"
            placeholder="blur"
            className={`${l.tileImg} ${l.swapImg} ${i === shown ? l.swapImgOn : ""}`}
          />
        ))}
        <figcaption className={l.swapCaption} aria-live="polite">
          {photo.caption}
        </figcaption>
      </div>
      <div className={l.swapThumbs} role="group" aria-label="Pictures of the hotel">
        {photos.map((p, i) => (
          <button
            key={p.caption}
            type="button"
            className={`${l.swapThumb} ${i === shown ? l.swapThumbOn : ""}`}
            aria-pressed={i === shown}
            aria-label={p.caption}
            onMouseEnter={() => setShown(i)}
            onFocus={() => setShown(i)}
            onClick={() => setShown(i)}
          >
            <Image src={p.src} alt="" fill sizes="72px" className={l.tileImg} />
          </button>
        ))}
      </div>
    </figure>
  );
}
