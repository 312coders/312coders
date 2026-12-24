import Directory from "./components/Directory";
import PlacesMap from "./components/PlacesMap";
import Signup from "./components/Signup";
import Star from "./components/Star";
import { INTERVIEW_FORM_URL } from "./config";
import { crew } from "./data/crew";
import cheers from "./assets/cheers.webp";
import climbing from "./assets/climbing.webp";
import group720 from "./assets/group-720.webp";
import group from "./assets/group.webp";
import laptops from "./assets/laptops.webp";
import logo from "./assets/logo.webp";
import table from "./assets/table.webp";

const pillars = [
  { name: "Connect", text: "Meet other Chicago coders and designers in person. Say what you need, say what you can help with, and see who's in the room." },
  { name: "Learn", text: "See short demos from members: what they made, the tech they used, and what broke along the way.", link: { url: INTERVIEW_FORM_URL, label: "Built something? Get interviewed" } },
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
          <a href="#top" aria-label="312 Coders, top of page"><img src={logo} alt="312 Coders" width="152" height="153" /></a>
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
                A casual Chicago coding meetup for developers and web designers. Show what you're building, meet good people, and help each other find work.
              </p>
            </div>
            <img
              src={group}
              srcSet={`${group720} 720w, ${group} 1170w`}
              sizes="(min-width: 860px) 1130px, calc(100vw - 40px)"
              alt="A big group of 312 Coders members posing together at a meetup"
              width="1170"
              height="640"
              {...{ fetchpriority: "high" }} // React 18 has no typed prop for this
            />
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
                {p.link && <p><a href={p.link.url}>{p.link.label}</a></p>}
              </div>
            ))}
          </div>
        </section>

        <Directory />
        <PlacesMap />

        <section className="photos" aria-label="Photos from past meetups">
          {photos.map((p) => <img key={p.src} src={p.src} alt={p.alt} width="520" height="520" loading="lazy" style={{ objectPosition: p.position }} />)}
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
