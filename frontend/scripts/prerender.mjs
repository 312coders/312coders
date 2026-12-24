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
const preload = [/^anton-latin-400.*\.woff2$/, /^figtree-latin-wght.*\.woff2$/]
  .map((p) => `<link rel="preload" href="${find(p)}" as="font" type="font/woff2" crossorigin />`)
  .join("\n    ");

let shell = readFileSync("dist/index.html", "utf8");
shell = shell.replace(/<link rel="stylesheet"[^>]*>/, () => `${preload}\n    <style>${css}</style>`);

for (const { path, title, description, html } of built) {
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
  if (!page.includes("<h1>") || !page.includes("<style>")) throw new Error(`Prerender: /${path} came out incomplete`);
  mkdirSync(`dist/${path}`, { recursive: true });
  writeFileSync(`dist/${path ? `${path}/` : ""}index.html`, page);
}
rmSync("dist-ssr", { recursive: true });
