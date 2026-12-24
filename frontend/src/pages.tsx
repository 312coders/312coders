import React from "react";
import App from "./App";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Breweries from "./pages/Breweries";
import GetListed from "./pages/GetListed";
import Interview from "./pages/Interview";
import { freeClasses, meetupGuide, type Post } from "./posts";
import ChicagoCodingMeetups from "./posts/ChicagoCodingMeetups";
import FreeCodingClasses from "./posts/FreeCodingClasses";

// Each page is built into its own HTML file (see scripts/prerender.mjs).
// `title` and `description` replace the ones in index.html.
type PageInfo = { Page: () => JSX.Element; title?: string; description?: string; post?: Post };
export const pages: Record<string, PageInfo> = {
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
  about: {
    Page: About,
    title: "What a 312 Coders meetup is like | 312 Coders",
    description: "Name tags, a brewery, and Chicago people who like talking about tech. What to expect, how we treat each other, common questions and how it started.",
  },
  breweries: {
    Page: Breweries,
    title: "Chicago breweries you can code at | 312 Coders",
    description: "Can you work from a Chicago brewery? See where 312 Coders has met, with scores for laptops, ambiance, beer and how easy it is to talk.",
  },
  blog: {
    Page: Blog,
    title: "Blog: Chicago coding and tech stories | 312 Coders",
    description: "Guides to Chicago's coding community, plus stories from the local developers and web designers building things here.",
  },
  [`blog/${freeClasses.slug}`]: {
    Page: FreeCodingClasses,
    title: "Free coding classes in Chicago: 5 real options | 312 Coders",
    description: "Free ways to learn coding in Chicago: library courses, City Colleges, Per Scholas, i.c.stars and freeCodeCamp. Who qualifies and what it really costs.",
    post: freeClasses,
  },
  [`blog/${meetupGuide.slug}`]: {
    Page: ChicagoCodingMeetups,
    title: "Chicago coding meetups: 9 active groups to try | 312 Coders",
    description: "Nine active Chicago coding meetups for Python, JavaScript, Ruby, Go, databases and civic tech. Who each is for, when they meet, and upcoming dates.",
    post: meetupGuide,
  },
};

export function render(path: string) {
  const { Page } = pages[path] ?? pages[""];
  return <React.StrictMode><Page /></React.StrictMode>;
}
