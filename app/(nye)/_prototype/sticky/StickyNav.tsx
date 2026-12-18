"use client";

// PROTOTYPE, round 8 (2026-12-17). The countdown and the booking bar as one sticky element
// (`?sticky=1..5`). The owner found the old pair awkward: a countdown pill at the top, and a
// separate booking bar sliding in under it. Every option keeps the banner at the very top of the
// page, then shows one element once the banner scrolls away:
//   1 One bar         a slim full-width top bar: countdown left, price and button right
//   2 Pill + button   the countdown pill grows a small button inside it (round 9, owner's pick:
//                     no price or offer, just the clock and "Claim your night")
//   3 Section nav     a top bar: countdown, in-page links (the one in view lit), the button
//   4 Bottom dock     one dock at the bottom edge on every width: countdown, price, button
//   5 Corner chip     a small floating chip (countdown, price) that opens to show the button
// Kept from before: the button shows only once the first booking button has scrolled past, and
// it steps aside while another booking button (`[data-book]`) is on screen, so a view never has
// two primary buttons. The countdown stays when the button hides. Whatever sits at the top
// publishes its height as `--countdown-h` (the schedule's sticky rail sits under it).

import { type MouseEvent, useEffect, useRef, useState } from "react";
import { OFFERS, usd } from "../../event";
import { TicketLink } from "../../_components/givebutter";
import { CtaLabel } from "../cta";
import { BANNER_COPY } from "../timer/TimerSlot";
import { usePublishHeight, useBookVisibility } from "../timer/useBookVisibility";
import { type Countdown, END_LABEL, ENDED_LINE, UNTIL, useCountdown } from "../timer/useCountdown";
import { useVariants } from "../VariantContext";
import n from "./StickyNav.module.css";

const SP = OFFERS.stayAndPlay;

/** The ticking text, or the line before the clock starts, or the ended line. */
function Clock({ c }: { c: Countdown | null }) {
  if (!c) return <span className={n.digits}>{UNTIL}</span>;
  if (c.ended) return <span className={n.digits}>{ENDED_LINE}</span>;
  return (
    <span className={n.digits} role="timer" aria-label={END_LABEL}>
      {c.short}
    </span>
  );
}

/** Timer icon, the copy option's few words (dropped on a phone if `drop`), the clock. */
function Countdown({ drop = true, className = "" }: { drop?: boolean; className?: string }) {
  const { copy } = useVariants();
  const c = useCountdown();
  const live = c && !c.ended;
  return (
    <span className={`${n.count} ${className}`}>
      <i className="ph ph-timer" aria-hidden="true" />
      {live ? <span className={drop ? n.countWords : undefined}>{BANNER_COPY[copy].pill}</span> : null}
      <Clock c={c} />
    </span>
  );
}

/** The Stay & Play for two price: full struck, price now, who it's for. */
function Price({ what = false }: { what?: boolean }) {
  return (
    <span className={n.price}>
      <s aria-label={`full price ${usd(SP.full)}`}>{usd(SP.full)}</s> <strong>{usd(SP.launch)}</strong>
      <span className={n.per}>{SP.per}</span>
      {what ? (
        <span className={n.what}>
          <i className="ph ph-crown" aria-hidden="true" /> 2 VIP tickets <span aria-hidden="true">+</span>{" "}
          <i className="ph ph-bed" aria-hidden="true" /> Hotel
        </span>
      ) : null}
    </span>
  );
}

/** The one booking button, or nothing while another booking button is in view. */
function Book({ show, small = false }: { show: boolean; small?: boolean }) {
  return (
    <span className={`${n.book} ${show ? n.bookOn : ""}`} aria-hidden={!show} inert={!show}>
      <TicketLink className={`btn btn-primary ${small ? "btn-sm" : ""}`} placement="sticky">
        <i className="ph ph-ticket" aria-hidden="true" /> <CtaLabel offer="stayAndPlay" size="short" />
      </TicketLink>
    </span>
  );
}

export function StickyNav({ gone }: { gone: boolean }) {
  const { sticky } = useVariants();
  const { passed, otherVisible } = useBookVisibility();
  const book = passed && !otherVisible;
  switch (sticky) {
    case 2:
      return <PillButton gone={gone} book={book} />;
    case 3:
      return <SectionNav gone={gone} book={book} />;
    case 4:
      return <BottomDock gone={gone} book={book} />;
    case 5:
      return <CornerChip gone={gone} book={book} />;
    default:
      return <OneBar gone={gone} book={book} />;
  }
}

type Props = { gone: boolean; book: boolean };

/* 1. One bar */
function OneBar({ gone, book }: Props) {
  const ref = usePublishHeight<HTMLDivElement>(gone);
  return (
    <div ref={ref} className={`${n.top} ${n.oneBar} tone-gold ${gone ? n.on : ""}`} aria-hidden={!gone} inert={!gone}>
      <div className={n.oneInner}>
        <a href="#tickets" className={n.oneLeft}>
          <Countdown />
        </a>
        <span className={n.oneRight}>
          <Price what />
          <Book show={book} />
        </span>
      </div>
    </div>
  );
}

/* 2. Pill + button */
function PillButton({ gone, book }: Props) {
  const ref = usePublishHeight<HTMLDivElement>(gone);
  return (
    <div ref={ref} className={`${n.top} ${n.pillWrap} ${gone ? n.on : ""}`} aria-hidden={!gone} inert={!gone}>
      <div className={`${n.pill} tone-gold ${book ? n.pillOpen : ""}`}>
        <a href="#tickets" className={n.pillCount}>
          <Countdown />
        </a>
        <span className={n.pillDeal}>
          <span className={n.pillRule} aria-hidden="true" />
          <Book show={book} small />
        </span>
      </div>
    </div>
  );
}

/* 3. Section nav: links in page order (order 3), the one in view lit */
const SECTIONS = [
  { key: "tickets", label: "Tickets" },
  { key: "extras", label: "Prizes" },
  { key: "show", label: "Schedule" },
  { key: "venue", label: "Location" },
  { key: "cause", label: "Impact" },
] as const;

/** A section's box: the page wraps each in a `display: contents` slot, so use its first child. */
const sectionEl = (key: string) => document.querySelector(`[data-section="${key}"] > *`);

function useSectionInView(enabled: boolean) {
  const [current, setCurrent] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const els = SECTIONS.map((s) => sectionEl(s.key)).filter((el): el is Element => el !== null);
    const seen = new Map<Element, boolean>();
    // A section counts as "in view" when it crosses a line a third of the way down the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target, e.isIntersecting);
        const hit = els.find((el) => seen.get(el));
        setCurrent(hit?.parentElement?.getAttribute("data-section") ?? null);
      },
      { rootMargin: "-33% 0px -66% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabled]);
  return current;
}

function SectionNav({ gone, book }: Props) {
  const ref = usePublishHeight<HTMLDivElement>(gone);
  const current = useSectionInView(gone);
  const jump = (key: string) => (e: MouseEvent) => {
    const el = sectionEl(key);
    if (!el) return;
    e.preventDefault();
    const bar = ref.current?.offsetHeight ?? 0;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - bar, behavior: "smooth" });
  };
  return (
    <div ref={ref} className={`${n.top} ${n.navBar} tone-gold ${gone ? n.on : ""}`} aria-hidden={!gone} inert={!gone}>
      <div className={n.navInner}>
        <Countdown className={n.navCount} />
        <nav className={n.links} aria-label="On this page">
          {SECTIONS.map((s) => (
            <a
              key={s.key}
              href={`#${s.key}`}
              onClick={jump(s.key)}
              className={`${n.link} ${current === s.key ? n.linkOn : ""}`}
              aria-current={current === s.key ? "true" : undefined}
            >
              {s.label}
            </a>
          ))}
        </nav>
        <Book show={book} small />
      </div>
    </div>
  );
}

/* 4. Bottom dock: nothing at the top; the page gets room at the bottom so the dock covers nothing */
function BottomDock({ gone, book }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const body = document.body;
    if (!el || !gone) return;
    const update = () => {
      body.style.paddingBottom = `${el.offsetHeight}px`;
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      observer.disconnect();
      body.style.removeProperty("padding-bottom");
    };
  }, [gone]);
  return (
    <div ref={ref} className={`${n.dock} tone-gold ${gone ? n.on : ""}`} aria-hidden={!gone} inert={!gone}>
      <div className={n.dockInner}>
        <a href="#tickets" className={n.dockCount}>
          <Countdown />
        </a>
        <Price what />
        <Book show={book} />
      </div>
    </div>
  );
}

/* 5. Corner chip: a tap or hover opens it; with no button allowed it just jumps to the tickets */
function CornerChip({ gone, book }: Props) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);
  const expanded = open && book;
  return (
    <div
      ref={wrap}
      className={`${n.chipWrap} tone-gold ${gone ? n.on : ""} ${expanded ? n.chipOpen : ""} ${book ? n.chipCanOpen : ""}`}
      aria-hidden={!gone}
      inert={!gone}
    >
      {book ? (
        <button
          type="button"
          className={n.chip}
          aria-expanded={expanded}
          aria-controls="sticky-chip-book"
          onClick={() => setOpen((o) => !o)}
        >
          <Countdown />
          <span className={n.chipPrice}>
            <strong>{usd(SP.launch)}</strong> {SP.per}
          </span>
          <i className={`ph ph-caret-up ${n.chipCaret}`} aria-hidden="true" />
        </button>
      ) : (
        <a href="#tickets" className={n.chip}>
          <Countdown />
          <span className={n.chipPrice}>
            <strong>{usd(SP.launch)}</strong> {SP.per}
          </span>
        </a>
      )}
      <div id="sticky-chip-book" className={n.chipPanel}>
        <Price what />
        <Book show={book} />
      </div>
    </div>
  );
}
