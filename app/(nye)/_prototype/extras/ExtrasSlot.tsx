import Image from "next/image";
import compassLockup from "../../_assets/compass-lockup-horizontal-light-gold.svg";
import { COMPASS_URL, GIVEAWAY } from "../../event";
import u from "../../_components/shared.module.css";
import { BEACH_CARD, KITCHEN_CARD } from "./copy";
import { EnterFree } from "./EnterFree";
import { Anchor, ShortFine, SignUpFine } from "./Fine";
import { BEACH, KITCHEN, Photo } from "./media";
import s from "./extras.module.css";

// The two prizes and the drawing's free sign-up. The owner's rules (2026-12-17): ticket buyers
// are entered automatically; the free sign-up (`id="win"`, which emails link to) sits after the
// questions; "no purchase necessary" and the rules link sit beside every auto-entry claim; the
// beach vacation is bid on, never won; no chip or casino word sits near the drawing (Meta).

/** Who gave each prize (owner), pinned to the card's foot so both cards line up. */
function DonatedBy({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.donor}>
      <span className="overline">Donated by</span>
      {children}
    </div>
  );
}

type CardWords = { title: string; verb: string; object: string };

/** The title is read from a hidden heading; the photo shows it over its lower edge. */
function CardTitle({ words }: { words: CardWords }) {
  return <h3 className={s.srOnly}>{words.title}</h3>;
}

function CardPhoto({ img, words }: { img: typeof KITCHEN; words: CardWords }) {
  return (
    <div className={s.photoTitleWrap}>
      <Photo img={img} sizes="(max-width: 760px) 100vw, 520px" className={s.cardPhoto} />
      <p className={s.photoTitle} aria-hidden="true">
        <span className={s.photoTitleVerb}>{words.verb}</span> {words.object}
      </p>
    </div>
  );
}

function KitchenCard() {
  return (
    <article className={`${s.card} tone-gold`}>
      <CardPhoto img={KITCHEN} words={KITCHEN_CARD} />
      <div className={s.cardBody}>
        <p className={`eyebrow ${s.toneEyebrow}`}>{KITCHEN_CARD.eyebrow}</p>
        <CardTitle words={KITCHEN_CARD} />
        <p className={s.cardLine}>{KITCHEN_CARD.line}</p>
        <ShortFine />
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

/** "Prizes": the kitchen design drawing and the beach auction as equal cards, then the gift tag. */
export function Prizes() {
  return (
    <section className={u.section}>
      <div className={u.inner}>
        <div className={s.head}>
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

/** A quiet tag under the pair: more prizes may come as sponsors join. */
function MoreToCome() {
  return (
    <p className={s.moreTagWrap}>
      <span className={`${s.moreTag} tone-gold`}>
        <span className={s.moreTagHole} aria-hidden="true" />
        <i className="ph ph-gift" aria-hidden="true" />
        More prizes to be announced.
      </span>
    </p>
  );
}

/** The drawing's free sign-up, after the questions. */
export function DrawingSignUp() {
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
