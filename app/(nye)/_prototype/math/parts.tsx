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

export { OFFERS, usd };
