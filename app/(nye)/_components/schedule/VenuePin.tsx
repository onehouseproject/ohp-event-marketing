import { VENUE } from "../../event";
import s from "./VenuePin.module.css";

// The hotel inside the check-in stop, whose node is the pin (owner, round 8). Since 2026-12-18 it
// carries the address, Get directions and the hotel's own page, and the Location section is gone.
// `id="venue"` sits here, so any old "#venue" link lands on the address.

/** "Get directions" is a secondary button: the schedule has no primary. */
export function VenuePin() {
  return (
    <div id="venue" className={s.venue}>
      <address className={s.address}>
        <strong>{VENUE.shortName}</strong>
        <span>
          {VENUE.street}, {VENUE.city}
        </span>
      </address>
      <span className={s.links}>
        <a href={VENUE.directionsUrl} target="_blank" rel="noopener" className="btn btn-secondary btn-sm">
          <i className="ph ph-navigation-arrow" aria-hidden="true" /> Get directions
        </a>
        <a href={VENUE.hotelUrl} target="_blank" rel="noopener" className={s.hotelLink}>
          hilton.com <i className="ph ph-arrow-up-right" aria-hidden="true" />
        </a>
      </span>
    </div>
  );
}
