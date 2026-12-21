"use client";

import Image from "next/image";
import { useRef } from "react";
import glyph from "../../(nye)/_assets/symbol-neon-outline.svg";
import logo from "../../(nye)/_assets/ohp-logo-white.svg";
import { PARTNER } from "../recruit";
import { Icon, Photo, photos, Reveal, gala, exampleCode, type Audience } from "./shared";
import Partners from "./Partners";
import Sales from "./Sales";
import SignupForm, { action } from "./SignupForm";
import "./base.css";
import "./recruit.css";

// One recruitment page: Phone Sales A (/nye/sales) or Community Partners C (/nye/partners),
// ported from Codex's round 5 prototype (app/(nye)/nye/prototype/_round5/RoundFive.tsx). The
// class names `sales-a` and `partners-c` keep the prototype's styles for the chosen layouts.

const layout = { sales: "sales-a", partners: "partners-c" } as const;

function Ticket({ audience }: { audience: Audience }) {
  const partner = audience === "partners";
  return (
    <div className="ticket">
      <Photo src={partner ? photos.toast : photos.dance} eager />
      <div className="stub">
        <div className="date">
          <span className="eyebrow">Dec</span>
          <strong>31</strong>
        </div>
        <div>
          <b>New Year’s Eve Gala</b>
          <p>Huntsville, AL · 2026 · 21+</p>
        </div>
        <Icon name="ticket" />
      </div>
      {partner && (
        <div className="coupon">
          <span>Example code</span>
          <b>{exampleCode}</b>
          <strong>${PARTNER.discount.amount} off</strong>
        </div>
      )}
    </div>
  );
}

function Pitch({ audience }: { audience: Audience }) {
  if (audience === "sales")
    return (
      <>
        <h1 className="display-l">
          Earn <em>$50 to $100</em>
          <br /> per sale.
        </h1>
        <p className="lead">Sell New Year’s Eve Gala tickets by phone. We provide leads.</p>
        <div className="benefits">
          <span>
            <Icon name="wallet" />
            Cash pickup Dec 31
          </span>
          <span>
            <Icon name="hand-heart" />
            Help house Huntsville workers
          </span>
        </div>
      </>
    );
  const [first, , , last] = PARTNER.ladder;
  return (
    <>
      <h1 className="display-l">
        Give friends ${PARTNER.discount.amount} off.
        <br />
        <em>Earn your way in.</em>
      </h1>
      <p className="lead">
        Earn a <b>free ticket</b> at {first.sales} sales, VIP for two with a room at {last.sales}.
      </p>
    </>
  );
}

function Questions({ partner }: { partner: boolean }) {
  return (
    <section className="faq">
      <h2 className="h2">Good to know</h2>
      <div>
        <Reveal title="What counts as a sale?">
          <p>
            Each paid ticket or package counts once. Two individual tickets count as two sales. One
            Stay &amp; Play for Two package counts as one. Together, they count as three.
          </p>
          <p>Room-only purchases, donations, free tickets, cancellations and refunds don’t count.</p>
        </Reveal>
        {partner ? (
          <>
            <Reveal title="How does the discount work?">
              <p>
                Enter the code at Givebutter checkout before paying. Two individual tickets save $50.
                One package for two saves $25. A hotel room bought alone isn’t discounted. Discounts
                can’t be combined.
              </p>
            </Reveal>
            <Reveal title="Which referrals count?">
              <p>
                Only new purchases by others using your code qualify. Each sale credits one person.
                Mention your reward whenever you share your code.
              </p>
            </Reveal>
            <Reveal title="Can I earn both?">
              <p>
                Choose one before sharing. Cash pays $20 per qualifying sale. On the ticket track, 3
                sales earn GA, 5 upgrade you to VIP, 10 earn two VIP tickets and 15 add a hotel room.
                Each upgrade replaces the previous reward.
              </p>
            </Reveal>
          </>
        ) : (
          <>
            <Reveal title="Who can I call?">
              <p>
                Call leads from our Facebook group or people you know. Respect requests to stop
                calling and keep guest details private.
              </p>
            </Reveal>
            <Reveal title="Which sales qualify?">
              <p>
                Paid phone sales through noon CT on Dec 31 qualify when the buyer checks out through
                your personal link. Purchases using a partner code credit the partner and earn no
                phone commission. We remove refunds and recalculate your total before payment.
              </p>
            </Reveal>
            <Reveal title="Can I discount tickets?">
              <p>
                Check limits in the Facebook group. Send Erin Barnes or Canyon Browning the ticket
                type, quantity and proposed price in the group or by direct message. Wait for approval
                before quoting it. Discounts can’t be combined.
              </p>
            </Reveal>
            <Reveal title="When’s payday?">
              <p>
                We’ll verify sales and refunds and send you a private total. Pick up cash at Hilton
                Garden Inn Huntsville South on Dec 31, 5–7 PM CT. No ticket needed. Contact Erin if you
                can’t make pickup.
              </p>
              <p>Any funded prize is paid separately by Jan 8, 2027.</p>
            </Reveal>
          </>
        )}
      </div>
    </section>
  );
}

export default function Recruit({ audience }: { audience: Audience }) {
  const partner = audience === "partners";
  const dialog = useRef<HTMLDialogElement>(null);
  const open = (
    <button
      type="button"
      className="btn btn-primary"
      aria-haspopup="dialog"
      onClick={() => dialog.current?.showModal()}
    >
      {action[audience]}
      <Icon name="arrow-right" />
    </button>
  );
  return (
    <div className="incentive-preview">
      <div className={`invitation round-five ${layout[audience]}`}>
        <header>
          <div className="brand">
            <Image src={glyph} alt="" unoptimized />
            <span className="neon-sign tone-pink is-flicker">nye gala</span>
          </div>
          <div className="presenter">
            <span className="overline">Presented by</span>
            <Image src={logo} alt="One House Project" unoptimized />
          </div>
        </header>
        <main>
          <div className="hero">
            <div className="pitch">
              <div className="eyebrow">{partner ? "Community partners" : "Phone sales team"}</div>
              <Pitch audience={audience} />
              <div className="hero-actions">{open}</div>
            </div>
            <Ticket audience={audience} />
          </div>
          {partner ? <Partners /> : <Sales />}
          <section className="join">
            <Photo
              src={partner ? photos.hall : photos.carpet}
              alt={partner ? "The gala ballroom" : "Red carpet at the hotel entrance"}
            />
            <div>
              <h2 className="display-s">{partner ? "Ready to share?" : "Ready to call?"}</h2>
              <a href={gala}>
                View the gala <Icon name="arrow-up-right" />
              </a>
              <div>{open}</div>
            </div>
          </section>
          <Questions partner={partner} />
          <dialog className="popup" ref={dialog} aria-label={partner ? "Get your code" : action.sales}>
            <button
              className="dismiss"
              type="button"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
            >
              <Icon name="x" />
            </button>
            <div className="eyebrow">New Year’s Eve Gala</div>
            <SignupForm audience={audience} />
          </dialog>
        </main>
        <footer>
          <a href={gala + "#impact"}>
            <Icon name="house-line" /> Our Huntsville housing plan <Icon name="arrow-up-right" />
          </a>
          <p className="caption">
            Hilton Garden Inn Huntsville South · Dec 31, 2026 · 21+
            <br />
            Illustrative event photos.
          </p>
        </footer>
      </div>
    </div>
  );
}
