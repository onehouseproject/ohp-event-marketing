// PROTOTYPE, round 4 tickets option 3: "One itemized bill". All four tickets on one long receipt,
// like a bill with four courses: each ticket's lines with dotted leaders, then its full price
// struck beside your price and its own button. The rider's receipt language, read top to bottom.
import { Fragment } from "react";
import { Claim, OFFERS, ORDER, PartNote, PartPrice, partIcon, partsOf, Tip, TONE, usd } from "../math/parts";
import s from "./Bill.module.css";

export function OneBill() {
  return (
    <div className={s.paper}>
      <p className={s.top}>
        <span className="overline">New Year&apos;s Eve Gala · Dec 31</span>
        <span className={s.topTitle}>Pick your tickets</span>
      </p>
      {ORDER.map((key, n) => {
        const o = OFFERS[key];
        return (
          <Fragment key={key}>
            {n > 0 ? <hr className={s.cut} /> : null}
            <section className={`${s.block} ${TONE[key]}`} aria-label={o.name}>
              <div className={s.blockHead}>
                <span className={s.name}>
                  <span className={s.nameText}>{o.name}</span>
                  <span className={s.per}>{o.per}</span>
                </span>
                <span className={s.action}>
                  <Claim offer={key} primary={key === "stayAndPlay"} size="sm" />
                </span>
              </div>
              <ul className={s.lines}>
                {partsOf(o).map((part, i) => (
                  <li key={i}>
                    <Tip align="start" note={<PartNote offer={key} part={part} />}>
                      <span className={s.lineName}>
                        <i className={`ph ph-${partIcon(key, part)}`} aria-hidden="true" />
                        {part.label}
                        <i className={`ph ph-info ${s.info}`} aria-hidden="true" />
                      </span>
                    </Tip>
                    <span className={s.leader} aria-hidden="true" />
                    <PartPrice part={part} />
                  </li>
                ))}
              </ul>
              <p className={s.subtotal}>
                <span className={s.subLabel}>Full price</span>
                <s>{usd(o.full)}</s>
                <span className={s.subLabel}>Your price</span>
                <span className={`${s.yours} ${key === "stayAndPlay" ? s.yoursLead : ""}`}>{usd(o.launch)}</span>
              </p>
            </section>
          </Fragment>
        );
      })}
    </div>
  );
}
