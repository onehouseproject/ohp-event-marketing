import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import room from "../../_assets/imagery/room.jpg";
import kitchen from "../../_assets/compass-work/kitchen-green.jpg";
import { DRAWING_AUTO_ENTRY, GIVEAWAY, GIVEAWAY_RULES_URL, HOTEL_ROOM, OFFERS, usd } from "../../event";
import s from "./strip.module.css";
import h from "./hooks.module.css";

// The ad's hooks as photo tiles right under the hero (round 4 order pick, round 5 look), so a
// visitor from an ad sees the ad again: the $3 hotel and the free kitchen design drawing. The two
// lit signs are the $3 and MIDNIGHT. The hotel tile links to the tickets; the kitchen tile sends
// nobody to the sign-up. The Stay & Play tile is gone: the hero cards above show the same prices
// (final review). Hover and focus look the same; reduced motion drops the movement.

const TWO = OFFERS.stayAndPlay;
const ROOM = TWO.parts?.find((part) => part.kind === "room");
const ROOM_NOW = usd(ROOM?.price ?? 3);
const ROOM_FULL = usd(ROOM?.listPrice ?? HOTEL_ROOM.price);
const HOTEL_LINE = `Get a ${ROOM_NOW} hotel when you Stay & Play`;
const KITCHEN_KICKER = "Win a free kitchen design";

/** The $3 room, lit: one of the strip's two signs. */
function LitRoom() {
  return (
    <span className={h.room}>
      <s className={h.roomFull} aria-label={`full price ${ROOM_FULL}`}>
        {ROOM_FULL}
      </s>
      <span className={`${h.lit} tone-gold`}>{ROOM_NOW}</span>
    </span>
  );
}

/** "Find out who wins at MIDNIGHT", with MIDNIGHT lit: the strip's other sign. */
function MidnightLine() {
  return (
    <span className={h.midnightLine}>
      Find out who wins at <strong className={`${h.lit} tone-blue`}>MIDNIGHT</strong>
    </span>
  );
}

function RulesLine() {
  return (
    <span className={h.fine}>
      {DRAWING_AUTO_ENTRY.short} <a href={GIVEAWAY_RULES_URL}>official rules</a>.
    </span>
  );
}

function Kicker({ icon, children }: { icon: string; children: string }) {
  return (
    <span className={h.kicker}>
      <i className={`ph ph-${icon}`} aria-hidden="true" /> {children}
    </span>
  );
}

/** A tile that links to the tickets; the whole tile is the link, so hover and focus match. */
function TicketsTile({ className, children, label }: { className: string; children: ReactNode; label: string }) {
  return (
    <li className={h.cell}>
      <a href="#tickets" className={`${h.tile} ${h.link} ${className}`}>
        {children}
        <span className={h.srOnly}>{label}</span>
        <i className={`ph ph-arrow-down ${h.cue}`} aria-hidden="true" />
      </a>
    </li>
  );
}

function PlainTile({ className, children }: { className: string; children: ReactNode }) {
  return (
    <li className={h.cell}>
      <div className={`${h.tile} ${className}`}>{children}</div>
    </li>
  );
}

/* Photo tiles: each tile over its photo */

function Backdrop({ src }: { src: StaticImageData }) {
  return (
    <span className={h.backdrop} aria-hidden="true">
      <Image src={src} alt="" fill sizes="(max-width: 900px) 100vw, 380px" placeholder="blur" className={h.backdropImg} />
    </span>
  );
}

function PhotoHooks() {
  return (
    <>
      <TicketsTile className={`${h.photo} tone-pink`} label="See how it adds up">
        <Backdrop src={room} />
        <span className={h.photoBody}>
          <Kicker icon="bed">Hotel</Kicker>
          <span className={`${h.figure} ${h.hotelFigure}`}>
            <LitRoom />
          </span>
          <span className={h.line}>{HOTEL_LINE}</span>
        </span>
      </TicketsTile>
      <PlainTile className={`${h.photo} tone-blue`}>
        <Backdrop src={kitchen} />
        <span className={h.photoBody}>
          <Kicker icon="gift">{KITCHEN_KICKER}</Kicker>
          <span className={h.figure}>{GIVEAWAY.prizeValue}</span>
          <MidnightLine />
          <RulesLine />
        </span>
      </PlainTile>
    </>
  );
}

export function Hooks() {
  return (
    <section className={s.hooks} aria-label="What the ad promised">
      <ul className={s.hookList}>
        <PhotoHooks />
      </ul>
    </section>
  );
}
