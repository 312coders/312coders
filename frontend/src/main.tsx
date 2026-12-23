import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/figtree";
import React from "react";
import { hydrateRoot, createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const root = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// The built page already contains the HTML (see scripts/prerender.mjs). In dev it's empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
