import { type CSSProperties, type ReactNode, useId } from "react";
import { INCLUDES, type Offer, type OfferKey, type OfferPart, OFFERS, usd } from "../../event";
import { CtaLabel } from "../cta";
import { TicketLink, type TicketPlacement } from "../../_components/givebutter";
import p from "./parts.module.css";

// PROTOTYPE (round 3 math options, 2026-12-17). Pieces the five `?math=` options share. The hero
// owns the "Full → Now" picker; these options carry the same prices into "Choose your tickets"
// and the Run of Show rider. Struck prices are "full price"; nothing here says when prices
// change (the countdown banner does). What a part includes opens from a tip, never body text.

export const ORDER: OfferKey[] = ["stayAndPlay", "solo", "vip", "ga"];
export const TWO = OFFERS.stayAndPlay;
export const SOLO = OFFERS.solo;

export const TONE: Record<OfferKey, string> = {
  stayAndPlay: "tone-gold",
  solo: "tone-orange",
  vip: "tone-pink",
  ga: "tone-blue",
};

/** Short names, matching the hero's picker. */
export const TITLE: Record<OfferKey, string> = {
  stayAndPlay: "For two",
  solo: "Solo",
  vip: "VIP",
  ga: "General admission",
};

/** One line on what each offer is. */
export const WHAT: Record<OfferKey, string> = {
  stayAndPlay: "2 VIP tickets + a hotel room",
  solo: "1 VIP ticket + a hotel room",
  vip: "1 VIP ticket",
  ga: "1 general admission ticket",
};

/** How many people each offer admits. */
export const ADMITS: Record<OfferKey, string> = {
  stayAndPlay: "Admit two",
  solo: "Admit one",
  vip: "Admit one",
  ga: "Admit one",
};

export const PLACEMENT: Record<OfferKey, TicketPlacement> = {
  stayAndPlay: "table-package",
  solo: "table-solo",
  vip: "table-vip",
  ga: "table-ga",
};

/** Full price less the price now. */
export const saving = (offer: Offer) => offer.full - offer.launch;

/** Every offer as parts; a single ticket is one part at its price now, struck from full. */
export function partsOf(offer: Offer): OfferPart[] {
  if (offer.parts) return offer.parts;
  return [
    {
      kind: "vip",
      label: offer.key === "ga" ? "GA ticket" : "VIP ticket",
      price: offer.launch,
      listPrice: offer.full,
    },
  ];
}

/** A part's full price: struck when it's more than the part's price now. */
export const partFull = (part: OfferPart) => part.listPrice ?? part.price;

export function includesOf(offer: OfferKey, part: OfferPart) {
  if (part.kind === "room") return INCLUDES.room;
  return offer === "ga" ? INCLUDES.ga : INCLUDES.vip;
}

export function partIcon(offer: OfferKey, part: OfferPart) {
  return part.kind === "room" ? "bed" : offer === "ga" ? "ticket" : "crown";
}

export function partShort(offer: OfferKey, part: OfferPart) {
  return part.kind === "room" ? "Hotel" : offer === "ga" ? "GA" : "VIP";
}

/** A tip: the trigger shows; the note opens on hover, keyboard focus or tap. */
export function Tip({
  children,
  note,
  className = "",
  align = "center",
  below = false,
  style,
}: {
  children: ReactNode;
  note: ReactNode;
  className?: string;
  align?: "center" | "start" | "end";
  /** Opens under the trigger instead of over it. */
  below?: boolean;
  style?: CSSProperties;
}) {
  const id = useId();
  return (
    <span className={`${p.tip} ${p[`tip_${align}`]} ${below ? p.tipBelow : ""} ${className}`} style={style}>
      <button type="button" className={p.tipButton} aria-describedby={id}>
        {children}
      </button>
      <span role="tooltip" id={id} className={p.tipNote}>
        {note}
      </span>
    </span>
  );
}

export function IncludesList({ title, items }: { title?: string; items: { icon: string; text: string }[] }) {
  return (
    <span className={p.includes}>
      {title ? <span className={p.includesTitle}>{title}</span> : null}
      {items.map((item) => (
        <span key={item.text} className={p.includesItem}>
          <i className={`ph ph-${item.icon}`} aria-hidden="true" />
          {item.text}
        </span>
      ))}
    </span>
  );
}

/** The tip for one part: what it includes. */
export function PartNote({ offer, part }: { offer: OfferKey; part: OfferPart }) {
  const title =
    part.kind === "room"
      ? "The hotel room includes"
      : offer === "ga"
        ? "A general admission ticket includes"
        : "Each VIP ticket includes";
  return <IncludesList title={title} items={includesOf(offer, part)} />;
}

/** The whole offer's math as a tip: each part, full price struck, then the total. */
export function MathNote({ offer }: { offer: Offer }) {
  return (
    <span className={p.mathNote}>
      {partsOf(offer).map((part, i) => (
        <span key={i} className={p.mathNoteRow}>
          <span>
            <i className={`ph ph-${partIcon(offer.key, part)}`} aria-hidden="true" /> {part.label}
          </span>
          <PartPrice part={part} />
        </span>
      ))}
      <span className={`${p.mathNoteRow} ${p.mathNoteTotal}`}>
        <span>{offer.per}</span>
        <Was full={offer.full} now={offer.launch} />
      </span>
    </span>
  );
}

/** Full price struck, then the price now. `lit` makes a $3 room glow. */
export function Was({ full, now, lit = false, className = "" }: { full: number; now: number; lit?: boolean; className?: string }) {
  return (
    <span className={`${p.was} ${className}`}>
      {full > now ? <s aria-label={`full price ${usd(full)}`}>{usd(full)}</s> : null}
      <span className={lit ? `${p.lit} tone-gold` : p.now}>{usd(now)}</span>
    </span>
  );
}

export function PartPrice({ part, className = "" }: { part: OfferPart; className?: string }) {
  return <Was full={partFull(part)} now={part.price} lit={part.kind === "room" && part.price === 3} className={className} />;
}

/**
 * A booking button for any offer. `primary` gives the view's one filled button and the
 * `data-book` mark the sticky bar watches; everything else is secondary.
 */
export function Claim({
  offer,
  primary = false,
  placement,
  size = "md",
  block = false,
}: {
  offer: OfferKey;
  primary?: boolean;
  placement?: TicketPlacement;
  size?: "sm" | "md" | "lg";
  block?: boolean;
}) {
  const cls = [
    "btn",
    primary ? "btn-primary" : "btn-secondary",
    size === "sm" ? "btn-sm" : size === "lg" ? "btn-lg" : "",
    block ? "btn-block" : "",
  ].join(" ");
  const link = (
    <TicketLink className={cls} placement={placement ?? PLACEMENT[offer]}>
      {primary ? <i className="ph ph-ticket" aria-hidden="true" /> : null}{" "}
      <CtaLabel offer={offer} size={size === "lg" ? "long" : "short"} />
    </TicketLink>
  );
  return primary ? (
    <span data-book="" className={block ? p.bookBlock : p.book}>
      {link}
    </span>
  ) : (
    link
  );
}

/** What each offer holds, as icons with a short label each, for the icon strips. */
export const STRIP: Record<OfferKey, { icon: string; text: string }[]> = {
  stayAndPlay: [
    { icon: "crown", text: "Two VIP tickets: VIP area access" },
    { icon: "martini", text: "4 drink tickets, 2 each" },
    { icon: "fork-knife", text: "Unlimited food" },
    { icon: "champagne", text: "The midnight toast" },
    { icon: "car", text: "Parking" },
    { icon: "bed", text: "A hotel room upstairs, room tax included" },
    { icon: "coffee", text: "Breakfast for two the next morning" },
  ],
  solo: [
    { icon: "crown", text: "One VIP ticket: VIP area access" },
    { icon: "martini", text: "2 drink tickets" },
    { icon: "fork-knife", text: "Unlimited food" },
    { icon: "champagne", text: "The midnight toast" },
    { icon: "car", text: "Parking" },
    { icon: "bed", text: "A hotel room upstairs, room tax included" },
    { icon: "coffee", text: "Breakfast the next morning" },
  ],
  vip: [
    { icon: "crown", text: "VIP area access" },
    { icon: "martini", text: "2 drink tickets" },
    { icon: "fork-knife", text: "Unlimited food" },
    { icon: "champagne", text: "The midnight toast" },
    { icon: "car", text: "Parking" },
  ],
  ga: [
    { icon: "ticket", text: "The party, the game tables and the countdown" },
    { icon: "champagne", text: "The midnight toast" },
    { icon: "car", text: "Parking" },
    { icon: "credit-card", text: "Food and drinks pay as you go; the bar takes cards" },
  ],
};

/** A row of icons, each with its own tip. */
export function IconStrip({ offer, align = "center", small = false }: { offer: OfferKey; align?: "center" | "start"; small?: boolean }) {
  return (
    <ul className={`${p.strip} ${small ? p.stripSmall : ""}`} aria-label="What's included">
      {STRIP[offer].map((item, i) => (
        <li key={item.text}>
          <Tip
            align={align === "start" && i < 2 ? "start" : "center"}
            note={<span className={p.stripNote}>{item.text}</span>}
          >
            <span className={p.stripIcon}>
              <i className={`ph ph-${item.icon}`} aria-hidden="true" />
              <span className={p.srOnly}>{item.text}</span>
            </span>
          </Tip>
        </li>
      ))}
    </ul>
  );
}

/** "What's in it" with an info icon, opening the includes. */
export function WhatsIn({ offer, align = "start", label = "What's in it" }: { offer: OfferKey; align?: "center" | "start" | "end"; label?: string }) {
  return (
    <Tip
      align={align}
      note={<IncludesList items={STRIP[offer]} />}
      className={`${p.whatsIn} ${TONE[offer]}`}
    >
      <i className="ph ph-info" aria-hidden="true" /> {label}
    </Tip>
  );
}

export { OFFERS, usd };
