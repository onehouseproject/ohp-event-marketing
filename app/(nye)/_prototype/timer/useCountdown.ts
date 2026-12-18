"use client";

// PROTOTYPE, round 2. The one clock every countdown bar reads, plus the price list the bars
// show. It ticks once a second on the client and is null on the server and the first client
// render, so the HTML matches on hydration.

import { useSyncExternalStore } from "react";
import { LAUNCH, OFFERS, type OfferKey, usd } from "../../event";

const END = new Date(LAUNCH.endsAt).getTime();

function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}

/** Whole seconds since the epoch: one stable value per second. */
const nowSeconds = () => Math.floor(Date.now() / 1000);
const serverSeconds = () => null;

export type Countdown = {
  ended: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  /** "7d 10h 18m 04s". */
  full: string;
  /** "7d 10h 18m", or "10h 18m 04s" in the last day. */
  short: string;
  /** Today's date in Central time, as "2026-12-17". */
  today: string;
  /** Seconds since the epoch, for anything that needs the time of day. */
  now: number;
};

export const pad = (n: number) => String(n).padStart(2, "0");

const CT_DATE = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Chicago",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** The countdown to `LAUNCH.endsAt`, or null until the client has mounted. */
export function useCountdown(): Countdown | null {
  const now = useSyncExternalStore(subscribe, nowSeconds, serverSeconds);
  if (now === null) return null;
  const total = Math.max(0, Math.floor(END / 1000) - now);
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return {
    ended: total === 0,
    days,
    hours,
    minutes,
    seconds,
    full: `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`,
    short: days > 0 ? `${days}d ${pad(hours)}h ${pad(minutes)}m` : `${hours}h ${pad(minutes)}m ${pad(seconds)}s`,
    today: CT_DATE.format(new Date(now * 1000)),
    now,
  };
}

/** The timer's accessible name, with the real end time. */
export const END_LABEL = `Launch prices end ${LAUNCH.lastDay} at 11:59 PM Central`;

/** What the server and the first render show, before the clock starts. */
export const UNTIL = `Launch prices through ${LAUNCH.lastDayShort}`;

/** The calm line once the launch is over. */
export const ENDED_LINE = "Launch prices have ended.";

/** "Full prices from Dec 25": the one place the page names when full prices start. */
export const FULL_FROM = `Full prices from ${LAUNCH.finalFrom}`;

/** Each ticket's full price against its launch price, for the bars that list them. */
export const PRICE_LIST: { key: OfferKey; name: string; per: string; full: string; now: string; note?: string }[] = (
  ["stayAndPlay", "solo", "vip", "ga"] as const
).map((key) => ({
  key,
  name: OFFERS[key].name,
  per: OFFERS[key].per,
  full: usd(OFFERS[key].full),
  now: usd(OFFERS[key].launch),
}));
