import Directory from "./components/Directory";
import PlacesMap from "./components/PlacesMap";
import Signup from "./components/Signup";
import Star from "./components/Star";
import { crew } from "./data/crew";
import cheers from "./assets/cheers.jpg";
import climbing from "./assets/climbing.jpg";
import group from "./assets/group.jpg";
import laptops from "./assets/laptops.jpg";
import logo from "./assets/logo.png";
import table from "./assets/table.jpg";

const pillars = [
  { name: "Connect", text: "Meet other Chicago coders and designers in person. Say what you need, say what you can help with, and see who's in the room." },
  { name: "Learn", text: "See short demos from members: what they made, the tech they used, and what broke along the way." },
  { name: "Build", text: "Work on real projects, get feedback on your portfolio, and find people to make things with." },
];

const photos = [
  { src: laptops, alt: "Members with laptops around a brewery table" },
  { src: climbing, position: "right", alt: "Members at a climbing gym" },
  { src: cheers, alt: "Members toasting with wrapped sandwiches over their laptops" },
  { src: table, alt: "Members having dinner together at a long table" },
];

function App() {
  return (
    <>
      <header>
        <div className="wrap">
          <a href="#top" aria-label="312 Coders, top of page"><img src={logo} alt="312 Coders" /></a>
          <nav aria-label="Main">
            <a href="#next-event">Next event</a>
            <a href="#directory">Hire local</a>
            <a href="#places">Places</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap">
            <div>
              <h1>Code, 312 style</h1>
              <p className="lead">
                A casual meetup for Chicago coders and web designers. Show what you're building, meet good people, and help each other find work.
              </p>
            </div>
            <img src={group} alt="A big group of 312 Coders members posing together at a meetup" width="1170" height="640" />
            <Signup />
          </div>
        </section>

        <section className="pillars">
          <div className="wrap">
            {pillars.map((p) => (
              <div key={p.name}>
                <Star />
                <h2>{p.name}</h2>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <Directory />
        <PlacesMap />

        <section className="photos" aria-label="Photos from past meetups">
          {photos.map((p) => <img key={p.src} src={p.src} alt={p.alt} loading="lazy" style={{ objectPosition: p.position }} />)}
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div>
            <h2>Come say hi</h2>
            <p>
              <a href="#next-event">Get the next invite</a>
              <a href="https://www.instagram.com/312coders">Instagram</a>
              <a href="https://github.com/312coders">GitHub</a>
            </p>
          </div>
          <div>
            <h3>People who got this going</h3>
            <p>{crew.map((c) => <a key={c.name} href={c.url}>{c.name}</a>)}</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
