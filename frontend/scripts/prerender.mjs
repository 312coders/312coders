// Writes the finished page into dist/index.html, so search engines, link previews
// and slow phones get real content without waiting for JavaScript.
import { readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { html } from "../dist-ssr/prerender.js";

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

let page = readFileSync("dist/index.html", "utf8");
page = page.replace(/<link rel="stylesheet"[^>]*>/, () => `${preload}\n    <style>${css}</style>`);
page = page.replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
if (!page.includes("<h1>") || !page.includes("<style>")) throw new Error("Prerender: page came out incomplete");

writeFileSync("dist/index.html", page);
rmSync("dist-ssr", { recursive: true });
