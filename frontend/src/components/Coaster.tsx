import type { Place } from "../data/places";

function Coaster({ place }: { place: Place }) {
  return (
    <span className={place.logo ? "coaster has-logo" : "coaster"} aria-hidden="true">
      {place.logo ? <img src={place.logo} alt="" width="132" height="132" loading="lazy" decoding="async" /> : place.mark}
    </span>
  );
}

export default Coaster;
