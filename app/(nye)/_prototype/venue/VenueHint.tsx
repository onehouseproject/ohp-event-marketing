import { VENUE } from "../../event";
import s from "./VenueHint.module.css";

// PROTOTYPE, round 8 (2026-12-17). Round 7 offered five quiet venue hints in place of the big
// Hilton Garden Inn banner; the owner picked "Pin on check-in" and asked to merge it into the
// check-in stop, so the stop's node is the pin and this link sits in the stop's body. The other
// four are saved in tmp/nye-prototype-round-7/.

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
