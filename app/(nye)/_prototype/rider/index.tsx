import type { ReactNode } from "react";
import { type OfferKey, OFFERS, usd } from "../../event";
import { ORDER, saving, TONE } from "../math/parts";
import { ImpactCue } from "../cues/ImpactCue";
import { getVariants } from "../server";
import r from "./Rider.module.css";

// PROTOTYPE, round 9: the "You save" rider (locked) ends with an impact cue (`cues`).
// PROTOTYPE, round 8 (2026-12-17). The schedule's sticky rider, five ways (`?rider=1..5`).
// The owner: the old rider was a straight checkout button, but "if someone has scrolled this
// far, they haven't been convinced yet." So the rider has no Givebutter button and no primary
// button (the sticky bar carries the one CTA). It shows all four tickets in a new light, a
// different persuasion technique per option, and every ticket is a link to "Choose your
// tickets" (#tickets). Struck prices are "full price"; nothing here says Dec 25.
//   1 Who's it for    self-selection: four kinds of night, each with its ticket and price
//   2 Per person      reframing: what each person pays, hotel included where it is
//   3 You save        loss aversion: what each ticket saves off full price, largest first
//   4 What you get    value stack: a what's-included matrix with checkmarks
//   5 Ticket ladder   anchoring: rungs from the most complete night down to the party alone
// Inclusions come from INCLUDES / STRIP (event.ts, math/parts.tsx); nothing is invented.

const TO_TICKETS = "#tickets";

const ICON: Record<OfferKey, string> = {
  stayAndPlay: "bed",
  solo: "bed",
  vip: "crown",
  ga: "ticket",
};

/** The receipts' badges, as short icon chips: VIP ticket(s), Hotel, GA ticket. */
const BADGES: Record<OfferKey, { icon: string; text: string }[]> = {
  stayAndPlay: [
    { icon: "crown", text: "2 VIP tickets" },
    { icon: "bed", text: "Hotel" },
  ],
  solo: [
    { icon: "crown", text: "VIP ticket" },
    { icon: "bed", text: "Hotel" },
  ],
  vip: [{ icon: "crown", text: "VIP ticket" }],
  ga: [{ icon: "ticket", text: "GA ticket" }],
};

const NAME: Record<OfferKey, string> = {
  stayAndPlay: "Stay & Play for two",
  solo: "Stay & Play solo",
  vip: "VIP",
  ga: "General admission",
};

export function Rider() {
  switch (getVariants().rider) {
    case 2:
      return <PerPerson />;
    case 3:
      return <YouSave />;
    case 4:
      return <WhatYouGet />;
    case 5:
      return <Ladder />;
    default:
      return <WhosItFor />;
  }
}

function Frame({ overline, title, children }: { overline: string; title: string; children: ReactNode; foot?: ReactNode }) {
  return (
    <div className={r.frame}>
      <p className={`overline ${r.overline}`}>{overline}</p>
      <p className={r.title}>{title}</p>
      {children}
      {/* Round 10 (owner): no "Compare all tickets" link; each ticket row already jumps there */}
    </div>
  );
}

function Struck({ n, label = "full price" }: { n: number; label?: string }) {
  return (
    <s className={r.struck} aria-label={`${label} ${usd(n)}`}>
      {usd(n)}
    </s>
  );
}

function Badges({ offer }: { offer: OfferKey }) {
  return (
    <span className={r.badges}>
      {BADGES[offer].map((b) => (
        <span key={b.text} className={r.badge}>
          <i className={`ph ph-${b.icon}`} aria-hidden="true" /> {b.text}
        </span>
      ))}
    </span>
  );
}

/* 1. Who's it for: the visitor picks the night that sounds like theirs */

const PERSONA: Record<OfferKey, { icon: string; name: string; line: string }> = {
  stayAndPlay: { icon: "heart", name: "Date night", line: "Party, then the elevator upstairs" },
  solo: { icon: "user", name: "Flying solo", line: "Party, then your own hotel upstairs" },
  vip: { icon: "car", name: "Heading home after", line: "Unlimited food, 2 drink tickets" },
  ga: { icon: "confetti", name: "Just the party", line: "Pay as you go at the bar" },
};

function WhosItFor() {
  return (
    <Frame overline="Still deciding?" title="Which night is yours?">
      <ul className={r.list}>
        {ORDER.map((key) => {
          const o = OFFERS[key];
          const p = PERSONA[key];
          return (
            <li key={key}>
              <a href={TO_TICKETS} className={`${r.item} ${r.persona} ${TONE[key]}`}>
                <span className={r.personaIcon} aria-hidden="true">
                  <i className={`ph ph-${p.icon}`} />
                </span>
                <span className={r.personaText}>
                  <strong>{p.name}</strong>
                  <span className={r.sub}>{p.line}</span>
                  <Badges offer={key} />
                </span>
                <span className={r.priceCol}>
                  <Struck n={o.full} />
                  <span className={r.now}>{usd(o.launch)}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}

/* 2. Per person: what each guest pays. For two is $399 / 2 = $199.50 each, hotel included. */

const fmt = (n: number) => (Number.isInteger(n) ? usd(n) : `$${n.toFixed(2)}`);
const PEOPLE: Record<OfferKey, number> = { stayAndPlay: 2, solo: 1, vip: 1, ga: 1 };

function PerPerson() {
  return (
    <Frame overline="Do the math" title="What each guest pays">
      <ul className={r.list}>
        {ORDER.map((key) => {
          const o = OFFERS[key];
          const n = PEOPLE[key];
          return (
            <li key={key}>
              <a href={TO_TICKETS} className={`${r.item} ${r.per} ${TONE[key]}`}>
                <span className={r.perName}>
                  <strong>{NAME[key]}</strong>
                  <Badges offer={key} />
                </span>
                <span className={r.priceCol}>
                  <Struck n={o.full / n} label="full price per person" />
                  <span className={r.now}>
                    {fmt(o.launch / n)}
                    <span className={r.unit}>{n > 1 ? " each" : " per person"}</span>
                  </span>
                  {n > 1 ? <span className={r.sub}>{usd(o.launch)} for two</span> : null}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      <p className={r.note}>
        <i className="ph ph-bed" aria-hidden="true" /> For two: VIP plus the Hotel, for about the price of one VIP ticket.
      </p>
    </Frame>
  );
}

/* 3. You save: the saving leads; the largest first. Launch prices end before Christmas. */

function YouSave() {
  const keys = [...ORDER].sort((a, b) => saving(OFFERS[b]) - saving(OFFERS[a]));
  const most = saving(OFFERS[keys[0]]);
  return (
    <Frame overline="Before Christmas" title="What you save today">
      <ul className={r.list}>
        {keys.map((key, i) => {
          const o = OFFERS[key];
          const save = saving(o);
          return (
            <li key={key}>
              <a href={TO_TICKETS} className={`${r.item} ${r.save} ${i === 0 ? `${r.saveTop} tone-green` : ""}`}>
                <span className={r.saveHead}>
                  <span className={r.saveAmount}>
                    <span className={r.saveLabel}>You save</span> {usd(save)}
                  </span>
                  <span className={r.saveName}>{NAME[key]}</span>
                </span>
                <span className={r.saveBar} aria-hidden="true">
                  <span style={{ width: `${Math.max(8, (save / most) * 100)}%` }} />
                </span>
                <span className={r.saveFoot}>
                  <Struck n={o.full} /> <span className={r.nowSmall}>{usd(o.launch)}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      <p className={r.note}>
        <i className="ph ph-clock" aria-hidden="true" /> Launch prices end Christmas Eve.
      </p>
      {/* PROTOTYPE, round 9: a routing point to the impact section (`cues`) */}
      <ImpactCue where="rider" />
    </Frame>
  );
}

/* 4. What you get: a compact what's-included matrix; each column head is a link */

const MATRIX: { icon: string; text: string; has: Record<OfferKey, string | boolean> }[] = [
  { icon: "ticket", text: "The party and countdown", has: { stayAndPlay: true, solo: true, vip: true, ga: true } },
  { icon: "champagne", text: "Midnight toast", has: { stayAndPlay: true, solo: true, vip: true, ga: true } },
  { icon: "car", text: "Parking", has: { stayAndPlay: true, solo: true, vip: true, ga: true } },
  { icon: "fork-knife", text: "Unlimited food", has: { stayAndPlay: true, solo: true, vip: true, ga: false } },
  { icon: "martini", text: "Drink tickets", has: { stayAndPlay: "4", solo: "2", vip: "2", ga: false } },
  { icon: "crown", text: "VIP area", has: { stayAndPlay: true, solo: true, vip: true, ga: false } },
  { icon: "bed", text: "Hotel upstairs", has: { stayAndPlay: true, solo: true, vip: false, ga: false } },
  { icon: "coffee", text: "Breakfast", has: { stayAndPlay: true, solo: true, vip: false, ga: false } },
];

const COL: Record<OfferKey, string> = { stayAndPlay: "For two", solo: "Solo", vip: "VIP", ga: "GA" };

function WhatYouGet() {
  return (
    <Frame overline="Side by side" title="What you get">
      <table className={r.matrix}>
        <thead>
          <tr>
            <th scope="col">
              <span className={r.srOnly}>Included</span>
            </th>
            {ORDER.map((key) => (
              <th key={key} scope="col" className={TONE[key]}>
                <a href={TO_TICKETS} className={r.colHead}>
                  <span>{COL[key]}</span>
                  <span className={r.colPrice}>{usd(OFFERS[key].launch)}</span>
                </a>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {MATRIX.map((row) => (
            <tr key={row.text}>
              <th scope="row">
                <i className={`ph ph-${row.icon}`} aria-hidden="true" /> {row.text}
              </th>
              {ORDER.map((key) => {
                const v = row.has[key];
                return (
                  <td key={key} className={TONE[key]}>
                    {v === true ? (
                      <i className={`ph ph-check ${r.yes}`} aria-label="Included" />
                    ) : v === false ? (
                      <span className={r.no} aria-label="Not included">
                        ·
                      </span>
                    ) : (
                      <span className={r.count}>{v}</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className={r.note}>General admission: food and drinks pay as you go, cards OK.</p>
    </Frame>
  );
}

/* 5. Ticket ladder: the most complete night on top, lit; each rung down says what it drops */

const RUNG: Record<OfferKey, string> = {
  stayAndPlay: "Everything, for two",
  solo: "Everything, for one",
  vip: "No Hotel or breakfast",
  ga: "Food and drinks pay as you go",
};

function Ladder() {
  return (
    <Frame overline="Start at the top" title="Pick your rung">
      <ol className={r.ladder}>
        {ORDER.map((key, i) => {
          const o = OFFERS[key];
          return (
            <li key={key} style={{ ["--step" as string]: i }}>
              <a href={TO_TICKETS} className={`${r.item} ${r.rung} ${TONE[key]} ${i === 0 ? r.rungTop : ""}`}>
                <span className={r.rungIcon} aria-hidden="true">
                  <i className={`ph ph-${ICON[key]}`} />
                </span>
                <span className={r.rungText}>
                  <strong>{NAME[key]}</strong>
                  <span className={r.sub}>{RUNG[key]}</span>
                </span>
                <span className={r.priceCol}>
                  <Struck n={o.full} />
                  <span className={r.now}>{usd(o.launch)}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </Frame>
  );
}
