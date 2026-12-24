import "@fontsource/handjet/latin-800.css";
import "@fontsource-variable/figtree";
import { hydrateRoot, createRoot } from "react-dom/client";
import "./index.css";
import { render } from "./pages";

const root = document.getElementById("root")!;
const page = render(root.dataset.page ?? location.pathname.replace(/^\/|\/$/g, ""));

// The built page already contains the HTML (see scripts/prerender.mjs). In dev it's empty.
if (root.firstElementChild) hydrateRoot(root, page);
else createRoot(root).render(page);
