import { VENUE } from "../../event";
import s from "./VenuePin.module.css";

// The hotel's name and a jump to Location, inside the check-in stop; the stop's node is the pin
// (owner, round 8).

const TO_VENUE = "#venue";

/** The hotel's name and a jump to the Location section, inside the check-in stop. */
export function VenuePin() {
  return (
    <a href={TO_VENUE} className={s.venuePin}>
      <strong>{VENUE.shortName}</strong>
      <span className={s.venuePinMore}>
        Where is this? <i className="ph ph-arrow-down" aria-hidden="true" />
      </span>
    </a>
  );
}
