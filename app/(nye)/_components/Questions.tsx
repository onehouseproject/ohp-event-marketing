import { GIVEAWAY, PRIZE_VALUE_NOTE } from "../event";
import s from "./Questions.module.css";
import u from "./shared.module.css";

/** The drawing's row. It answers the question a ticket buyer has, and it goes when the drawing does. */
const DRAWING_QUESTION = [
  "Do I need a ticket for the kitchen design drawing?",
  `No. It's a free drawing, separate from the party, open to Alabama residents 21 and older. Tickets and donations don't change your chances, and you don't need to attend. The prize is a $6,000 kitchen design package from Compass Design Studio: drawings of your new kitchen, with the finishes and fixtures picked out, ready for a contractor's quote. ${PRIZE_VALUE_NOTE} Entries close December 31 at noon CT, and the winner is announced at midnight.`,
] as const;

// The questions a buyer has at the button. Final review (2026-12-18): only "Is $399 the whole
// price?" starts open; the other answers repeat the schedule and the venue. The drawing's row
// sits after it, away from the play-chips answer (no game words beside the drawing, Meta review).
const QUESTIONS = [
  [
    "Is it an open bar? Is dinner included?",
    "Each VIP ticket includes unlimited food and 2 drink tickets (4 for Stay & Play for Two). After that, and for general admission, food and drinks are pay as you go, and the bar takes cards.",
  ],
  [
    "Is $399 the whole price?",
    'Yes. $399 covers both of you: two VIP tickets and a hotel room upstairs, room tax included. A secure Givebutter checkout opens on this page. Tap + beside "Stay & Play for Two" once, pay, and your tickets arrive by email.',
  ],
  [
    "How does the room work?",
    "We book it at the Hilton Garden Inn Huntsville South for the night of Thursday, December 31. Check in, get ready at the hotel and take the elevator down. Head back up whenever you're done. Check-in is from 3 PM and checkout is 11 AM, with breakfast for two included that morning.",
  ],
  [
    "Do we play for real money? What if I've never played?",
    "No. Nobody plays for money. Every game uses play chips, which have no cash value and can't be exchanged for cash, prizes or drawing entries. Our entertainment partner runs the tables, and their dealers teach every game as you go.",
  ],
  [
    "What about the kids?",
    "The night is 21 and over, and childcare isn't included. Ask the grandparents now: it's one night, and New Year's Eve sitters go fast.",
  ],
  [
    "Can friends come? Do we have to be a couple?",
    "Bring them. Stay & Play for Two is for any two adults: your partner, your best friend or your favorite plus-one.",
  ],
  [
    "What should I wear?",
    "Whatever makes you feel like a VIP. Glam is encouraged but not required.",
  ],
  [
    "Can I support without attending?",
    "Yes. Tap Support the mission under Why it matters.",
  ],
] as const;

const OPEN_AT_FIRST = "Is $399 the whole price?";
const DRAWING_AT = 2;

/** Common questions, as rows that open. */
export function Questions() {
  const questions: (readonly [string, string])[] = GIVEAWAY.onPage
    ? [...QUESTIONS.slice(0, DRAWING_AT), DRAWING_QUESTION, ...QUESTIONS.slice(DRAWING_AT)]
    : [...QUESTIONS];
  return (
    <section className={u.section}>
      <div className={u.inner}>
        <h2 className={`display-m ${u.h2}`}>Good to know</h2>
        <div className={s.faq}>
          {questions.map(([question, answer]) => (
            <details key={question} className={s.faqRow} open={question === OPEN_AT_FIRST}>
              <summary>
                <span>{question}</span>
                <i className="ph ph-caret-down" aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
