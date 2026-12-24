import Directory from "./components/Directory";
import Layout from "./components/Layout";
import PlacesMap from "./components/PlacesMap";
import Signup from "./components/Signup";
import Star from "./components/Star";
import cheers from "./assets/cheers.webp";
import climbing from "./assets/climbing.webp";
import group720 from "./assets/group-720.webp";
import group from "./assets/group.webp";
import laptops from "./assets/laptops.webp";
import table from "./assets/table.webp";
import { posts } from "./posts";

const pillars = [
  { name: "Connect", text: "Meet other Chicago coders and designers in person. Say what you need, say what you can help with, and see who's in the room." },
  { name: "Learn", text: "See short demos from members: what they made, the tech they used, and what broke along the way.", link: { url: "/interview/", label: "Built something? Get interviewed" } },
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
    <Layout>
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

      <section className="latest">
        <div className="wrap">
          <img src={posts[0].image.src} alt="" width={posts[0].image.width} height={posts[0].image.height} loading="lazy" />
          <div>
            <h2><a href={`/blog/${posts[0].slug}/`}>{posts[0].title}</a></h2>
            <p className="lead">{posts[0].summary}</p>
            <p><a href="/blog/">More from the blog</a></p>
          </div>
        </div>
      </section>

      <Directory />
      <PlacesMap />

      <section className="photos" aria-label="Photos from past meetups">
        {photos.map((p) => <img key={p.src} src={p.src} alt={p.alt} width="520" height="520" loading="lazy" style={{ objectPosition: p.position }} />)}
      </section>
    </Layout>
  );
}

export default App;
