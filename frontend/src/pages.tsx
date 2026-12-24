import React from "react";
import App from "./App";
import GetListed from "./pages/GetListed";
import Interview from "./pages/Interview";

// Each page is built into its own HTML file (see scripts/prerender.mjs).
// `title` and `description` replace the ones in index.html.
export const pages: Record<string, { Page: () => JSX.Element; title?: string; description?: string }> = {
  "": { Page: App },
  "get-listed": {
    Page: GetListed,
    title: "Get listed | 312 Coders",
    description: "Chicago coder or web designer open to work? Add yourself to the 312 Coders directory.",
  },
  interview: {
    Page: Interview,
    title: "Get interviewed | 312 Coders",
    description: "Built something? Tell 312 Coders about it and we'll share your story with the Chicago coding community.",
  },
};

export function render(path: string) {
  const { Page } = pages[path] ?? pages[""];
  return <React.StrictMode><Page /></React.StrictMode>;
}
