"use client";

import { useState } from "react";
import { usd } from "../../(nye)/event";
import { PARTNER } from "../recruit";
import { Icon, Photo, photos, Title, Steps, Reveal, exampleCode } from "./shared";

// The partner page's body (Community Partners C): the reward ladder with its Free tickets / Cash
// preview, how sharing works and a sample post. Ported from the round 5 prototype. The toggle
// only previews the two rewards; the signup form records the partner's choice.

/** How each step of `PARTNER.ladder` looks. Same order as the ladder. */
const looks = [
  { name: "General admission", detail: "1 gala ticket", icon: "ticket", photo: photos.dance },
  { name: "VIP", detail: "1 VIP ticket", icon: "crown", photo: photos.bar },
  { name: "VIP for two", detail: "2 VIP tickets", icon: "users", photo: photos.toast },
  { name: "Stay & Play for Two", detail: "2 VIP tickets + room", icon: "bed", photo: photos.room },
];

const milestones = PARTNER.ladder.map((step, i) => ({ sales: step.sales, ...looks[i] }));

function Reward({ reward, cash }: { reward: (typeof milestones)[number]; cash: boolean }) {
  return (
    <div className="panel reward">
      <Photo src={reward.photo} />
      <div>
        <Icon name={reward.icon} />
        <div>
          <b>{reward.name}</b>
          <p>{reward.detail}</p>
        </div>
        {cash && <strong className="cash-total">{usd(reward.sales * PARTNER.cashPerSale)}</strong>}
      </div>
    </div>
  );
}

function Rewards() {
  const [cash, setCash] = useState(false);
  return (
    <section className="rewards">
      <Title icon="gift" label="Partner rewards">
        What will you earn?
      </Title>
      <div role="group" className="reward-toggle" aria-label="Preview rewards">
        <button type="button" aria-pressed={!cash} onClick={() => setCash(false)}>
          <Icon name="ticket" />
          Free tickets
        </button>
        <button type="button" aria-pressed={cash} onClick={() => setCash(true)}>
          <Icon name="wallet" />
          Cash
        </button>
      </div>
      <div className="ladder" aria-live="polite" aria-atomic>
        {milestones.map((item) => (
          <div key={item.sales}>
            <div className="stop">
              <b>{item.sales}</b> sales
            </div>
            <Reward reward={item} cash={cash} />
          </div>
        ))}
      </div>
      <div className="terms">
        <p>
          {cash
            ? `${usd(PARTNER.cashPerSale)} per sale, starting with your first.`
            : "You get your highest reward only."}
        </p>
        <Reveal title="Tickets Dec 30 · Cash by Jan 2">
          <p>
            Ticket rewards count through 6 PM CT on Dec 30. We’ll email your ticket or package
            confirmation by 9 PM CT that night. We confirm availability at signup.
          </p>
          <p>
            Cash counts through the close of ticket sales. We’ll check refunds and send payment by
            Jan 2, 2027.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const frames = [
  [photos.carpet, "Red carpet"],
  [photos.dance, "Dance floor"],
  [photos.toast, "Midnight toast"],
] as const;

function Post() {
  const [index, setIndex] = useState(0);
  return (
    <div className="panel sample">
      <div className="post-head">
        <Icon name="user-circle" />
        <b>Sample post</b>
      </div>
      <Photo src={frames[index][0]} alt={frames[index][1]} />
      <div className="thumbs" role="group" aria-label="Preview another photo">
        {frames.map(([src, title], i) => (
          <button key={title} type="button" aria-pressed={i === index} aria-label={title} onClick={() => setIndex(i)}>
            <Photo src={src} />
          </button>
        ))}
      </div>
      <p>
        Heading to the New Year’s Eve Gala in Huntsville? Use <b>{exampleCode}</b> for $
        {PARTNER.discount.amount} off each ticket or package. I earn a reward.
      </p>
    </div>
  );
}

export default function Partners() {
  return (
    <>
      <Rewards />
      <section className="sharing columns">
        <div>
          <Title icon="share-network" label="How it works">
            Share the night.
          </Title>
          <Steps
            steps={[
              ["tag", "Get your code", "Choose tickets or cash."],
              ["paper-plane-tilt", "Share the link", "Mention your code and reward."],
              ["wallet", "Earn tickets or cash", "Friends use your code at checkout."],
            ]}
          />
        </div>
        <Post />
      </section>
    </>
  );
}
