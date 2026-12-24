import Layout from "../components/Layout";
import Signup from "../components/Signup";
import group from "../assets/group-wide.webp";
import { crew } from "../data/crew";

const values = [
  ["No judging", "Job hunting, switching careers, first line of code or twenty years in. Everyone's coming from somewhere different, and that's fine."],
  ["Respect people's situations", "You never know what kind of week someone's having. Be kind, listen, and don't push."],
  ["Help where you can", "Pass along a job lead, look at someone's code, or introduce two people who should know each other."],
];

const flow = [
  ["Show up when you can", "There's no start bell. Some people will already have a drink."],
  ["Look for our flag", "It's a little one that says 312 Coders, sitting on a table."],
  ["Grab a name tag", "Find yours, or write one, and jump into a conversation."],
  ["Stay for the talk", "Sometimes someone finds a quiet corner and shows us something. Other nights we just hang out."],
];

const faq = [
  ["Who is this for?", <>Anyone who works with code or tech, or wants to. Developers, web designers, data people, product people, students, career changers.</>],
  ["Does it cost anything?", <>It's free to come. You just buy your own beer.</>],
  ["Do I have to drink?", <>Nope. Get a soda and hang out. Some places are 21 and over, so check before you come.</>],
  ["Do I need to be good at coding?", <>No. New people, designers and longtime developers are all welcome.</>],
  ["Can I teach something or show my project?", <>Please do. It doesn't have to be polished. <a href="mailto:312coders@gmail.com?subject=I%20want%20to%20show%20something">Email us</a> first so we can find you a quiet spot.</>],
  ["Should I bring my laptop?", <>Yes, if you have something to show or work on. You don't need one to hang out.</>],
  ["Can I come alone?", <>Yes. Grab a name tag and say hi. That's what they're for.</>],
  ["Can I bring a friend?", <>Yeah, for sure. No problem.</>],
  ["How often do you meet?", <>Every few months, at a different brewery or bar. <a href="/#next-event">Leave your email</a> and we'll tell you when the next one is.</>],
  ["Is there a Discord?", <>Not right now. It was a lot to manage, so we keep it to email. If you hit it off with people, swap numbers and keep talking.</>],
  ["Who do you want to interview?", <>Chicago people who make things with code or design. A first project, a side project, something for work: it all counts.</>],
  ["How do the interviews work?", <>You <a href="/interview/">answer a few questions</a>. We write it up in your words and only fix the grammar. You read it first, and nothing goes up until you say yes.</>],
  ["Can you help me find work?", <>We'll try. You can <a href="/get-listed/">get listed</a> so people hiring in Chicago can see what you do.</>],
  ["Can I help out?", <>Yes, please. We want this to be run by the community. If you'd like to write, help with the site or social media, host a night, or pick our next spot, <a href="mailto:312coders@gmail.com?subject=I%20want%20to%20help%20out">email us</a>.</>],
] as const;

function About() {
  return (
    <Layout>
      <section className="blog-top post-top">
        <div className="wrap">
          <div>
            <h1>What's a meetup like?</h1>
            <p className="lead">
              Pretty relaxed. We pick a brewery or bar, put on name tags so it's easier to remember each other, and talk. Bring your networking game if you want, but the main goal is to connect with people.
            </p>
          </div>
          <img src={group} alt="A big group of 312 Coders members at a meetup" width="1170" height="780" />
        </div>
      </section>
      <section className="flow">
        <div className="wrap">
          <h2>How the night goes</h2>
          <ol className="steps">{flow.map(([name, text]) => <li key={name}><strong>{name}</strong> {text}</li>)}</ol>
        </div>
      </section>
      <section className="picks">
        <div className="wrap">
          <h2>How we treat each other</h2>
          <dl>{values.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
          <p className="off">If something feels off, tell whoever's hosting or email <a href="mailto:312coders@gmail.com">312coders@gmail.com</a>.</p>
        </div>
      </section>
      <section className="faq" id="faq">
        <div className="wrap">
          <h2>Questions people ask</h2>
          <div>{faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>
      <section className="pitch">
        <div className="wrap">
          <h2>How it started</h2>
          <p>
            A group of us started 312 Coders a few years ago. We wanted to meet other coders in Chicago and help each other find jobs. In 2023 we built our first website together, and we've been to 20 spots around the city.
          </p>
          <p>Then it went quiet. Now we're starting it back up. These are the people who got it going:</p>
          <ul className="crew">{crew.map((c) => <li key={c.name}><a href={c.url}>{c.name}</a></li>)}</ul>
        </div>
      </section>
      <section className="post-signup"><div className="wrap"><div><h2>Come hang out</h2><p className="lead">Come alone or bring a friend.</p></div><Signup /></div></section>
    </Layout>
  );
}

export default About;
