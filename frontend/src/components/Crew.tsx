import { useState } from "react";
import { crew } from "../data/crew";
import Star from "./Star";

// Pixel face first. Hover or tap shows the real photo.
function Face({ name, photo, pixel }: { name: string; photo: string; pixel: string }) {
  const [real, setReal] = useState(false);
  return (
    <button type="button" className="face" aria-pressed={real} aria-label={`Show the real photo of ${name}`} onClick={() => setReal(!real)}>
      <img src={pixel} alt="" width="80" height="80" className="pixel" />
      <img src={photo} alt="" width="80" height="80" className="real" loading="lazy" />
    </button>
  );
}

function Crew() {
  return (
    <ul className="crew">
      {crew.map((c) => (
        <li key={c.name}>
          {c.photo && c.pixel ? <Face name={c.name} photo={c.photo} pixel={c.pixel} /> : <span className="face" aria-hidden="true"><Star /></span>}
          <a href={c.url}>{c.name}</a>
        </li>
      ))}
    </ul>
  );
}

export default Crew;
