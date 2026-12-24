import Dates from "../components/Dates";
import Layout from "../components/Layout";
import Signup from "../components/Signup";
import { groups, upcoming } from "../data/meetups";
import { meetupGuide as post, niceDate } from ".";

const anchor = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, "-");

function ChicagoCodingMeetups() {
  return (
    <Layout>
      <article>
        <section className="blog-top post-top">
          <div className="wrap">
            <div>
              <h1>{post.title}</h1>
              <p className="lead">
                Search for a meetup and half of what you find has been quiet for years. These nine all met this fall or winter. Most already have a date in January.
              </p>
              <p className="checked">By 312 Coders. Checked {niceDate(post.date)}.</p>
            </div>
            <img src={post.image.src} alt={post.image.alt} width={post.image.width} height={post.image.height} {...{ fetchpriority: "high" }} />
          </div>
        </section>

        <section className="wrap picks">
          <h2>Not sure? Start here</h2>
          <dl>
            <div>
              <dt>You're new, or going alone</dt>
              <dd><a href="#chicago-code-and-coffee">Chicago Code and Coffee</a>. No lecture, and people of every skill level come.</dd>
            </div>
            <div>
              <dt>You want your code to help the city</dt>
              <dd><a href="#chi-hack-night">Chi Hack Night</a>. Bring an idea, or join a project that's already going.</dd>
            </div>
            <div>
              <dt>You design or build websites</dt>
              <dd><a href="#digital-delivery-chicago">Digital Delivery Chicago</a>. Designers and developers in the same room.</dd>
            </div>
          </dl>
        </section>

        <Dates title="Coming up" dates={upcoming} />

        <section className="wrap groups">
          <h2>The nine groups</h2>
          <ul>
            {groups.map((g) => (
              <li key={g.name} id={anchor(g.name)}>
                <h3><a href={g.url}>{g.name}</a></h3>
                <div>
                  <p>{g.text}</p>
                  <dl>
                    <div><dt>When</dt><dd>{g.when}</dd></div>
                    <div><dt>Where</dt><dd>{g.where}</dd></div>
                  </dl>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap before">
          <h2>Before you go</h2>
          <p><strong>RSVP.</strong> Some rooms have a limit, and hosts use the count to order food.</p>
          <p><strong>Check the page that day.</strong> Dates and rooms move. ChiPy's December meeting was a week later than usual.</p>
          <p><strong>Have one sentence ready.</strong> What you're working on, or what you want to learn. That's all it takes to start a conversation.</p>
          <p>
            Run a group we missed, or see something out of date? Email <a href="mailto:312coders@gmail.com">312coders@gmail.com</a>. Nobody paid to be on this list.
          </p>
        </section>

        <section className="post-signup">
          <div className="wrap">
            <div>
              <h2>And then there's us</h2>
              <p className="lead">Full disclosure: we're one of the groups that went quiet. We ran 312 Coders a few years ago, and now we want to start it back up.</p>
              <p className="lead">It's very casual. We meet at a brewery every few months, hang out, and talk about coding and tech. That's the whole plan. Leave your email and we'll tell you when the first one is.</p>
            </div>
            <Signup />
          </div>
        </section>
      </article>
    </Layout>
  );
}

export default ChicagoCodingMeetups;
