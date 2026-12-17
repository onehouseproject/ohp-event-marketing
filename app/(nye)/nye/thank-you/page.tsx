import type { Metadata } from "next";
import Image from "next/image";
import ohpLogo from "../../_assets/ohp-logo-white.svg";
import { TopBar } from "../../_components/shared";
import { EVENT_NAME, VENUE } from "../../event";
import u from "../../_components/shared.module.css";
import s from "./page.module.css";

// Where Givebutter sends a buyer after checkout. Givebutter emails the tickets and its widget
// already sends Purchase to the Pixel, so this page only says what happens next.

export const metadata: Metadata = {
  title: `You're in | ${EVENT_NAME}`,
  robots: { index: false, follow: false },
};

/** Doors at 8 PM, the music to 1 AM, Central time. */
const CALENDAR_URL =
  "https://calendar.google.com/calendar/render?" +
  new URLSearchParams({
    action: "TEMPLATE",
    text: `${EVENT_NAME} | One House Project`,
    dates: "20261231T200000/20270101T010000",
    ctz: "America/Chicago",
    location: `${VENUE.name}, ${VENUE.street}, ${VENUE.city}`,
    details: "Bring your tickets from the Givebutter email and a photo ID. 21 and over.",
  }).toString();

export default function ThankYouPage() {
  return (
    <main className={s.page}>
      <div className={s.inner}>
        <TopBar />
        <div className={s.stack}>
          <span className={`neon-sign neon-sign-l tone-green ${s.sign}`}>you&apos;re in</span>
          <h1 className={`display-m ${s.headline}`}>See you on the dance floor.</h1>
          <p className={`lead ${u.lead}`}>
            Thank you. Your tickets are on their way to your inbox from Givebutter. Every ticket
            helps One House Project build a home in Huntsville.
          </p>

          <ul className={s.facts}>
            <li>
              <i className="ph ph-calendar-blank tone-pink" aria-hidden="true" />
              <span>
                <strong>Thursday, December 31.</strong> Doors at 8 PM. Stay &amp; Play guests can
                check in from 3 PM.
              </span>
            </li>
            <li>
              <i className="ph ph-map-pin tone-blue" aria-hidden="true" />
              <span>
                <strong>{VENUE.shortName}</strong>, {VENUE.street}, {VENUE.city}.{" "}
                <a href={VENUE.directionsUrl} target="_blank" rel="noopener noreferrer">
                  Directions
                </a>
              </span>
            </li>
            <li>
              <i className="ph ph-identification-card tone-gold" aria-hidden="true" />
              <span>
                <strong>Bring a photo ID.</strong> The night is 21 and over.
              </span>
            </li>
          </ul>

          <div className={s.actions}>
            <a
              href={CALENDAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg"
            >
              <i className="ph ph-calendar-plus" aria-hidden="true" /> Add to calendar
            </a>
            <a href="/nye" className={u.textLink}>
              Back to the gala page
            </a>
          </div>

          <p className={s.small}>
            No email after a few minutes? Check your spam folder, then write to{" "}
            <a href="mailto:erin.barnes@onehouseproject.com">erin.barnes@onehouseproject.com</a>.
          </p>
        </div>
      </div>
      <footer className={s.footer}>
        <Image src={ohpLogo} alt="One House Project" className={u.ohp} />
        <p>
          {EVENT_NAME} is presented by One House Project, Inc., a 501(c)(3) public charity. All
          proceeds benefit One House Project.
        </p>
      </footer>
    </main>
  );
}
