// Writes each finished page into dist (index.html, get-listed/index.html, ...), so search engines, link previews
// and slow phones get real content without waiting for JavaScript.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { built } from "../dist-ssr/prerender.js";

const assets = readdirSync("dist/assets");
const find = (pattern) => {
  const file = assets.find((name) => pattern.test(name));
  if (!file) throw new Error(`Prerender: nothing in dist/assets matches ${pattern}`);
  return `/assets/${file}`;
};
const css = readFileSync(`dist${find(/^index-.*\.css$/)}`, "utf8");
const preload = [/^handjet-latin-800.*\.woff2$/, /^figtree-latin-wght.*\.woff2$/]
  .map((p) => `<link rel="preload" href="${find(p)}" as="font" type="font/woff2" crossorigin />`)
  .join("\n    ");

let shell = readFileSync("dist/index.html", "utf8");
shell = shell.replace(/<link rel="stylesheet"[^>]*>/, () => `${preload}\n    <style>${css}</style>`);

for (const { path, title, description, post, html } of built) {
  let page = shell.replace('<div id="root"></div>', () => `<div id="root" data-page="${path}">${html}</div>`);
  if (path) {
    const url = `https://312coders.com/${path}/`;
    page = page
      .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
      .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, `$1${description}`)
      .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
      .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
      .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
      .replace(/\s*<meta name="claude:search"[^>]*>/, "");
  }
  if (post) {
    const url = `https://312coders.com/${path}/`;
    const image = `https://312coders.com${post.image.share}`;
    const publisher = { "@type": "Organization", name: "312 Coders", url: "https://312coders.com/" };
    const article = {
      "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description,
      image, dateModified: post.date, mainEntityOfPage: url, author: publisher, publisher,
    };
    page = page
      .replace(/(<meta property="og:type" content=")[^"]*/, "$1article")
      .replace(/(<meta property="og:image" content=")[^"]*/, `$1${image}`)
      .replace(/(<meta property="og:image:alt" content=")[^"]*/, `$1${post.image.alt}`)
      .replace(/\s*<meta property="og:image:(width|height)"[^>]*>/g, "")
      .replace("</head>", () => `  <script type="application/ld+json">${JSON.stringify(article)}</script>\n  </head>`);
  }
  if (!page.includes("<h1>") || !page.includes("<style>")) throw new Error(`Prerender: /${path} came out incomplete`);
  mkdirSync(`dist/${path}`, { recursive: true });
  writeFileSync(`dist/${path ? `${path}/` : ""}index.html`, page);
}
rmSync("dist-ssr", { recursive: true });
