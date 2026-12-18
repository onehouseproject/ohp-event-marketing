import Image from "next/image";
import compassLockup from "../../_assets/compass-lockup-horizontal-light-gold.svg";
import { COMPASS_URL, GIVEAWAY } from "../../event";
import { Drawing } from "../../_components/Drawing";
import { CompassCredit } from "../../_components/Prize";
import u from "../../_components/shared.module.css";
import { getVariants } from "../server";
import { BEACH_CARD, BEACH_COPY, KITCHEN_CARD, KITCHEN_COPY } from "./copy";
import { EnterFree } from "./EnterFree";
import { Anchor, AutoEntryFine, ShortFine, SignUpFine } from "./Fine";
import { HeroTiles } from "./HeroTiles";
import { BEACH, KITCHEN, Photo, Thumb } from "./media";
import s from "./extras.module.css";

// PROTOTYPE, round 3 (2026-12-17); round 7 adds the "More to be announced" tease (`more`).
// Round 3: Five ways to present the two extras together, the free
// $6,000 kitchen design drawing and the South Padre beach weekend up for bid, as reasons the
// night is worth it, never as a fourth ticket. The owner set these in round 2 and they hold in
// every option: ticket buyers are entered automatically; there is no Enter button in the hero;
// the free sign-up (`id="win"`, which emails link to) sits at the bottom, after the questions;
// the winner is announced at the gala; "no purchase necessary" and the rules link sit beside
// every auto-entry claim. The beach weekend is bid on, never won. Rounds 1 and 2 are in tmp/.
//
// Mount points: top (unused), hero (under the hero's button), show (unused: the beach postcard
// under the run of show's auction stop is decided in `_components/Auction.tsx`), tickets (under
// the ticket table), section (a standalone section each `order` option places), bottom (the
// sign-up, after the questions).
//
// Options:
//   1 Tiles under the button  two photo tiles in the hero that open in place; strip sign-up
//   2 Side by side            a section with both as equal photo cards; compact sign-up
//   3 Bonus with every ticket a hero line and a band under the tickets; the full drawing card
//   4 Tabs in the show        beach and kitchen as two tabs in the run of show; a quiet sign-up
//   5 Saved for the finale    nothing early; both close the page, the kitchen card holds the sign-up

export type ExtrasWhere = "top" | "hero" | "afterHero" | "show" | "tickets" | "section" | "bottom";

/* 2. Side by side: a section with the two extras as equal cards */

// Round 5 `?cardTitle=1..4`: four treatments for the card titles (owner: clearer).
//   1 Bold sentence     the whole title in sentence case, heavy display type
//   2 Verb in lights    "Win" / "Bid on" large in the card's tone, the prize under it
//   3 On the photo      the title set over the photo's lower edge
//   4 Kicker and prize  the verb as a small tag, the prize as the headline

/** Round 6 (owner): who gave each prize, pinned to the card's foot so both cards line up. */
function DonatedBy({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.donor}>
      <span className="overline">Donated by</span>
      {children}
    </div>
  );
}

type CardWords = { title: string; verb: string; object: string };

function CardTitle({ words }: { words: CardWords }) {
  const { cardTitle } = getVariants();
  if (cardTitle === 3) return <h3 className={s.srOnly}>{words.title}</h3>;
  if (cardTitle === 2)
    return (
      <h3 className={s.titleVerb}>
        <span className={s.titleVerbWord}>{words.verb}</span> <span className={s.titleVerbRest}>{words.object}</span>
      </h3>
    );
  if (cardTitle === 4)
    return (
      <h3 className={s.titleKicker}>
        <span className={s.titleKickerTag}>{words.verb}</span> <span className={s.titleKickerRest}>{words.object.replace(/^an? /, "")}</span>
      </h3>
    );
  return <h3 className={s.titleBold}>{words.title}</h3>;
}

/** The card's photo; in title option 3 the title sits over its lower edge. */
function CardPhoto({ img, words }: { img: typeof KITCHEN; words: CardWords }) {
  const { cardTitle } = getVariants();
  const photo = <Photo img={img} sizes="(max-width: 760px) 100vw, 520px" className={s.cardPhoto} />;
  if (cardTitle !== 3) return photo;
  return (
    <div className={s.photoTitleWrap}>
      {photo}
      <p className={s.photoTitle} aria-hidden="true">
        <span className={s.photoTitleVerb}>{words.verb}</span> {words.object}
      </p>
    </div>
  );
}

function KitchenCard({ signUp = false }: { signUp?: boolean }) {
  return (
    <article className={`${s.card} tone-gold`}>
      <CardPhoto img={KITCHEN} words={KITCHEN_CARD} />
      <div className={s.cardBody}>
        <p className={`eyebrow ${s.toneEyebrow}`}>{KITCHEN_CARD.eyebrow}</p>
        <CardTitle words={KITCHEN_CARD} />
        <p className={s.cardLine}>{KITCHEN_CARD.line}</p>
        {signUp ? (
          <div className={s.cardSignUp}>
            <Anchor />
            <p className={s.cardSignUpTitle}>Not buying a ticket? You can still enter.</p>
            <EnterFree />
            <SignUpFine />
          </div>
        ) : (
          <ShortFine />
        )}
        <DonatedBy>
          <a href={COMPASS_URL} target="_blank" rel="noopener" className={s.donorMarkLink}>
            <Image src={compassLockup} alt={KITCHEN_CARD.donor} className={s.donorMark} unoptimized />
          </a>
        </DonatedBy>
      </div>
    </article>
  );
}

function BeachCard() {
  return (
    <article className={`${s.card} tone-orange`} id="auction">
      <CardPhoto img={BEACH} words={BEACH_CARD} />
      <div className={s.cardBody}>
        <p className={`eyebrow ${s.toneEyebrow}`}>{BEACH_CARD.eyebrow}</p>
        <CardTitle words={BEACH_CARD} />
        <p className={s.cardLine}>{BEACH_CARD.line}</p>
        <DonatedBy>
          <span className={s.donorName}>{BEACH_CARD.donor}</span>
        </DonatedBy>
      </div>
    </article>
  );
}

function SideBySide() {
  return (
    <section className={u.section}>
      <div className={u.inner}>
        <div className={s.head}>
          {/* Final review (2026-12-18, owner): one label, "Prizes"; the fact chips are gone */}
          <h2 className={`display-m ${u.h2}`}>Prizes</h2>
        </div>
        <div className={s.pair}>
          <KitchenCard />
          <BeachCard />
        </div>
        <MoreToCome />
      </div>
    </section>
  );
}

// Round 7 `?more=1..5` (owner): a small tease under the pair that more prizes may come as more
// sponsors join. It must stay quieter than the two cards.
//   1 Ghost card       a slim dashed placeholder card with a gift icon
//   2 Neon line        one short line in soft gold neon (dimmer than a lit sign)
//   3 Sparkle divider  rule, sparkle, the words, sparkle, rule
//   4 Gift tag         a small tag shape with a gift icon and a slow shimmer
//   5 Wrapped boxes    three faded gift icons over the words

const MORE = "More prizes to be announced"; // round 8: owner added "prizes", gift tag locked

function MoreToCome() {
  const { more } = getVariants();
  switch (more) {
    case 2:
      return (
        <p className={`${s.moreNeon} tone-gold`}>
          <span className="neon">{MORE.toLowerCase()}.</span>
        </p>
      );
    case 3:
      return (
        <p className={s.moreDivider}>
          <span className={s.moreRule} aria-hidden="true" />
          <i className="ph ph-sparkle" aria-hidden="true" />
          <span className="overline">{MORE}</span>
          <i className="ph ph-sparkle" aria-hidden="true" />
          <span className={s.moreRule} aria-hidden="true" />
        </p>
      );
    case 4:
      return (
        <p className={s.moreTagWrap}>
          <span className={`${s.moreTag} tone-gold`}>
            <span className={s.moreTagHole} aria-hidden="true" />
            <i className="ph ph-gift" aria-hidden="true" />
            {MORE}.
          </span>
        </p>
      );
    case 5:
      return (
        <div className={s.moreBoxes}>
          <span className={s.moreBoxRow} aria-hidden="true">
            <i className="ph ph-gift tone-pink" />
            <i className="ph ph-gift tone-gold" />
            <i className="ph ph-gift tone-blue" />
          </span>
          <p className="overline">{MORE}</p>
        </div>
      );
    default:
      return (
        <div className={s.moreGhost}>
          <span className={s.moreGhostIcon} aria-hidden="true">
            <i className="ph ph-plus" />
          </span>
          <p>
            <strong>{MORE}.</strong>
          </p>
        </div>
      );
  }
}

/* 3. Bonus with every ticket: a hero line, then a band under the ticket table */

function BonusLine() {
  return (
    <div className={`${s.bonusLine} tone-gold`}>
      <p>
        <span className={s.bonusPlus}>+</span>
        <span>
          <strong>Every ticket is an entry</strong> in a {GIVEAWAY.prizeValue} kitchen design drawing.
        </span>
      </p>
      <AutoEntryFine announced />
    </div>
  );
}

function BonusBand() {
  return (
    <div className={s.band}>
      <p className={`overline ${s.bandHead}`}>Every ticket also gets you</p>
      <ul className={s.bandList}>
        <li className="tone-gold">
          <Thumb img={KITCHEN} className={s.bandThumb} />
          <span className={s.bandText}>
            <strong>{KITCHEN_COPY.withTicket}</strong>
            <span>
              {KITCHEN_COPY.from} {KITCHEN_COPY.announced}
            </span>
          </span>
        </li>
        <li className="tone-orange">
          <Thumb img={BEACH} className={s.bandThumb} />
          <span className={s.bandText}>
            <strong>A seat at the silent auction</strong>
            <span>
              {BEACH_COPY.bid}, 5 bedrooms across the street from the beach.{" "}
              <a href="#auction" className={s.inlineLink}>
                See the house
              </a>
            </span>
          </span>
        </li>
      </ul>
      <AutoEntryFine />
    </div>
  );
}

/* 5. Saved for the finale: both extras close the page; the kitchen card holds the sign-up */

function Finale() {
  return (
    <section className={u.section} id="win">
      <div className={u.inner}>
        <div className={s.head}>
          <p className="eyebrow">Before you go</p>
          <h2 className={`display-m ${u.h2}`}>Two more reasons to be there</h2>
          <p className={`lead ${u.lead}`}>
            {KITCHEN_COPY.auto} And on the night, a beach house weekend is up for bid.
          </p>
        </div>
        <div className={s.pair}>
          <KitchenCard signUp />
          <BeachCard />
        </div>
        <div className={s.finaleCredit}>
          <CompassCredit />
        </div>
      </div>
    </section>
  );
}

/* The bottom sign-ups for options 1, 2 and 4 */

function BottomCompact() {
  return (
    <section className={u.section} id="win">
      <div className={u.inner}>
        <div className={`${s.compact} tone-gold`}>
          <Photo img={KITCHEN} sizes="(max-width: 640px) 100vw, 360px" />
          <div className={s.compactBody}>
            <Anchor />
            {/* Final review (2026-12-18): "free to enter", not "anyone can enter" (the rules limit
                entry to Alabama residents 21+); the owner's dates: entries close Dec 31 at noon,
                the winner is announced at midnight. */}
            <p className="eyebrow">Kitchen design drawing</p>
            <h2 className={`h3 ${s.compactTitle}`}>free to enter</h2>
            <p className={s.compactLine}>
              A {GIVEAWAY.prizeValue} kitchen design from Compass Design Studio. Enter by noon on Dec 31; the
              winner is announced at midnight.
            </p>
            <EnterFree />
            <SignUpFine />
          </div>
        </div>
      </div>
    </section>
  );
}

function BottomStrip() {
  return (
    <section className={u.section} id="win">
      <div className={u.inner}>
        <div className={`${s.strip} tone-gold`}>
          <Thumb img={KITCHEN} className={s.stripThumb} />
          <div className={s.stripText}>
            <Anchor />
            <p className={s.stripTitle}>Not buying a ticket? Enter the kitchen design drawing free.</p>
            <SignUpFine />
          </div>
          <EnterFree />
        </div>
      </div>
    </section>
  );
}

function BottomLine() {
  return (
    <section className={s.lineSection} id="win">
      <Anchor />
      <p className={s.lineText}>
        <i className="ph ph-gift" aria-hidden="true" /> Not coming? You can still enter the{" "}
        {GIVEAWAY.prizeValue} kitchen design drawing.
      </p>
      <EnterFree look="text" />
      <SignUpFine />
    </section>
  );
}

export function ExtrasSlot({ where }: { where: ExtrasWhere }) {
  if (!GIVEAWAY.onPage) return null;
  const { extras } = getVariants();
  switch (where) {
    case "hero":
      return extras === 1 ? <HeroTiles /> : extras === 3 ? <BonusLine /> : null;
    case "tickets":
      return extras === 3 ? <BonusBand /> : null;
    case "section":
      return extras === 2 ? <SideBySide /> : null;
    case "bottom":
      return [
        null,
        <BottomStrip key="1" />,
        <BottomCompact key="2" />,
        <Drawing key="3" />,
        <BottomLine key="4" />,
        <Finale key="5" />,
      ][extras];
    default:
      return null;
  }
}
