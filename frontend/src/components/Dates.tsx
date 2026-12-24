import { useEffect, useState } from "react";
import { niceDate } from "../posts";

export type DatedItem = { date: string; time?: string; group: string; what: string; where: string; url: string };

// The built page lists every date. Once it opens in a browser, the ones that have passed drop off.
function Dates({ title, dates }: { title: string; dates: DatedItem[] }) {
  const [shown, setShown] = useState(dates);
  useEffect(() => {
    const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
    setShown(dates.filter((e) => e.date >= today));
  }, [dates]);

  if (shown.length === 0) return null;
  return (
    <section className="dates">
      <div className="wrap">
        <h2>{title}</h2>
        <ul>
          {shown.map((e) => (
            <li key={e.date + e.group}>
              <time dateTime={e.date}>{niceDate(e.date, { month: "short", day: "numeric" })}</time>
              <div>
                <h3><a href={e.url}>{e.what}</a></h3>
                <p>{e.group}</p>
              </div>
              <p>{e.time && <>{niceDate(e.date, { weekday: "long" })}, {e.time}<br /></>}{e.where}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Dates;
