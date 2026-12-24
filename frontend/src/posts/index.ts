import group from "../assets/group-wide.webp";
import laptops from "../assets/meetup-laptops.webp";

// The blog. To add a post: add it here (newest first), write its page in src/posts, and add that page to src/pages.tsx.
export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string; // when it was last checked or changed, as YYYY-MM-DD
  image: { src: string; alt: string; width: number; height: number; share: string };
};

export const meetupGuide: Post = {
  slug: "chicago-coding-meetups",
  title: "9 Chicago coding meetups that are still going",
  summary: "Python, Ruby, Go, databases, civic tech, or just coffee and laptops. Who each group is for, when they meet, and what's coming up.",
  date: "2026-12-24",
  image: {
    src: laptops,
    alt: "312 Coders members around a table with their laptops open",
    width: 575,
    height: 400,
    share: "/blog/chicago-coding-meetups.jpg",
  },
};

export const freeClasses: Post = {
  slug: "free-coding-classes-chicago",
  title: "How to learn coding in Chicago for free",
  summary: "Library courses, City Colleges, full-time programs and one that pays you. Who can get in, what's really free, and what to do first.",
  date: "2026-12-24",
  image: {
    src: group,
    alt: "A big group of 312 Coders members at a meetup",
    width: 1170,
    height: 780,
    share: "/blog/free-coding-classes-chicago.jpg",
  },
};

export const posts: Post[] = [freeClasses, meetupGuide];

export const niceDate = (date: string, options: Intl.DateTimeFormatOptions = { month: "long", day: "numeric", year: "numeric" }) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { ...options, timeZone: "UTC" });
