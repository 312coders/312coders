import { ReactNode } from "react";
import { socials } from "../data/socials";
import logo from "../assets/logo.webp";
import Crew from "./Crew";
import Star from "./Star";

function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <header>
        <div className="wrap">
          <a href="/" className="home" aria-label="312 Coders, home"><img src={logo} alt="312 Coders" width="152" height="153" /></a>
          <nav aria-label="Main">
            <a href="/#next-event">Next event</a>
            <a href="/about/" className="wide-only">About</a>
            <a href="/#directory">Hire local</a>
            <a href="/breweries/" className="wide-only">Breweries</a>
            <a href="/blog/">Blog</a>
          </nav>
        </div>
      </header>

      <main id="top">{children}</main>

      <div className="flag" aria-hidden="true">{[0, 1, 2, 3].map((i) => <Star key={i} />)}</div>
      <footer>
        <div className="wrap">
          <div className="say-hi">
            <h2>Come say hi</h2>
            <p>Follow along and see what we're up to.</p>
            <ul className="socials">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.url}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={s.icon} /></svg>{s.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Look around">
            <h3>Look around</h3>
            <a href="/about/">About and FAQ</a>
            <a href="/breweries/">Breweries</a>
            <a href="/blog/">Blog</a>
          </nav>
          <nav aria-label="Join in">
            <h3>Join in</h3>
            <a href="/#next-event">Get the next invite</a>
            <a href="/interview/">Get interviewed</a>
            <a href="/get-listed/">Get listed</a>
            <a href="/breweries/#invite-us">Invite us to your place</a>
          </nav>
          <div className="started">
            <h3>People who got this going</h3>
            <Crew />
            <p className="shout">Shout out to <a href="https://github.com/akist529">Alex Kist</a>, Brian Kleinberg and Brad, who also helped out a bunch.</p>
          </div>
          <p className="binary" role="img" aria-label="312 in binary is 100111000">
            <span>312 =</span> {[..."100111000"].map((d, i) => <b key={i}>{d}</b>)}
          </p>
          <p className="est">Est. 2023 in Chicago</p>
          <small>
            Website managed by Michael Jaurigue of <a href="https://mapdropdigital.com/">MapDrop Digital</a>, which builds websites for small businesses and nonprofits.
          </small>
        </div>
      </footer>
    </>
  );
}

export default Layout;
