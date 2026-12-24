import { SAMPLE, type Place } from "../data/places";
import Coaster from "./Coaster";
import Star from "./Star";

const meters = [
  ["laptops", "Good for laptops"], ["vibe", "Ambiance"], ["beer", "The beer"], ["talking", "Easy to talk"],
] as const;

function SpotCard({ place }: { place: Place }) {
  const r = place.review;
  return (
    <div className="spot">
      <div className="spot-top">
        <Coaster place={place} />
        <div>
          <h3>{place.name}</h3>
          <p>{place.closed ? place.address : <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name}, ${place.address}, Chicago`)}`}>{place.address}</a>}</p>
        </div>
      </div>
      <p>{place.about}</p>
      {place.pick && <p><strong>{place.pick.by}'s pick:</strong> {place.pick.beer}</p>}
      {r && (
        <>
          <div className="rating">
            <span className="stars" role="img" aria-label={`${r.stars} out of 5 stars`}>
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} style={{ "--fill": `${Math.min(1, Math.max(0, r.stars - i)) * 100}%` } as React.CSSProperties}><Star /><Star /></span>
              ))}
            </span>
            <span>{r.stars} out of 5, from {r.by}</span>
          </div>
          {r.canWork !== undefined && <p className="can-work">Can you work here? <strong>{r.canWork ? "Yes" : "No"}</strong></p>}
          {r.canTalk !== undefined && <p className="can-work">Easy to talk? <strong>{r.canTalk ? "Yes" : "No"}</strong></p>}
          {SAMPLE && r.scores && <p className="sample">Below is an example, not real scores</p>}
          {r.scores && (
            <dl className="meters">
              {meters.map(([key, label]) => (
                <div key={key}>
                  <dt>{label}</dt>
                  <dd>{r.scores![key]}%</dd>
                  <i aria-hidden="true"><b style={{ width: `${r.scores![key]}%` }} /></i>
                </div>
              ))}
            </dl>
          )}
          {r.quotes?.map((q) => <blockquote key={q.text}><p>{q.text}</p><cite>{q.by}</cite></blockquote>)}
          {r.treated && <p className="hint">They treated us to a round. The scores are still ours.</p>}
        </>
      )}
      {!r && !place.closed && <p className="hint">We've been here. Our scores are coming.</p>}
      {place.url && <p><a href={place.url}>Visit their website</a></p>}
    </div>
  );
}

export default SpotCard;
