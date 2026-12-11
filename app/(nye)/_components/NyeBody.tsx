import { GIVEAWAY } from "../event";
import s from "../nye/page.module.css";
import { Cause } from "./Cause";
import { Closing } from "./Closing";
import { Drawing } from "./Drawing";
import { GiveawaySplash, SplashHeroNote } from "./giveaway/GiveawaySplash";
import { GivebutterCheckout } from "./givebutter";
import { Hero } from "./Hero";
import { Questions } from "./Questions";
import { RECOMMENDED, type PageOptions } from "./review/options";
import { RunOfShow } from "./RunOfShow";
import { StickyBar } from "./StickyBar";
import { TicketTable } from "./TicketTable";
import { VenueSection } from "./Venue";

/**
 * The NYE Event Page, section by section. `/nye` renders the recommended version; the review
 * prototype at `/nye/review` passes the owner's picks. `simulate` keeps the entry form from
 * sending entries. PROTOTYPE (2026-12-11): once the owner approves, the picks become fixed,
 * `options` and `simulate` go, and this moves back into `nye/page.tsx`.
 */
export function NyeBody({
  options = RECOMMENDED,
  simulate = false,
}: {
  options?: PageOptions;
  simulate?: boolean;
}) {
  const drawingAt = GIVEAWAY.onPage ? options.drawingAt : null;
  const drawing = <Drawing look={options.drawingLook} />;
  const heroPhoto =
    options.stage === "redCarpet" || options.stage === "danceFloor" ? options.stage : undefined;

  return (
    <main className={s.page}>
      <StickyBar />
      <Hero
        stage={options.stage}
        ribbon={GIVEAWAY.onPage && options.heroPrize === "ribbon"}
        offerNote={GIVEAWAY.onPage && options.heroPrize === "line" ? <SplashHeroNote /> : null}
      />
      <RunOfShow heroPhoto={heroPhoto} chips={options.chips} />
      {drawingAt === "afterRunOfShow" ? drawing : null}
      <VenueSection />
      <TicketTable chips={options.chips} />
      <Cause />
      {drawingAt === "afterCause" ? drawing : null}
      <Questions />
      {drawingAt === "beforeClosing" ? drawing : null}
      <Closing />
      <GivebutterCheckout />
      {GIVEAWAY.onPage ? (
        <GiveawaySplash autoOpen={options.popup === "auto"} simulate={simulate} />
      ) : null}
    </main>
  );
}
