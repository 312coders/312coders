import { useEffect, useRef, useState } from "react";
import Coaster from "../components/Coaster";
import Layout from "../components/Layout";
import SpotCard from "../components/SpotCard";
import { INVITE } from "../config";
import { places, type Place } from "../data/places";

const open = places.filter((p) => !p.closed);
const closed = places.filter((p) => p.closed);

function Breweries() {
  const [picked, setPicked] = useState<Place | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (picked) dialog.current?.showModal(); }, [picked]);

  const grid = (list: Place[]) => (
    <ul className="coasters">
      {list.map((p) => (
        <li key={p.name}>
          <button type="button" onClick={() => setPicked(p)}>
            <Coaster place={p} />
            {p.name}
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <Layout>
      <section className="blog-top">
        <div className="wrap">
          <h1>Can you code here?</h1>
          <p className="lead">We go bar hopping, talk about tech and meet people. These are the Chicago spots we've been to, and we liked just about all of them. Pick a coaster to see more.</p>
        </div>
      </section>
      <section className="coaster-section">
        <div className="wrap">
          {grid(open)}
          <h2>Gone, but we were there</h2>
          {grid(closed)}
          <p className="hint">Logos belong to each place. We're just fans.</p>
        </div>
      </section>
      <section className="picks scoring">
        <div className="wrap">
          <h2>How we score</h2>
          <dl>
            <div><dt>Out of five stars</dt><dd>Anyone who came can give a score. Each card says who it's from.</dd></div>
            <div><dt>Can you work here?</dt><dd>Table space, outlets, wifi, and whether staff mind a laptop.</dd></div>
            <div><dt>And the beer</dt><dd>We're coders, not beer judges. We'll tell you what we liked.</dd></div>
          </dl>
        </div>
      </section>
      <section className="pitch" id="invite-us">
        <div className="wrap">
          <h2>Want us at your place next?</h2>
          <p>If you run a brewery or bar in Chicago, tell us about it. We'll bring a friendly group, and your place gets its own coaster and review here.</p>
          <p>Feel like treating us to a round? We won't say no. We'll mention it in the review, and it won't change your score.</p>
          <a className="button" href={INVITE}>Invite us over</a>
        </div>
      </section>
      <dialog ref={dialog} onClose={() => setPicked(null)} onClick={(e) => e.target === dialog.current && dialog.current?.close()} aria-label={picked?.name}>
        {picked && <SpotCard place={picked} />}
        <div className="dialog-foot"><button type="button" onClick={() => dialog.current?.close()}>Close</button></div>
      </dialog>
    </Layout>
  );
}

export default Breweries;
