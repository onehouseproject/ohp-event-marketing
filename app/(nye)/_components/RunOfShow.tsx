import type { ReactNode } from "react";
import { PRICES, VSL } from "../event";
import { AuctionCard } from "./Auction";
import { HERO_STILL } from "./Hero";
import { PackageCard } from "./PackageCard";
import { VenueBanner, VenuePhoto } from "./Venue";
import s from "./RunOfShow.module.css";
import u from "./shared.module.css";

type Tag = "Stay & Play" | "VIP" | "Every ticket";

const TONE: Record<Tag, string> = {
  "Stay & Play": "tone-gold",
  VIP: "tone-pink",
  "Every ticket": "tone-blue",
};

/**
 * One stop on the timeline: when, what, which tickets include it, a picture beside it if there
 * is one, and a card under it if there is one.
 */
function Stop({
  time,
  title,
  tags,
  photo,
  below,
  children,
}: {
  time: string;
  title: string;
  tags: Tag[];
  photo?: ReactNode;
  below?: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className={`${s.stop} ${below ? s.stopWithBelow : ""}`}>
      <div className={s.stopText}>
        <span className={`eyebrow ${s.time}`}>{time}</span>
        <h3 className="h3">{title}</h3>
        <p>{children}</p>
        <div className={s.tags}>
          {tags.map((tag) => (
            <span key={tag} className={`badge ${TONE[tag]}`}>
              {tag}
            </span>
          ))}
        </div>
      </div>
      {photo}
      {below ? <div className={s.below}>{below}</div> : null}
    </li>
  );
}

/**
 * The night told by the clock. The venue opens it, and on a wide screen the package stays
 * beside it the whole way down. On a phone the package follows the timeline and the sticky bar
 * keeps the button in reach. No prize is a stop: the kitchen design drawing is free and has its
 * own section (owner, 2026-12-11). While the video is off the hero shows the dance floor, so
 * the DJ stop goes without its photo rather than repeat it.
 */
export function RunOfShow() {
  const heroShowsDanceFloor = !VSL.show && HERO_STILL === "danceFloor";
  return (
    <section className={s.show}>
      <div className={s.body}>
        <div className={s.main}>
          <p className="eyebrow">The run of show</p>
          <h2 className={`display-m ${u.h2}`}>One night, start to finish, under one roof</h2>
          <VenueBanner />
          <ol className={s.timeline}>
            <Stop
              time="From 3 PM"
              title="check in upstairs"
              tags={["Stay & Play"]}
              photo={<VenuePhoto which="room" sizes="320px" />}
            >
              Your room is booked for you. Park, drop your bags and get ready at the hotel.
            </Stop>
            <Stop
              time="8 PM"
              title="doors and the red carpet"
              tags={["Every ticket"]}
              photo={<VenuePhoto which="redCarpet" sizes="320px" />}
            >
              Take the elevator down. Dress up, walk the carpet and get the photo to prove it.
            </Stop>
            {/* The auction's lot may sit in a stop because it is won by bidding, not by chance.
                Say "bid on", never "win", and keep it apart from the kitchen design drawing
                (owner, 2026-12-14). The postcard under the text is the stop's picture. */}
            <Stop
              time="All night"
              title="auction, vendors and games"
              tags={["Every ticket", "VIP"]}
              below={<AuctionCard />}
            >
              Bid in the silent auction, browse the vendors and try the game tables with play
              chips, where the dealers teach you as you go. VIP guests get reserved seating.
            </Stop>
            <Stop
              time="All night"
              title="food, drinks and the dj"
              tags={["VIP", "Every ticket"]}
              photo={heroShowsDanceFloor ? undefined : <VenuePhoto which="danceFloor" sizes="320px" />}
            >
              VIP guests get unlimited food and 2 drink tickets each. General admission is pay as
              you go, and the bar takes cards. The music runs to the final countdown.
            </Stop>

            <Stop
              time="Midnight"
              title="the countdown"
              tags={["Every ticket"]}
              photo={<VenuePhoto which="toast" sizes="320px" />}
            >
              A midnight toast, on us, in a room full of people who came to celebrate and to give.
            </Stop>
            <Stop time="1 AM" title="the elevator home" tags={["Stay & Play"]}>
              No designated driver and no 1 AM ride home. Head upstairs whenever you&apos;re done.
            </Stop>
            <Stop
              time="New Year's morning"
              title="sleep in, then breakfast"
              tags={["Stay & Play"]}
              photo={<VenuePhoto which="breakfast" sizes="320px" />}
            >
              Nobody wakes you at 6. Breakfast for two is included at the hotel, and checkout is
              11 AM.
            </Stop>
          </ol>
          <div className={s.railMobile}>
            <PackageCard />
          </div>
        </div>

        <aside className={s.rail}>
          <p className={`h4 tone-gold ${s.railTitle}`}>stay &amp; play for two</p>
          <PackageCard compact />
          <a href="#tickets" className={u.textLink}>
            Just the party? Single tickets from {PRICES.generalAdmission}
          </a>
        </aside>
      </div>
    </section>
  );
}
