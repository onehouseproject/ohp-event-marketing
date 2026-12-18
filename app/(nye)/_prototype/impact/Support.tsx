"use client";

// PROTOTYPE, round 10 (2026-12-17). The impact section's call to action (`?support=1..5`). The
// owner: anyone this section convinces is convinced by the mission, so the button should give
// them a way to support it, not only send them back to the tickets. Every option has one primary
// action in a `data-book` span, so the sticky bar's button steps aside while it shows. #tickets
// sits ABOVE this section, so every link there points up.
//   1 Give to the build   one primary "Give to the build", a quiet "or get your tickets" link
//   2 Two ways to help    a split: come to the gala (tickets) | give to the build (primary)
//   3 Support the mission a mission-first card: one line, "Support the mission", "Learn more"
//   4 Can't make it?      the ticket path framed as support, then "Give instead" for the rest
//   5 Give or share       give, or share the page with someone who can
//
// The give buttons open the Givebutter campaign (placement "impact"), the same checkout as the
// tickets. Whether that campaign also takes a plain donation is not verified: the owner confirms,
// or gives a donate URL. No amounts, goals or programs are named (none are known).

import { useState } from "react";
import { TicketLink } from "../../_components/givebutter";
import { useVariants } from "../VariantContext";
import { MISSION_URL } from "./story";
import s from "./Support.module.css";

export function Actions() {
  const { support } = useVariants();
  switch (support) {
    case 2:
      return <TwoWays />;
    case 3:
      return <Mission />;
    case 4:
      return <CantMakeIt />;
    case 5:
      return <GiveOrShare />;
    default:
      return <GiveToBuild />;
  }
}

/** The one primary give button. */
function Give({ label = "Give to the build", gold = false }: { label?: string; gold?: boolean }) {
  return (
    <span data-book="" className={s.book}>
      <TicketLink placement="impact" className={`btn ${gold ? "btn-gold" : "btn-primary"} btn-lg`}>
        <i className="ph ph-hand-heart" aria-hidden="true" /> {label}
      </TicketLink>
    </span>
  );
}

/** Up to Choose your tickets, which sits above this section. */
function ToTickets({ children, className = s.quiet }: { children: React.ReactNode; className?: string }) {
  return (
    <a href="#tickets" className={className}>
      {children} <i className="ph ph-arrow-up" aria-hidden="true" />
    </a>
  );
}

function MissionLink({ children = "More about our mission" }: { children?: React.ReactNode }) {
  return (
    <a href={MISSION_URL} target="_blank" rel="noopener" className={s.quiet}>
      {children} <i className="ph ph-arrow-up-right" aria-hidden="true" />
    </a>
  );
}

/* 1. Give to the build */
function GiveToBuild() {
  return (
    <div className={s.row}>
      <Give />
      <ToTickets>or get your tickets</ToTickets>
    </div>
  );
}

/* 2. Two ways to help: come to the gala, or give to the build */
function TwoWays() {
  return (
    <div className={s.split}>
      <div className={s.way}>
        <p className={s.wayHead}>
          <i className="ph ph-champagne" aria-hidden="true" /> Come to the gala
        </p>
        <p className={s.wayLine}>Every ticket helps fund the build.</p>
        <ToTickets className="btn btn-secondary">Get your tickets</ToTickets>
      </div>
      <div className={`${s.way} ${s.wayLead} tone-green`}>
        <p className={s.wayHead}>
          <i className="ph ph-hand-heart" aria-hidden="true" /> Give to the build
        </p>
        <p className={s.wayLine}>Help finish the remodel and the new rooms.</p>
        <Give label="Give now" />
      </div>
    </div>
  );
}

/* 3. Support the mission (round 10 pick): a band across the section. The button is gold, the
   design system's money color, so it answers the gold "Your ticket goes here" build row above. */
function Mission() {
  return (
    <div className={`${s.mission} tone-gold`}>
      <p className={s.missionLine}>
        <i className="ph ph-hand-heart" aria-hidden="true" /> Want to do more? Give to the build.
      </p>
      <div className={s.row}>
        <Give label="Support the mission" gold />
        <MissionLink>Learn more</MissionLink>
      </div>
    </div>
  );
}

/* 4. Can't make it? The ticket path as support, then a way to give for everyone else */
function CantMakeIt() {
  return (
    <div className={s.stack}>
      <span data-book="" className={s.book}>
        <a href="#tickets" className="btn btn-primary btn-lg">
          <i className="ph ph-ticket" aria-hidden="true" /> Get tickets, fund the build{" "}
          <i className="ph ph-arrow-up" aria-hidden="true" />
        </a>
      </span>
      <p className={s.instead}>
        Can&apos;t make it on New Year&apos;s Eve?{" "}
        <TicketLink placement="impact" className={s.insteadLink}>
          Give instead <i className="ph ph-hand-heart" aria-hidden="true" />
        </TicketLink>
      </p>
    </div>
  );
}

/* 5. Give or share: for people who can't give, a way to pass it on */
function GiveOrShare() {
  const [note, setNote] = useState("");

  async function share() {
    const url = `${window.location.origin}${window.location.pathname}`;
    const data = { title: "New Year's Eve Gala | One House Project", text: "Help open workforce housing in Huntsville.", url };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
      await navigator.clipboard.writeText(url);
      setNote("Link copied");
    } catch (error) {
      // A closed share sheet is not a failure; anything else falls back to copying.
      if (error instanceof DOMException && error.name === "AbortError") return;
      try {
        await navigator.clipboard.writeText(url);
        setNote("Link copied");
      } catch {
        setNote(url);
      }
    }
  }

  return (
    <div className={s.row}>
      <Give />
      <button type="button" className="btn btn-secondary" onClick={share}>
        <i className="ph ph-share-network" aria-hidden="true" /> Share with a friend
      </button>
      <span className={s.note} role="status">
        {note}
      </span>
    </div>
  );
}
