"use client";

import { useId, useState } from "react";
import { AutoEntryFine } from "./Fine";
import { BEACH_COPY, KITCHEN_COPY } from "./copy";
import { BEACH, KITCHEN, Thumb } from "./media";
import s from "./extras.module.css";

// PROTOTYPE, round 3, extras option 1. Two photo tiles under the hero's button: what every ticket
// already carries (a drawing entry) and what's up for bid on the night. A tile opens its details
// in place, so nobody leaves the offer to read them; there is no Enter button here (owner).

type Key = "kitchen" | "beach";

export function HeroTiles() {
  const [open, setOpen] = useState<Key | null>(null);
  const id = useId();
  const toggle = (key: Key) => setOpen(open === key ? null : key);

  const tiles: { key: Key; tone: string; img: typeof KITCHEN; tag: string; title: string }[] = [
    { key: "kitchen", tone: "tone-gold", img: KITCHEN, tag: "With every ticket", title: KITCHEN_COPY.withTicket },
    { key: "beach", tone: "tone-orange", img: BEACH, tag: "Up for bid at the gala", title: BEACH_COPY.title },
  ];

  return (
    <div className={s.tilesWrap}>
      <p className={`overline ${s.tilesHead}`}>Also on the night</p>
      <div className={s.tiles}>
        {tiles.map((tile) => (
          <button
            key={tile.key}
            type="button"
            className={`${s.tile} ${tile.tone} ${open === tile.key ? s.tileOn : ""}`}
            aria-expanded={open === tile.key}
            aria-controls={`${id}-${tile.key}`}
            onClick={() => toggle(tile.key)}
          >
            <Thumb img={tile.img} className={s.tileThumb} />
            <span className={s.tileText}>
              <span className={s.tileTag}>{tile.tag}</span>
              <strong>{tile.title}</strong>
            </span>
            <i className={`ph ph-caret-${open === tile.key ? "up" : "down"} ${s.tileCaret}`} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div id={`${id}-kitchen`} hidden={open !== "kitchen"} className={`${s.tilePanel} tone-gold`}>
        <p className={s.tilePanelLead}>
          <strong>{KITCHEN_COPY.auto}</strong> {KITCHEN_COPY.from} {KITCHEN_COPY.announced}
        </p>
        <ul className={s.factRow}>
          {KITCHEN_COPY.facts.map(([icon, text]) => (
            <li key={text}>
              <i className={`ph ph-${icon}`} aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </div>
      <div id={`${id}-beach`} hidden={open !== "beach"} className={`${s.tilePanel} tone-orange`}>
        <p className={s.tilePanelLead}>
          <strong>{BEACH_COPY.line}</strong> {BEACH_COPY.howToBid.split(". ")[0]}.
        </p>
        <ul className={s.factRow}>
          {BEACH_COPY.facts.slice(0, 3).map(([icon, text]) => (
            <li key={text}>
              <i className={`ph ph-${icon}`} aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
        <a href="#auction" className={s.textLink}>
          See the house <i className="ph ph-arrow-down" aria-hidden="true" />
        </a>
      </div>
      <AutoEntryFine />
    </div>
  );
}
