import { GIVEAWAY, PRIZE_VALUE_NOTE } from "../event";
import s from "./Questions.module.css";
import u from "./shared.module.css";

/** The drawing's row. It answers the question a ticket buyer has, and it goes when the drawing does. */
const DRAWING_QUESTION = [
  "Do I need a ticket for the kitchen design drawing?",
  `No. It's a free drawing, separate from the party, open to Alabama residents 21 and older. Tickets, donations and play chips don't change your chances, and you don't need to attend. The prize is a $6,000 kitchen design package from Compass Design Studio: drawings of your new kitchen, with the finishes and fixtures picked out, ready for a contractor's quote. ${PRIZE_VALUE_NOTE} One winner is drawn December 31 at 2 p.m. CT.`,
] as const;

// The questions a buyer has at the button. The first three start open. The drawing's row slots
// in after the chips answer, where "What can I win?" used to be.
const QUESTIONS = [
  [
    "Is it an open bar? Is dinner included?",
    "It isn't an open bar. Every VIP ticket comes with 2 drink tickets, so Stay & Play for Two gives the two of you 4. After that, and for general admission, drinks are pay as you go, and the bar takes cards. VIP and Stay & Play guests get unlimited food. General admission guests can buy food at the party.",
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
    "No. Nobody plays for money. Every game uses play chips, which have no cash value and can't be exchanged for cash, prizes or drawing entries. Our gaming partner, Huntsville Casino Parties, runs the tables, and their dealers teach every game as you go.",
  ],
  [
    "What about the kids?",
    "This one's just for the two of you. The night is 21 and over, and childcare isn't included. Ask the grandparents now: it's one night, and New Year's Eve sitters go fast.",
  ],
  [
    "Can friends come? Do we have to be a couple?",
    "Bring them. Stay & Play for Two is for any two adults: your partner, your best friend or your favorite plus-one.",
  ],
  [
    "What should I wear?",
    "Whatever makes you feel like a high roller. Glam is encouraged but not required.",
  ],
  [
    "Can I support without attending?",
    'Yes. Tap any ticket button and choose "I\'d just like to donate" at the bottom of the checkout.',
  ],
] as const;

const OPEN_AT_FIRST = 3;
const DRAWING_AT = 4;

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
          {questions.map(([question, answer], index) => (
            <details key={question} className={s.faqRow} open={index < OPEN_AT_FIRST}>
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
