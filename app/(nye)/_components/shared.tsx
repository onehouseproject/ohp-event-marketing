import Image from "next/image";
import { type ReactNode, useId } from "react";
import ohpLogo from "../_assets/ohp-logo-white.svg";
import glyph from "../_assets/symbol-neon-outline.svg";
import { LAUNCH_LIMIT_NOTE, VIP_INCLUDES } from "../event";
import { ImpactLink } from "../_prototype/cues/ImpactLink";
import { CtaLabel, type CtaOffer } from "../_prototype/cta";
import { TicketLink, type TicketPlacement } from "./givebutter";
import u from "./shared.module.css";

// Pieces more than one section uses.

/** The event lockup and the parent credit. */
export function TopBar() {
  return (
    <div className={u.topbar}>
      <div className={u.lockup}>
        <Image src={glyph} alt="" className={u.glyph} priority />
        {/* data-hero-sign: the giveaway splash turns this sign's glow off while it is open */}
        <span className={`neon-sign tone-pink is-flicker ${u.sign}`} data-hero-sign="">
          nye gala
        </span>
      </div>
      <div className={u.presented}>
        <span className={`overline ${u.presentedBy}`}>Presented by</span>
        <Image src={ohpLogo} alt="One House Project" className={u.ohp} priority />
      </div>
    </div>
  );
}

/**
 * The primary booking button. It carries `data-book` so the sticky bar can tell when one
 * is on screen and step aside.
 */
export function BookButton({
  size = "lg",
  block = false,
  label,
  offer = "stayAndPlay",
  labelSize = "long",
  placement,
}: {
  size?: "md" | "lg";
  block?: boolean;
  /** Overrides the CTA option's label. */
  label?: ReactNode;
  /** PROTOTYPE: which offer's label the CTA option gives. */
  offer?: CtaOffer;
  labelSize?: "long" | "short";
  placement: TicketPlacement;
}) {
  return (
    <span data-book="" className={block ? u.bookBlock : u.book}>
      <TicketLink
        placement={placement}
        className={`btn btn-primary ${size === "lg" ? "btn-lg" : ""} ${block ? "btn-block" : ""}`}
      >
        <i className="ph ph-ticket" aria-hidden="true" /> {label ?? <CtaLabel offer={offer} size={labelSize} />}
      </TicketLink>
    </span>
  );
}

/**
 * A short line with an info icon, and a bubble that opens when the line is hovered, focused
 * or tapped. `bubble` places it: "span" fills the width of the row the line sits in, and
 * "end" hangs it from the icon, growing leftward, for a line that ends a centered row.
 * A `quiet` line takes the look of the text around it; otherwise it is bold, in the tone.
 * `className` reaches the outer span, for a tone or for sizing it in its row.
 */
export function InfoLine({
  children,
  note,
  bubble = "span",
  quiet = false,
  className = "",
}: {
  children: ReactNode;
  note: ReactNode;
  bubble?: "span" | "end";
  quiet?: boolean;
  className?: string;
}) {
  const noteId = useId();
  return (
    <span
      className={`${u.info} ${bubble === "end" ? u.infoEnd : u.infoSpan} ${quiet ? u.infoQuiet : ""} ${className}`}
    >
      <button type="button" className={u.infoButton} aria-describedby={noteId}>
        <span>{children}</span>
        <i className="ph ph-info" aria-hidden="true" />
      </button>
      <span role="tooltip" id={noteId} className={u.infoNote}>
        {note}
      </span>
    </span>
  );
}

/**
 * "Limited time offer." with a bubble that gives the limit: spanning the package card, or
 * hung from the icon in the hero.
 */
export function LimitedOffer({ bubble = "span" }: { bubble?: "span" | "end" }) {
  return (
    <InfoLine note={LAUNCH_LIMIT_NOTE} bubble={bubble} className="tone-gold">
      Limited time offer.
    </InfoLine>
  );
}

/**
 * Who benefits. The games are not mentioned in the hero (owner, 2026-12-14); the run of show,
 * the questions and the footer say how they work.
 */
export function ProofRows() {
  return (
    <ul className={u.proof}>
      <li>
        <i className="ph ph-heart tone-pink" aria-hidden="true" />
        {/* Final review (2026-12-18): "Proceeds", not "All proceeds" (hotel and venue costs come
            out first); the route to #impact is part of the sentence, not a separate signpost. */}
        <span>
          Proceeds help One House Project, a local nonprofit, build{" "}
          <ImpactLink>workforce housing in Huntsville</ImpactLink>.
        </span>
      </li>
    </ul>
  );
}

/** A figure meant to catch the eye. Lit, it glows in the tone of its surroundings. */
export function Boost({ children, lit = true }: { children: ReactNode; lit?: boolean }) {
  return <span className={`${u.boost} ${lit ? u.boostLit : ""}`}>{children}</span>;
}

/** "1 VIP ticket" with a bubble that lists what one VIP ticket includes. */
export function VipTicketLine({ label = "1 VIP ticket" }: { label?: string }) {
  return (
    <InfoLine
      quiet
      note={
        <>
          <span className={u.includesTitle}>Each VIP ticket includes</span>
          {VIP_INCLUDES.map((item) => (
            <span key={item} className={u.includesItem}>
              <i className="ph ph-check tone-green" aria-hidden="true" />
              {item}
            </span>
          ))}
        </>
      }
    >
      {label}
    </InfoLine>
  );
}
