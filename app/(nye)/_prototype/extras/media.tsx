import Image, { type StaticImageData } from "next/image";
import front from "../../_assets/auction/front.webp";
import pool from "../../_assets/auction/pool.webp";
import kitchen from "../../_assets/compass-work/kitchen-green.jpg";
import s from "./extras.module.css";

// PROTOTYPE. The pictures the kitchen-and-beach options use, and a frame that keeps a picture's
// own shape. The beach photos come from the house's sale listing and carry its watermark (see
// Auction.tsx): never crop the mark out.

export const KITCHEN = {
  src: kitchen,
  alt: "Rendered kitchen with green cabinets, a walnut island, white stools and a banquette",
};

export const BEACH = {
  src: pool,
  alt: "The beach house's pool, with lounge chairs and palm trees under a blue sky",
};

export const BEACH_FRONT = {
  src: front,
  alt: "The front of the beach house: three stories of white balconies above two garages",
};

export function Photo({
  img,
  sizes,
  className = "",
}: {
  img: { src: StaticImageData; alt: string };
  sizes: string;
  className?: string;
}) {
  return (
    <div
      className={`${s.photo} ${className}`}
      style={{ aspectRatio: `${img.src.width} / ${img.src.height}` }}
    >
      <Image src={img.src} alt={img.alt} sizes={sizes} placeholder="blur" className={s.photoImg} />
    </div>
  );
}

/** A small square thumbnail, decorative. */
export function Thumb({ img, className = "" }: { img: { src: StaticImageData }; className?: string }) {
  return (
    <span className={`${s.thumb} ${className}`}>
      <Image src={img.src} alt="" sizes="96px" placeholder="blur" className={s.photoImg} />
    </span>
  );
}
