import { GIVEAWAY } from "../event";
import { Cause } from "../_components/Cause";
import { Closing } from "../_components/Closing";
import { GiveawaySplash } from "../_components/giveaway/GiveawaySplash";
import { GivebutterCheckout } from "../_components/givebutter";
import { Hero } from "../_components/Hero";
import { Questions } from "../_components/Questions";
import { RunOfShow } from "../_components/RunOfShow";
import { TicketTable } from "../_components/TicketTable";
import { VenueSection } from "../_components/Venue";
import { DrawingSignUp, Prizes } from "../_components/prizes/Prizes";
import { Hooks } from "../_components/hooks/Hooks";
import { LaunchBanner } from "../_components/countdown/LaunchBanner";
import s from "./page.module.css";

// The page's order (round 4 pick, "Ad hooks strip"): the hero, the ad's hooks as tiles, then the
// tickets and the prizes, the schedule, the location, why it matters, the questions, the drawing's
// free sign-up and the closing. The sign-up sits after why it matters, so the cause stands
// between the tickets and the drawing and the drawing never reads as a fourth ticket (owner,
// 2026-12-11). `GIVEAWAY.onPage: false` takes the prizes, the sign-up and the pop-up off in one
// change.
export default function NyePage() {
  return (
    <main className={s.page}>
      <LaunchBanner />
      <Hero />
      <Hooks />
      <TicketTable />
      {GIVEAWAY.onPage ? <Prizes /> : null}
      <RunOfShow />
      <VenueSection />
      <Cause />
      <Questions />
      {GIVEAWAY.onPage ? <DrawingSignUp /> : null}
      <Closing />
      <GivebutterCheckout />
      {GIVEAWAY.onPage ? <GiveawaySplash /> : null}
    </main>
  );
}
