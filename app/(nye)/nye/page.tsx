import { Suspense, type ReactNode } from "react";
import { GIVEAWAY } from "../event";
import { Cause } from "../_components/Cause";
import { Closing } from "../_components/Closing";
import { GiveawaySplash, SplashHeroNote } from "../_components/giveaway/GiveawaySplash";
import { GivebutterCheckout } from "../_components/givebutter";
import { Hero } from "../_components/Hero";
import { Questions } from "../_components/Questions";
import { RunOfShow } from "../_components/RunOfShow";
import { StickyBar } from "../_components/StickyBar";
import { TicketTable } from "../_components/TicketTable";
import { VenueSection } from "../_components/Venue";
import { ExtrasSlot } from "../_prototype/extras/ExtrasSlot";
import { HashScroll } from "../_prototype/HashScroll";
import { MoreAboutTheNight } from "../_prototype/order/Fold";
import { Hooks } from "../_prototype/order/Hooks";
import { ORDERS, type SectionKey } from "../_prototype/order/order";
import { PrototypeBar } from "../_prototype/PrototypeBar";
import { setVariants } from "../_prototype/server";
import { TimerSlot } from "../_prototype/timer/TimerSlot";
import { VariantProvider } from "../_prototype/VariantContext";
import { parseVariants } from "../_prototype/variants";
import s from "./page.module.css";

// The free kitchen design drawing sits after the cause, so the cause stands between the tickets
// and the drawing and the drawing never reads as a fourth ticket (owner, 2026-12-11).
// `GIVEAWAY.onPage: false` takes the hero line, the section and the pop-up off in one change.
//
// PROTOTYPE (2026-12-17, round 3): the page reads four option params (see
// _prototype/variants.ts). `order` picks the section order and the hero's layout
// (_prototype/order/order.ts); the drawing's free sign-up stays after the tickets and the
// questions in every order (owner).
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default function NyePage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense>
      <NyeBody searchParams={searchParams} />
    </Suspense>
  );
}

async function NyeBody({ searchParams }: { searchParams: SearchParams }) {
  const variants = parseVariants(await searchParams);
  setVariants(variants);

  const order = ORDERS[variants.order];
  const hero = <Hero offerNote={GIVEAWAY.onPage ? <SplashHeroNote /> : null} layout={order.hero} />;

  const build: Record<SectionKey, () => ReactNode> = {
    hero: () => hero,
    hooks: () => <Hooks />,
    show: () => <RunOfShow />,
    venue: () => <VenueSection />,
    tickets: () => <TicketTable />,
    extras: () => (GIVEAWAY.onPage ? <ExtrasSlot where="section" /> : null),
    cause: () => <Cause />,
    questions: () => <Questions />,
    more: () => (
      <MoreAboutTheNight
        folds={[
          { icon: "clock", title: "The night, hour by hour", hint: "From the doors at 8 to the toast at midnight", body: <RunOfShow /> },
          { icon: "buildings", title: "The hotel and your room", hint: "Hilton Garden Inn Huntsville South", body: <VenueSection /> },
          { icon: "heart", title: "Where the money goes", hint: "36 new beds for Huntsville", body: <Cause /> },
        ]}
      />
    ),
    drawing: () => (GIVEAWAY.onPage ? <ExtrasSlot where="bottom" /> : null),
    closing: () => <Closing />,
  };

  return (
    <VariantProvider variants={variants}>
      <main className={s.page}>
        <TimerSlot where="top" />
        <ExtrasSlot where="top" />
        <StickyBar />
        {order.sections.map((key) => (
          <div key={key} className={s.slot} data-section={key}>
            {build[key]()}
          </div>
        ))}
        <GivebutterCheckout />
        {GIVEAWAY.onPage ? <GiveawaySplash /> : null}
        <HashScroll />
      </main>
      <Suspense>
        <PrototypeBar />
      </Suspense>
    </VariantProvider>
  );
}
