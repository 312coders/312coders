import type { Place } from "../data/places";

function Coaster({ place }: { place: Place }) {
  return (
    <span className="coaster" aria-hidden="true">
      {place.logo ? <img src={place.logo} alt="" /> : place.mark}
    </span>
  );
}

export default Coaster;
