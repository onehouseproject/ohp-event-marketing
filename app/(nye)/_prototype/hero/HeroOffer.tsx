"use client";

// PROTOTYPE, round 9: the featured pair (locked) ends with an impact cue (`cues`, ../cues/).
// PROTOTYPE, round 7 (2026-12-17). Four riffs on round 6's "Two cards" and "Three choices",
// which the owner liked (`?hero=1..4`), and five small limited-time details (`?flag=1..5`)
// that sit on every option the same way. What every option keeps (owner):
//   - the price leads each card: the price now is big and lit gold on the picked card, the full
//     price is struck beside it and labeled "full price";
//   - under the price, the same icon badges as the ad-hook tiles and the four receipts:
//     crown "VIP ticket" and bed "Hotel" ("Hotel" is the word in all three places);
//   - real radios, one primary button ("Claim your night", Givebutter placement `hero` or
//     `solo`, wrapped in `data-book` so the sticky bar steps aside), and a control, not a text
//     link, that jumps to #tickets.
// Options:
//   1 Big price cards  two cards side by side, huge price, badges; an "All tickets" bar under the button
//   2 Three tiles      For two, Solo, All tickets; picking All tickets turns the button into a jump
//   3 Ticket stubs     each package drawn as an admission ticket; the badges sit on its torn stub
//   4 Featured pair    For two larger, picked and tagged "Best value"; Solo beside it; All tickets below
// Flags: 1 Corner sash, 2 Clock tag, 3 Ticking ring, 4 Price ribbon, 5 Tear line. Their words
// are "Launch price" and "Ends Christmas Eve" (the launch ends Dec 24, 11:59 PM Central).

import { useState, type ReactNode } from "react";
import { OFFERS, PRICES, usd } from "../../event";
import { TicketLink } from "../../_components/givebutter";
import { CtaLabel } from "../cta";
import type { Option } from "../variants";
import { useVariants } from "../VariantContext";
import u from "../../_components/shared.module.css";
import s from "./HeroOffer.module.css";

const CHOICES = [
  { key: "stayAndPlay", title: "For two", vips: 2, placement: "hero" },
  { key: "solo", title: "Solo", vips: 1, placement: "solo" },
] as const;

type Pick = (typeof CHOICES)[number]["key"];
type Choice = (typeof CHOICES)[number];

const choiceOf = (key: Pick): Choice => CHOICES.find((c) => c.key === key) ?? CHOICES[0];

const LAUNCH = "Launch price";
const ENDS = "Ends Christmas Eve";

export function HeroOffer() {
  const { hero } = useVariants();
  if (hero === 2) return <ThreeTiles />;
  if (hero === 3) return <TicketStubs />;
  if (hero === 4) return <FeaturedPair />;
  return <BigPriceCards />;
}

/* ---------- shared pieces ---------- */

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
function Price({ pick, lit, size = "big", flag }: { pick: Pick; lit: boolean; size?: "big" | "huge" | "mid"; flag?: ReactNode }) {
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
        {flag}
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

/** The way to every ticket under the button: a quiet secondary bar, never a text link. */
function AllTicketsBar() {
  return (
    <a href="#tickets" className={s.allBar}>
      <span className={s.allBarIcon} aria-hidden="true">
        <i className="ph ph-ticket" />
      </span>
      <span className={s.allBarText}>
        <strong>All tickets</strong>
        <span>VIP and general admission from {PRICES.generalAdmission}</span>
      </span>
      <i className={`ph ph-arrow-down ${s.allBarArrow}`} aria-hidden="true" />
    </a>
  );
}

/* ---------- the limited-time detail (`?flag=`) ---------- */

/**
 * The flag's two parts: `inline` sits beside the price; `overlay` sits on the card itself
 * (the sash in the corner, the tear line across). Each option uses one of the two.
 */
function useFlag() {
  const { flag } = useVariants();
  return flag as Option;
}

function InlineFlag({ flag }: { flag: Option }) {
  if (flag === 2)
    return (
      <span className={s.clockTag}>
        <i className="ph ph-clock" aria-hidden="true" />
        {ENDS}
      </span>
    );
  if (flag === 3)
    return (
      <span className={s.ring} title={`${LAUNCH}. ${ENDS}.`}>
        <svg viewBox="0 0 20 20" aria-hidden="true" className={s.ringSvg}>
          <circle cx="10" cy="10" r="8" className={s.ringTrack} />
          <circle cx="10" cy="10" r="8" className={s.ringSweep} />
        </svg>
        {LAUNCH}
      </span>
    );
  if (flag === 4)
    return (
      <span className={s.ribbon}>
        <i className="ph ph-sparkle" aria-hidden="true" />
        {LAUNCH}
      </span>
    );
  return null;
}

function OverlayFlag({ flag, on }: { flag: Option; on: boolean }) {
  if (flag === 1)
    return on ? (
      <span className={s.sashClip} aria-hidden="true">
        <span className={s.sash}>{LAUNCH}</span>
      </span>
    ) : null;
  return null;
}

/** The tear line runs across the card, under the price. */
function TearLine({ flag }: { flag: Option }) {
  if (flag !== 5) return null;
  return (
    <span className={s.tear}>
      <span>{ENDS}</span>
    </span>
  );
}

/** Readers hear the limited-time note once on the sash, which is drawn aria-hidden. */
function SashNote({ flag }: { flag: Option }) {
  return flag === 1 ? <span className={s.srOnly}>{`${LAUNCH}. ${ENDS}.`}</span> : null;
}

/* ---------- 1. Big price cards ---------- */

function BigPriceCards() {
  const [picked, setPicked] = useState<Pick>("stayAndPlay");
  const flag = useFlag();
  return (
    <div className={s.offer}>
      <fieldset className={`${s.choices} ${s.pair}`}>
        <legend className={s.srOnly}>Pick your Stay &amp; Play</legend>
        {CHOICES.map((c) => {
          const on = c.key === picked;
          return (
            <label key={c.key} className={`${s.card} ${on ? `${s.on} tone-gold` : ""}`}>
              <Radio name="hero-big" value={c.key} checked={on} onPick={() => setPicked(c.key)} />
              <OverlayFlag flag={flag} on={on} />
              <SashNote flag={flag} />
              <span className={s.cardTop}>
                <strong className={s.cardName}>{c.title}</strong>
                <Check />
              </span>
              <Price pick={c.key} lit={on} size="huge" flag={<InlineFlag flag={flag} />} />
              <TearLine flag={flag} />
              <Badges vips={c.vips} />
            </label>
          );
        })}
      </fieldset>
      <Claim choice={choiceOf(picked)} />
      <AllTicketsBar />
    </div>
  );
}

function Check() {
  return (
    <span className={s.check} aria-hidden="true">
      <i className="ph ph-check" />
    </span>
  );
}

/* ---------- 2. Three tiles ---------- */

function ThreeTiles() {
  const [picked, setPicked] = useState<Pick | "all">("stayAndPlay");
  const flag = useFlag();
  const choice = picked === "all" ? null : choiceOf(picked);
  return (
    <div className={s.offer}>
      <fieldset className={`${s.choices} ${s.three}`}>
        <legend className={s.srOnly}>Pick your tickets</legend>
        {CHOICES.map((c) => {
          const on = c.key === picked;
          return (
            <label key={c.key} className={`${s.tile} ${on ? `${s.on} tone-gold` : ""}`}>
              <Radio name="hero-three" value={c.key} checked={on} onPick={() => setPicked(c.key)} />
              <OverlayFlag flag={flag} on={on} />
              <SashNote flag={flag} />
              <strong className={s.tileName}>{c.title}</strong>
              <Price pick={c.key} lit={on} size="big" flag={<InlineFlag flag={flag} />} />
              <TearLine flag={flag} />
              <Badges vips={c.vips} stack />
            </label>
          );
        })}
        <label className={`${s.tile} ${s.tileAll} ${picked === "all" ? `${s.on} tone-blue` : ""}`}>
          <Radio name="hero-three" value="all" checked={picked === "all"} onPick={() => setPicked("all")} />
          <strong className={s.tileName}>All tickets</strong>
          <span className={s.allIcons} aria-hidden="true">
            <i className="ph ph-crown" />
            <i className="ph ph-ticket" />
          </span>
          <span className={s.tileFrom}>VIP and general from</span>
          <span className={`${s.now} ${s.mid}`}>
            <Money amount={Number(PRICES.generalAdmission.replace(/\D/g, ""))} />
          </span>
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

/* ---------- 3. Ticket stubs ---------- */

function TicketStubs() {
  const [picked, setPicked] = useState<Pick>("stayAndPlay");
  const flag = useFlag();
  return (
    <div className={s.offer}>
      <fieldset className={`${s.choices} ${s.pair}`}>
        <legend className={s.srOnly}>Pick your Stay &amp; Play</legend>
        {CHOICES.map((c) => {
          const on = c.key === picked;
          return (
            <label key={c.key} className={`${s.stub} ${on ? `${s.on} tone-gold` : ""}`}>
              <Radio name="hero-stub" value={c.key} checked={on} onPick={() => setPicked(c.key)} />
              <OverlayFlag flag={flag} on={on} />
              <SashNote flag={flag} />
              <span className={s.stubFace}>
                <span className={s.cardTop}>
                  <span className={s.stubKicker}>
                    <span className="overline">Stay &amp; Play</span>
                    <strong className={s.cardName}>{c.title}</strong>
                  </span>
                  <Check />
                </span>
                <Price pick={c.key} lit={on} size="huge" flag={<InlineFlag flag={flag} />} />
              </span>
              <span className={s.perf} aria-hidden="true" />
              <TearLine flag={flag} />
              <span className={s.stubEnd}>
                <Badges vips={c.vips} />
              </span>
            </label>
          );
        })}
      </fieldset>
      <Claim choice={choiceOf(picked)} />
      <AllTicketsBar />
    </div>
  );
}

/* ---------- 4. Featured pair ---------- */

function FeaturedPair() {
  const [picked, setPicked] = useState<Pick | "all">("stayAndPlay");
  const flag = useFlag();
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
              {/* Final review: no corner sash (clipped on phones; the top bar says launch prices) */}
              {lead ? (
                <span className={`badge ${s.best}`}>
                  <i className="ph ph-star" aria-hidden="true" /> Best value
                </span>
              ) : null}
              <span className={s.cardTop}>
                <strong className={s.cardName}>{c.title}</strong>
                <Check />
              </span>
              <Price pick={c.key} lit={on} size={lead ? "huge" : "big"} flag={<InlineFlag flag={flag} />} />
              <TearLine flag={flag} />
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
