import { renderToString } from "react-dom/server";
import { pages, render } from "./pages";

export const built = Object.entries(pages).map(([path, { title, description }]) => ({
  path,
  title,
  description,
  html: renderToString(render(path)),
}));
