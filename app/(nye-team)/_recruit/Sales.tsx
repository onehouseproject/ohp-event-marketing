"use client";

import { useState, useSyncExternalStore } from "react";
import { LAUNCH, OFFERS, usd } from "../../(nye)/event";
import { Icon, Photo, photos, Title, Steps, Reveal, gala } from "./shared";

// The phone team page's body (Phone Sales A): the package, a sample call, the commission
// calculator, how to start and the Top Seller Prize. Ported from the round 5 prototype.

const end = Date.parse(LAUNCH.endsAt);
function subscribe(notify: () => void) {
  const remaining = end - Date.now();
  if (remaining <= 0) return () => {};
  let timer: ReturnType<typeof setTimeout>;
  function schedule() {
    const delay = end - Date.now();
    if (delay <= 0) notify();
    else timer = setTimeout(schedule, Math.min(delay, 2147483647));
  }
  schedule();
  document.addEventListener("visibilitychange", notify);
  return () => {
    clearTimeout(timer);
    document.removeEventListener("visibilitychange", notify);
  };
}
const launchActive = () => Date.now() < end;
const unknown = () => null;
function Product() {
  const launch = useSyncExternalStore<boolean | null>(
    subscribe,
    launchActive,
    unknown,
  );
  const { stayAndPlay, solo, vip, ga } = OFFERS;
  const pkg = launch ? stayAndPlay.launch : stayAndPlay.final;
  const extra = stayAndPlay.launch - 2 * vip.launch;
  const price = launch === null || pkg === null ? "…" : usd(pkg);
  return (
    <section className="product columns">
      <div>
        <Title icon="ticket" label="What you’ll sell">
          Stay &amp; Play for Two
        </Title>
        <div className="panel package">
          <div className="triptych">
            <Photo src={photos.toast} alt="Guests raising a midnight toast" />
            <Photo src={photos.room} alt="A hotel room upstairs" />
            <Photo src={photos.breakfast} alt="Breakfast for two" />
          </div>
          <div className="package-price">
            <strong>{price}</strong>
            <div>
              <b>2 VIP tickets + room</b>
              <p>
                {launch
                  ? "Room adds just " + usd(extra)
                  : "Breakfast for two included"}
              </p>
            </div>
          </div>
          <Reveal title="What’s included & other prices">
            <p>
              Unlimited food, two drinks each, VIP access, games, midnight
              toast, parking and breakfast for two.
            </p>
            {launch !== null && (
              <ul className="amounts">
                {[ga, vip, solo].map((item) => {
                  const cost = launch ? item.launch : item.final;
                  return cost === null ? null : (
                    <li key={item.key}>
                      {item.name}
                      <b>{usd(cost)}</b>
                    </li>
                  );
                })}
              </ul>
            )}
            <a href={gala}>
              Explore the gala <Icon name="arrow-up-right" />
            </a>
          </Reveal>
        </div>
      </div>
      <div className="script">
        <Title icon="phone-call" label="Sample call">
          What do I say?
        </Title>
        <div className="bubble">
          “Hi, it’s <span className="fill-in">your name</span> with One House
          Project. Any plans for New Year’s Eve?”
        </div>
        <div className="bubble reply">“What’s happening?”</div>
        <Reveal title="Try the next line">
          <div className="bubble">
            “Our New Year’s Eve Gala at Hilton Garden Inn Huntsville South
            includes two VIP tickets and a room for {price}.{" "}
            {launch && (
              <>That’s just {usd(extra)} more than two VIP tickets. </>
            )}
            Want to hear what’s included?”
          </div>
          <p>Gala proceeds help build workforce housing in Huntsville.</p>
        </Reveal>
      </div>
    </section>
  );
}

const rates = [
  { start: 0, limit: 5, rate: 50, label: "1–5" },
  { start: 5, limit: 5, rate: 75, label: "6–10" },
  { start: 10, limit: 40, rate: 100, label: "11+" },
];
function Earnings() {
  const [n, setN] = useState(25);
  const amounts = rates.map((r) => ({
    ...r,
    count: Math.min(r.limit, Math.max(0, n - r.start)),
  }));
  const total = amounts.reduce((sum, r) => sum + r.count * r.rate, 0);
  return (
    <div id="earnings" className="panel calculator">
      <div className="math">
        <div className="goal">
          <label htmlFor="goal">
            {n} {n === 1 ? "sale" : "sales"}
          </label>
          <input
            id="goal"
            type="range"
            min={0}
            max={50}
            value={n}
            onChange={(e) => setN(+e.target.value)}
          />
          <div className="presets">
            {[5, 10, 25].map((x) => (
              <button
                key={x}
                type="button"
                aria-label={x + " sales"}
                aria-pressed={x === n}
                onClick={() => setN(x)}
              >
                {x} sales
              </button>
            ))}
          </div>
        </div>
        <div className="result" aria-live="polite">
          <strong>{usd(total)}</strong>
          <span>Guaranteed commission</span>
          <a href="#prize">
            <Icon name="trophy" />
            {n < 10
              ? 10 -
                n +
                " more " +
                (n === 9 ? "sale" : "sales") +
                " for prize eligibility"
              : "Top Seller Prize rules"}
          </a>
        </div>
      </div>
      <div className="rates">
        {rates.map((r) => (
          <div
            key={r.start}
            className={n > r.start && n <= r.start + r.limit ? "lit" : ""}
          >
            <span>Sales {r.label}</span>
            <b>{usd(r.rate)}</b> each
          </div>
        ))}
      </div>
      <Reveal title="Pay breakdown">
        <ul className="amounts">
          {amounts.map((r) => (
            <li key={r.start}>
              {r.count} × {usd(r.rate)}
              <b>{usd(r.count * r.rate)}</b>
            </li>
          ))}
          <li>
            Total commission<b>{usd(total)}</b>
          </li>
        </ul>
        <p>
          Each qualifying ticket or package counts once. Rates increase only on
          later sales. We exclude refunds and partner codes. The prize is
          separate.
        </p>
      </Reveal>
    </div>
  );
}

function Prize() {
  return (
    <section id="prize" className="columns" tabIndex={-1}>
      <div>
        <Title icon="trophy" label="Top Seller Prize">
          Compete for up to <em>$2,500.</em>
        </Title>
        <p>Finish first with 10+ qualifying sales by noon CT, Dec 31.</p>
      </div>
      <div className="panel funding">
        <div className="tiers">
          <div>
            <b>$1,500</b>
            <span>At $1,500 net</span>
          </div>
          <Icon name="arrow-right" />
          <div>
            <b>$2,500</b>
            <span>At $7,500 net</span>
          </div>
        </div>
        <p>No prize below $1,500 in net ticket proceeds.</p>
        <Reveal title="Prize rules">
          <p>
            We pay one funded prize by Jan 8, 2027. Higher ticket revenue after
            discounts and refunds breaks a tie. Still tied? The leaders split
            the prize equally.
          </p>
          <p>
            We subtract discounts, refunds, event expenses, taxes, reserves,
            referral rewards and commissions from pre-event ticket revenue.
            Event-night sales and donations are excluded.
          </p>
          <p>
            Our goal of 210 paid tickets across all channels is an estimate.
            Only net proceeds determine the prize. A package for two counts as
            two tickets toward that goal and one sale for you.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default function Sales() {
  return (
    <>
      <Product />
      <section>
        <Title icon="sliders-horizontal" label="Commission calculator">
          What could you earn?
        </Title>
        <Earnings />
      </section>
      <section className="work">
        <Title icon="phone-call" label="Getting started">
          Your first sale earns <em>$50.</em>
        </Title>
        <Steps
          steps={[
            ["facebook-logo", "Get leads", "Join the Facebook group."],
            ["phone", "Make calls", "Call leads or friends."],
            ["link", "Get credit", "Text your link."],
            ["wallet", "Collect cash", "Dec 31, 5–7 PM CT. No ticket needed."],
          ]}
        />
        <p className="note">
          <Icon name="map-pin" /> Hilton Garden Inn Huntsville South
        </p>
      </section>
      <Prize />
    </>
  );
}
