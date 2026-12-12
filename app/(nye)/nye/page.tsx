import { GIVEAWAY } from "../event";
import { Cause } from "../_components/Cause";
import { Closing } from "../_components/Closing";
import { Drawing } from "../_components/Drawing";
import { GiveawaySplash, SplashHeroNote } from "../_components/giveaway/GiveawaySplash";
import { GivebutterCheckout } from "../_components/givebutter";
import { Hero } from "../_components/Hero";
import { Questions } from "../_components/Questions";
import { RunOfShow } from "../_components/RunOfShow";
import { StickyBar } from "../_components/StickyBar";
import { TicketTable } from "../_components/TicketTable";
import { VenueSection } from "../_components/Venue";
import s from "./page.module.css";

// The free kitchen design drawing sits after the cause, so the cause stands between the tickets
// and the drawing and the drawing never reads as a fourth ticket (owner, 2026-12-11).
// `GIVEAWAY.onPage: false` takes the hero line, the section and the pop-up off in one change.
export default function NyePage() {
  return (
    <main className={s.page}>
      <StickyBar />
      <Hero offerNote={GIVEAWAY.onPage ? <SplashHeroNote /> : null} />
      <RunOfShow />
      <VenueSection />
      <TicketTable />
      <Cause />
      {GIVEAWAY.onPage ? <Drawing /> : null}
      <Questions />
      <Closing />
      <GivebutterCheckout />
      {GIVEAWAY.onPage ? <GiveawaySplash /> : null}
    </main>
  );
}
