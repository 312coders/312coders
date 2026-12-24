import { renderToString } from "react-dom/server";
import { pages, render } from "./pages";

export const built = Object.entries(pages).map(([path, { title, description, post }]) => ({
  path,
  title,
  description,
  post,
  html: renderToString(render(path)),
}));
