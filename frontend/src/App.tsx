import Decode from "./components/Decode";
import Directory from "./components/Directory";
import Layout from "./components/Layout";
import PlacesMap from "./components/PlacesMap";
import Signup from "./components/Signup";
import Skyline from "./components/Skyline";
import Star from "./components/Star";
import climbing from "./assets/climbing.webp";
import group720 from "./assets/group-720.webp";
import group from "./assets/group.webp";
import laptops from "./assets/laptops.webp";
import { posts } from "./posts";

const pillars = [
  { name: "Connect", text: "Meet other Chicago coders and designers in person. Be part of a community where you can ask for help and give some back.", link: { url: "/about/", label: "What a meetup is like" } },
  { name: "Learn", text: "Watch someone show their project or teach something they know. Or do it yourself.", link: { url: "/interview/", label: "Built something? Get interviewed" } },
  { name: "Build", text: "Work on real projects, get feedback on your portfolio, and find people to make things with." },
  { name: "Explore", text: "Go bar hopping with us. We pick breweries and bars all over Chicago, so you see more of the city too.", link: { url: "/breweries/", label: "See where we've been" } },
];

const photos = [
  { src: laptops, alt: "Members with laptops around a brewery table" },
  { src: climbing, position: "bottom", alt: "Members at a climbing gym" },
];

function App() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap">
          <div>
            <h1><Decode text="Code, 312 style" /></h1>
            <p className="lead">
              312 Coders is a very chill Chicago meetup for people who work with code and tech: developers, web designers, data people, and anyone still learning. We try a different brewery or bar each time, talk about tech, and explore the city while we're at it. We ran it a few years ago, and now we're starting it back up.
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
        <Skyline />
      </section>

      <section className="pillars">
        <h2 className="wrap">What we're trying to do together</h2>
        <div className="wrap">
          {pillars.map((p) => (
            <div key={p.name}>
              <Star />
              <h3><Decode text={p.name} /></h3>
              <p>{p.text}</p>
              {p.link && <p><a href={p.link.url}>{p.link.label}</a></p>}
            </div>
          ))}
        </div>
      </section>

      <section className="latest">
        <h2 className="wrap">Fresh from the blog</h2>
        <div className="wrap">
          {posts.slice(0, 2).map((p) => (
            <div key={p.slug}>
              <h3><a href={`/blog/${p.slug}/`}>{p.title}</a></h3>
              <p>{p.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <Directory />
      <PlacesMap />

      <section className="photos" aria-label="Photos from past meetups">
        {photos.map((p) => <img key={p.src} src={p.src} alt={p.alt} width="640" height="480" loading="lazy" style={{ objectPosition: p.position }} />)}
      </section>
    </Layout>
  );
}

export default App;
