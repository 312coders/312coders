import { PROFILE_FORM_URL } from "../config";
import { members } from "../data/members";

function Directory() {
  return (
    <section className="directory" id="directory">
      <div className="wrap">
        <h2>Need a coder or a web designer? Hire someone from Chicago.</h2>
        <p className="lead">
          We're putting together a list of local people who are open to work, from freelance sites to full-time jobs.
        </p>

        {members.length > 0 ? (
          <ul className="members">
            {members.map((m) => (
              <li key={m.name}>
                <h3>{m.name}</h3>
                <p>{m.does}</p>
                <p>{m.stack.join(", ")}</p>
                <p>Looking for: {m.lookingFor}</p>
                <a href={m.portfolio}>See their work</a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="sides">
            <div className="open-spot">
              <h3>This spot could be yours</h3>
              <dl>
                <div><dt>What you do</dt><dd>Front end, design, data, anything</dd></div>
                <div><dt>Your stack</dt><dd>The tools you like working with</dd></div>
                <div><dt>Your work</dt><dd>A link to your portfolio or GitHub</dd></div>
                <div><dt>Looking for</dt><dd>Freelance, full-time or a project</dd></div>
              </dl>
              {PROFILE_FORM_URL ? (
                <a className="button" href={PROFILE_FORM_URL}>Get listed</a>
              ) : (
                <a className="button" href="#next-event">Hear when it opens</a>
              )}
            </div>
            <div className="hire">
              <h3>If you're hiring</h3>
              <p>
                The list opens once the first members are in. You'll pick who fits and see their work.
              </p>
              <h3>Need a website or local SEO now?</h3>
              <p>
                <a href="https://mapdropdigital.com/contact/">MapDrop Digital</a> works with small businesses and
                nonprofits. It's run by Michael Jaurigue, who also organizes 312 Coders.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Directory;
