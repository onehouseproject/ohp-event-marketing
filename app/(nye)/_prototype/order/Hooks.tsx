import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import room from "../../_assets/imagery/room.jpg";
import kitchen from "../../_assets/compass-work/kitchen-green.jpg";
import { DRAWING_AUTO_ENTRY, GIVEAWAY, GIVEAWAY_RULES_URL, HOTEL_ROOM, OFFERS, usd } from "../../event";
import { getVariants } from "../server";
import type { Option } from "../variants";
import s from "./order.module.css";
import h from "./hooks.module.css";

// PROTOTYPE, order option 3 (locked in round 4). The ad's three hooks as tiles right under the
// hero, so a visitor from an ad sees the ad again. Round 5 (owner): the words are fixed and the
// four `?hooks=` options differ only in how the tiles look and move.
//   Stay & Play  "VIP ticket + Hotel" as icon badges, For two and Solo, struck full prices
//   Hotel room   "Stay & Play ticket + $3 hotel room", "Get a $3 hotel when you Stay & Play"
//   Kitchen      "Win a free kitchen design", $6,000, "Find out who wins at MIDNIGHT!", rules
// Options:
//   1 Icon badges     round icon badges joined by a "+" that turns on hover
//   2 Column sum      each tile set as a written sum: lines, a rule, the total
//   3 Ticket stubs    each tile a ticket with a perforated price stub that tears a little on hover
//   4 Photo tiles     each tile over its photo; the photo eases in on hover
// The two lit signs are the $3 and MIDNIGHT. The Stay & Play and hotel tiles link to the tickets;
// the kitchen tile sends nobody to the sign-up. Hover and focus look the same; reduced motion
// keeps the colors and drops the movement.

const TWO = OFFERS.stayAndPlay;
const SOLO = OFFERS.solo;
const ROOM = TWO.parts?.find((part) => part.kind === "room");
const ROOM_NOW = usd(ROOM?.price ?? 3);
const ROOM_FULL = usd(ROOM?.listPrice ?? HOTEL_ROOM.price);
const HOTEL_LINE = `Get a ${ROOM_NOW} hotel when you Stay & Play`;
const KITCHEN_KICKER = "Win a free kitchen design";

/* Shared bits */

function Prices({ className = "" }: { className?: string }) {
  return (
    <span className={`${h.prices} ${className}`}>
      {[TWO, SOLO].map((offer) => (
        <span key={offer.key} className={h.priceRow}>
          <span className={h.priceName}>{offer.key === "solo" ? "Solo" : "For two"}</span>
          <s className={h.priceFull} aria-label={`full price ${usd(offer.full)}`}>
            {usd(offer.full)}
          </s>
          <span className={h.priceNow}>{usd(offer.launch)}</span>
        </span>
      ))}
    </span>
  );
}

/** The $3 room, lit: one of the strip's two signs. */
function LitRoom({ struck = true }: { struck?: boolean }) {
  return (
    <span className={h.room}>
      {struck ? (
        <s className={h.roomFull} aria-label={`full price ${ROOM_FULL}`}>
          {ROOM_FULL}
        </s>
      ) : null}
      <span className={`${h.lit} tone-gold`}>{ROOM_NOW}</span>
    </span>
  );
}

/** "Find out who wins at MIDNIGHT!", with MIDNIGHT lit: the strip's other sign. */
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

/* 1. Icon badges: round badges joined by a "+" that turns on hover */

function Badge({ icon, label, tone }: { icon: string; label: string; tone: string }) {
  return (
    <span className={`${h.badge} ${tone}`}>
      <span className={h.badgeDisc}>
        <i className={`ph ph-${icon}`} aria-hidden="true" />
      </span>
      <span className={h.badgeLabel}>{label}</span>
    </span>
  );
}

function Plus() {
  return <i className={`ph ph-plus ${h.plus}`} aria-hidden="true" />;
}

function BadgeHooks() {
  return (
    <>
      <TicketsTile className={`${h.badges} tone-gold`} label="See the tickets">
        <Kicker icon="ticket">Stay &amp; Play</Kicker>
        <span className={h.badgeRow}>
          <Badge icon="crown" label="VIP ticket" tone="tone-pink" />
          <Plus />
          <Badge icon="bed" label="Hotel" tone="tone-gold" />
        </span>
        <Prices />
      </TicketsTile>
      <TicketsTile className={`${h.badges} tone-pink`} label="See how it adds up">
        <Kicker icon="bed">The hotel room</Kicker>
        <span className={h.badgeRow}>
          <Badge icon="ticket" label="Stay & Play ticket" tone="tone-pink" />
          <Plus />
          <span className={`${h.badge} tone-gold`}>
            <span className={h.badgeDisc}>
              <i className="ph ph-bed" aria-hidden="true" />
            </span>
            <LitRoom />
          </span>
        </span>
        <span className={h.line}>{HOTEL_LINE}</span>
      </TicketsTile>
      <PlainTile className={`${h.badges} tone-blue`}>
        <Kicker icon="gift">{KITCHEN_KICKER}</Kicker>
        <span className={h.badgeRow}>
          <Badge icon="cooking-pot" label="Kitchen design" tone="tone-blue" />
          <span className={h.figure}>{GIVEAWAY.prizeValue}</span>
        </span>
        <MidnightLine />
        <RulesLine />
      </PlainTile>
    </>
  );
}

/* 2. Column sum: each tile written as a sum, a rule, then the total */

function SumLine({ op, icon, children }: { op?: "+" | "="; icon?: string; children: ReactNode }) {
  return (
    <span className={h.sumLine}>
      <span className={h.sumOp} aria-hidden="true">
        {op ?? ""}
      </span>
      {icon ? <i className={`ph ph-${icon} ${h.sumIcon}`} aria-hidden="true" /> : null}
      <span className={h.sumText}>{children}</span>
    </span>
  );
}

function SumHooks() {
  return (
    <>
      <TicketsTile className={`${h.sum} tone-gold`} label="See the tickets">
        <Kicker icon="ticket">Stay &amp; Play</Kicker>
        <span className={h.sumBody}>
          <SumLine icon="crown">VIP ticket</SumLine>
          <SumLine op="+" icon="bed">
            Hotel
          </SumLine>
          <span className={h.sumRule} aria-hidden="true" />
          <span className={h.sumTotal}>
            <span className={h.sumOp} aria-hidden="true">
              =
            </span>
            <Prices />
          </span>
        </span>
      </TicketsTile>
      <TicketsTile className={`${h.sum} tone-pink`} label="See how it adds up">
        <Kicker icon="bed">The hotel room</Kicker>
        <span className={h.sumBody}>
          <SumLine icon="ticket">Stay &amp; Play ticket</SumLine>
          <SumLine op="+" icon="bed">
            <span className={h.sumSplit}>
              Hotel room <LitRoom />
            </span>
          </SumLine>
          <span className={h.sumRule} aria-hidden="true" />
        </span>
        <span className={h.line}>{HOTEL_LINE}</span>
      </TicketsTile>
      <PlainTile className={`${h.sum} tone-blue`}>
        <Kicker icon="gift">{KITCHEN_KICKER}</Kicker>
        <span className={h.sumBody}>
          <SumLine op="=" icon="cooking-pot">
            <span className={h.figure}>{GIVEAWAY.prizeValue}</span>
          </SumLine>
          <span className={h.sumRule} aria-hidden="true" />
        </span>
        <MidnightLine />
        <RulesLine />
      </PlainTile>
    </>
  );
}

/* 3. Ticket stubs: a ticket with a perforated price stub */

function Stub({ children }: { children: ReactNode }) {
  return <span className={h.stub}>{children}</span>;
}

function StubHooks() {
  return (
    <>
      <TicketsTile className={`${h.ticket} tone-gold`} label="See the tickets">
        <span className={h.ticketMain}>
          <Kicker icon="ticket">Stay &amp; Play</Kicker>
          <span className={h.ticketIcons}>
            <i className="ph ph-crown" aria-hidden="true" /> VIP ticket <span className={h.ticketPlus}>+</span>
            <i className="ph ph-bed" aria-hidden="true" /> Hotel
          </span>
        </span>
        <Stub>
          <Prices className={h.stubPrices} />
        </Stub>
      </TicketsTile>
      <TicketsTile className={`${h.ticket} tone-pink`} label="See how it adds up">
        <span className={h.ticketMain}>
          <Kicker icon="bed">The hotel room</Kicker>
          <span className={h.ticketIcons}>
            <i className="ph ph-ticket" aria-hidden="true" /> Stay &amp; Play ticket <span className={h.ticketPlus}>+</span>
            <i className="ph ph-bed" aria-hidden="true" /> Hotel room
          </span>
          <span className={h.line}>{HOTEL_LINE}</span>
        </span>
        <Stub>
          <LitRoom />
        </Stub>
      </TicketsTile>
      <PlainTile className={`${h.ticket} tone-blue`}>
        <span className={h.ticketMain}>
          <Kicker icon="gift">{KITCHEN_KICKER}</Kicker>
          <MidnightLine />
          <RulesLine />
        </span>
        <Stub>
          <span className={h.figure}>{GIVEAWAY.prizeValue}</span>
        </Stub>
      </PlainTile>
    </>
  );
}

/* 4. Photo tiles: each tile over its photo */

function Backdrop({ src }: { src: StaticImageData }) {
  return (
    <span className={h.backdrop} aria-hidden="true">
      <Image src={src} alt="" fill sizes="(max-width: 900px) 100vw, 380px" placeholder="blur" className={h.backdropImg} />
    </span>
  );
}

// Final review (2026-12-18): the Stay & Play tile is gone (the hero cards just above show the
// same prices), and the hotel tile says "Hotel" once: the kicker, the price, one line.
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

const HOOKS: Record<Option, () => ReactNode> = {
  1: BadgeHooks,
  2: SumHooks,
  3: StubHooks,
  4: PhotoHooks,
  5: BadgeHooks,
};

export function Hooks() {
  const Tiles = HOOKS[getVariants().hooks];
  return (
    <section className={s.hooks} aria-label="What the ad promised">
      <ul className={s.hookList}>
        <Tiles />
      </ul>
    </section>
  );
}
