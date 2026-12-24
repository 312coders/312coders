import { useState } from "react";
import { places } from "../data/places";
import SpotCard from "./SpotCard";

const W = 600;
const H = 640;
const WEST = -87.765, EAST = -87.622, NORTH = 41.99, SOUTH = 41.9;
const x = (lng: number) => ((lng - WEST) / (EAST - WEST)) * W;
const y = (lat: number) => ((NORTH - lat) / (NORTH - SOUTH)) * H;

const eastWest: [string, number][] = [
  ["North Ave", 41.9104], ["Fullerton", 41.925], ["Belmont", 41.9395],
  ["Irving Park", 41.954], ["Lawrence", 41.9685], ["Bryn Mawr", 41.9833],
];
const northSouth: [string, number][] = [
  ["Pulaski", -87.727], ["Kedzie", -87.7075], ["Western", -87.688], ["Ashland", -87.668], ["Halsted", -87.6483],
];
// Rough lakefront, north to south
const shore: [number, number][] = [
  [41.99, -87.655], [41.98, -87.653], [41.965, -87.643], [41.955, -87.638],
  [41.94, -87.635], [41.925, -87.63], [41.912, -87.6255], [41.9, -87.6235],
];
const lake = `M${W},0 ${shore.map(([lat, lng]) => `L${x(lng).toFixed(1)},${y(lat).toFixed(1)}`).join(" ")} L${W},${H} Z`;

function PlacesMap() {
  const [active, setActive] = useState(places[0].name);

  return (
    <section className="places" id="places">
      <div className="wrap">
        <div>
          <h2>{places.length} spots around Chicago so far</h2>
          <p className="lead">Mostly breweries, one climbing gym, and a coffee bar with pool tables. Pick one to see more.</p>
          <ul>
            {places.map((p) => (
              <li key={p.name}>
                <button
                  type="button"
                  aria-pressed={p.name === active}
                  onClick={() => setActive(p.name)}
                >
                  {p.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Simplified map of Chicago's North Side with every place we've met">
          <rect width={W} height={H} className="land" />
          {eastWest.map(([name, lat]) => (
            <g key={name}>
              <line x1={0} x2={W} y1={y(lat)} y2={y(lat)} />
              <text x={8} y={y(lat) + 20}>{name}</text>
            </g>
          ))}
          {northSouth.map(([name, lng]) => (
            <g key={name}>
              <line y1={0} y2={H} x1={x(lng)} x2={x(lng)} />
              <text x={x(lng) + 6} y={H - 10}>{name}</text>
            </g>
          ))}
          <path d={lake} className="lake" />
          <text x={W - 14} y={110} textAnchor="end" className="lake-name">Lake</text>
          <text x={W - 14} y={140} textAnchor="end" className="lake-name">Michigan</text>
          {[...places].sort((a, b) => Number(a.name === active) - Number(b.name === active)).map((p) => (
            <circle
              key={p.name}
              cx={Math.max(14, x(p.lng))}
              cy={y(p.lat)}
              r={p.name === active ? 15 : 9}
              className={p.name === active ? "on" : ""}
              onClick={() => setActive(p.name)}
            >
              <title>{p.name}</title>
            </circle>
          ))}
        </svg>
        <div className="now">
          <SpotCard place={places.find((p) => p.name === active)!} />
          <aside>
            <a className="button" href="/breweries/">See every brewery</a>
            <h3>Want us at your place next?</h3>
            <p>If you run a brewery or bar in Chicago, <a href="/breweries/#invite-us">invite us over</a>. We'll bring a friendly group.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default PlacesMap;
