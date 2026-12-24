import Dates from "../components/Dates";
import Layout from "../components/Layout";
import Signup from "../components/Signup";
import { classes, deadlines } from "../data/classes";
import { freeClasses as post, niceDate } from ".";

function FreeCodingClasses() {
  return (
    <Layout>
      <article>
        <section className="blog-top post-top">
          <div className="wrap">
            <div>
              <h1>{post.title}</h1>
              <p className="lead">
                You don't need to spend $15,000 to find out if you like coding. These five options are free or close to it, and we've listed the fine print for each one.
              </p>
              <p className="checked">By 312 Coders. Checked {niceDate(post.date)}.</p>
            </div>
            <img src={post.image.src} alt={post.image.alt} width={post.image.width} height={post.image.height} {...{ fetchpriority: "high" }} />
          </div>
        </section>

        <section className="wrap picks">
          <h2>Which one fits you?</h2>
          <dl>
            <div>
              <dt>You're just curious</dt>
              <dd>Try freeCodeCamp tonight. If you're still at it in two weeks, look at the rest.</dd>
            </div>
            <div>
              <dt>You have a job to keep</dt>
              <dd>Ask City Colleges about evening or online sections, and use your library card in between.</dd>
            </div>
            <div>
              <dt>You can go all in for a few months</dt>
              <dd>Apply to Per Scholas or i.c.stars. Both are free, full time, and built around getting a job.</dd>
            </div>
          </dl>
        </section>

        <Dates title="Deadlines to know" dates={deadlines} />

        <section className="wrap groups">
          <h2>The five options</h2>
          <ul>
            {classes.map((c) => (
              <li key={c.name}>
                <h3><a href={c.url}>{c.name}</a></h3>
                <div>
                  <p>{c.text}</p>
                  <dl>
                    <div><dt>Who</dt><dd>{c.who}</dd></div>
                    <div><dt>Cost</dt><dd>{c.cost}</dd></div>
                  </dl>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap before">
          <h2>Don't do it alone</h2>
          <p>Free courses are easy to quit, because nobody notices when you stop. Find people who will. <a href="/blog/chicago-coding-meetups/">These nine Chicago meetups</a> are active, and a few are great for beginners.</p>
          <p><strong>Before you sign up for anything,</strong> check the program's own page. Rules and dates change, and theirs beats ours.</p>
          <p><strong>Be careful with "free" bootcamps</strong> that ask for a card number, a loan, or a share of your future pay. Read every line before you sign.</p>
          <p>
            Know a good one we missed? Email <a href="mailto:312coders@gmail.com">312coders@gmail.com</a>. Nobody paid to be on this list.
          </p>
        </section>

        <section className="post-signup">
          <div className="wrap">
            <div>
              <h2>Come learn with us</h2>
              <p className="lead">312 Coders is a very chill meetup we're starting back up. We hang out at a brewery every few months and talk about tech. You don't have to be good at coding to come.</p>
            </div>
            <Signup />
          </div>
        </section>
      </article>
    </Layout>
  );
}

export default FreeCodingClasses;
