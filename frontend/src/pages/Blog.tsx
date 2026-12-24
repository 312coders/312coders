import Layout from "../components/Layout";
import { niceDate, posts } from "../posts";

function Blog() {
  return (
    <Layout>
      <section className="blog-top">
        <div className="wrap">
          <h1>The blog</h1>
          <p className="lead">Chicago people, places and projects in tech. No national news, no hot takes.</p>
        </div>
      </section>
      <section className="post-list">
        <ul className="wrap">
          {posts.map((p) => (
            <li key={p.slug}>
              <img src={p.image.src} alt="" width={p.image.width} height={p.image.height} />
              <div>
                <h2><a href={`/blog/${p.slug}/`}>{p.title}</a></h2>
                <p>{p.summary}</p>
                <p className="hint">Updated {niceDate(p.date)}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="pitch">
        <div className="wrap">
          <h2>Built something? You could be next.</h2>
          <p>Tell us about it in a few questions. We'll write it up in your words and check with you before it goes live.</p>
          <a className="button" href="/interview/">Get interviewed</a>
        </div>
      </section>
    </Layout>
  );
}

export default Blog;
