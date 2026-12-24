import { ReactNode } from "react";
import { crew } from "../data/crew";
import logo from "../assets/logo.webp";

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

      <footer>
        <div className="wrap">
          <div>
            <h2>Come say hi</h2>
            <p>
              <a href="/#next-event">Get the next invite</a>
              <a href="/about/">About and FAQ</a>
              <a href="/get-listed/">Get listed</a>
              <a href="/interview/">Get interviewed</a>
              <a href="/breweries/">Breweries</a>
              <a href="/blog/">Blog</a>
              <a href="https://www.instagram.com/312coders">Instagram</a>
              <a href="https://github.com/312coders">GitHub</a>
            </p>
          </div>
          <div>
            <h3>People who got this going</h3>
            <p>{crew.map((c) => <a key={c.name} href={c.url}>{c.name}</a>)}</p>
          </div>
          <small>
            Run by Michael Jaurigue of <a href="https://mapdropdigital.com/">MapDrop Digital</a>, which builds websites for small businesses and nonprofits.
            <span className="ps">P.S. 312 in binary is 100111000.</span>
          </small>
        </div>
      </footer>
    </>
  );
}

export default Layout;
