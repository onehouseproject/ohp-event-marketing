"use client";

// The hero's ticket picker (round 8 pick, "Featured pair"): For two, larger, picked and tagged
// "Best value"; Solo beside it; All tickets below. What the owner set: the price leads each card
// (the price now big and lit gold on the picked card, the full price struck and labeled "full
// price"); the icon badges match the ad-hook tiles and the receipts (crown "VIP ticket", bed
// "Hotel"); real radios; one primary button ("Claim your night", Givebutter placement `hero` or
// `solo`, wrapped in `data-book` so the sticky pill steps aside). Picking All tickets turns the
// button into a jump to #tickets. No corner sash: it clipped on phones (final review).

import { useState } from "react";
import { OFFERS, PRICES, usd } from "../../event";
import { TicketLink } from "../../_components/givebutter";
import { CtaLabel } from "../cta";
import u from "../../_components/shared.module.css";
import s from "./HeroOffer.module.css";

const CHOICES = [
  { key: "stayAndPlay", title: "For two", vips: 2, placement: "hero" },
  { key: "solo", title: "Solo", vips: 1, placement: "solo" },
] as const;

type Pick = (typeof CHOICES)[number]["key"];
type Choice = (typeof CHOICES)[number];

const choiceOf = (key: Pick): Choice => CHOICES.find((c) => c.key === key) ?? CHOICES[0];

/** The one primary button: opens Givebutter for the picked offer. */
function Claim({ choice }: { choice: Choice }) {
  return (
    <span data-book="" className={u.bookBlock}>
      <TicketLink placement={choice.placement} className="btn btn-primary btn-lg btn-block">
        <i className="ph ph-ticket" aria-hidden="true" /> <CtaLabel offer={choice.key} />
      </TicketLink>
    </span>
  );
}

/** A visually hidden radio that keeps the choice a real radio group for keyboard and readers. */
function Radio({ name, value, checked, onPick }: { name: string; value: string; checked: boolean; onPick: () => void }) {
  return <input type="radio" name={name} value={value} checked={checked} onChange={onPick} className={s.radio} />;
}

/** "$399" drawn with a small raised dollar sign so the digits carry the size. */
function Money({ amount }: { amount: number }) {
  const text = usd(amount);
  return (
    <>
      <span className={s.cur}>{text.slice(0, 1)}</span>
      {text.slice(1)}
    </>
  );
}

/** The price block: the full price struck and labeled, then the price now, lit when picked. */
function Price({ pick, lit, size = "big" }: { pick: Pick; lit: boolean; size?: "big" | "huge" }) {
  const offer = OFFERS[pick];
  return (
    <span className={s.price}>
      <span className={s.fullLine}>
        <s className={s.full}>{usd(offer.full)}</s>
        <span className={s.fullLabel}>full price</span>
      </span>
      <span className={s.nowLine}>
        <span className={`${s.now} ${s[size]} ${lit ? s.nowLit : ""}`}>
          <span className={s.srOnly}>now </span>
          <Money amount={offer.launch} />
        </span>
      </span>
    </span>
  );
}

/** The ad-hook tiles' badges: crown "VIP ticket" (two crowns for two) plus bed "Hotel". */
function Badges({ vips, stack = false }: { vips: 1 | 2; stack?: boolean }) {
  return (
    <span className={`${s.badges} ${stack ? s.badgesStack : ""}`}>
      <span className={s.badge}>
        <span className={s.badgeIcons} aria-hidden="true">
          <i className="ph ph-crown" />
          {vips === 2 ? <i className="ph ph-crown" /> : null}
        </span>
        {vips === 2 ? "2 VIP tickets" : "VIP ticket"}
      </span>
      <i className={`ph ph-plus ${s.plus}`} aria-hidden="true" />
      <span className={s.badge}>
        <span className={s.badgeIcons} aria-hidden="true">
          <i className="ph ph-bed" />
        </span>
        Hotel
      </span>
    </span>
  );
}

function Check() {
  return (
    <span className={s.check} aria-hidden="true">
      <i className="ph ph-check" />
    </span>
  );
}

export function HeroOffer() {
  const [picked, setPicked] = useState<Pick | "all">("stayAndPlay");
  const choice = picked === "all" ? null : choiceOf(picked);
  return (
    <div className={s.offer}>
      <fieldset className={`${s.choices} ${s.featured}`}>
        <legend className={s.srOnly}>Pick your tickets</legend>
        {CHOICES.map((c) => {
          const on = c.key === picked;
          const lead = c.key === "stayAndPlay";
          return (
            <label key={c.key} className={`${s.card} ${lead ? s.lead : s.side} ${on ? `${s.on} tone-gold` : ""}`}>
              <Radio name="hero-featured" value={c.key} checked={on} onPick={() => setPicked(c.key)} />
              {lead ? (
                <span className={`badge ${s.best}`}>
                  <i className="ph ph-star" aria-hidden="true" /> Best value
                </span>
              ) : null}
              <span className={s.cardTop}>
                <strong className={s.cardName}>{c.title}</strong>
                <Check />
              </span>
              <Price pick={c.key} lit={on} size={lead ? "huge" : "big"} />
              <Badges vips={c.vips} stack={!lead} />
            </label>
          );
        })}
        <label className={`${s.slimAll} ${picked === "all" ? `${s.on} tone-blue` : ""}`}>
          <Radio name="hero-featured" value="all" checked={picked === "all"} onPick={() => setPicked("all")} />
          <span className={s.allBarIcon} aria-hidden="true">
            <i className="ph ph-ticket" />
          </span>
          <strong>All tickets</strong>
          <span className={s.slimAllNote}>VIP and general from {PRICES.generalAdmission}</span>
          <span className={s.dot} aria-hidden="true" />
        </label>
      </fieldset>
      {choice ? (
        <Claim choice={choice} />
      ) : (
        <span data-book="" className={u.bookBlock}>
          <a href="#tickets" className="btn btn-primary btn-lg btn-block">
            See all tickets <i className="ph ph-arrow-down" aria-hidden="true" />
          </a>
        </span>
      )}
    </div>
  );
}
