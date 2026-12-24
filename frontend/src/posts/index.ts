import toast from "../assets/meetup-toast.webp";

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
    src: toast,
    alt: "312 Coders members toasting with wrapped sandwiches over their laptops",
    width: 889,
    height: 590,
    share: "/blog/chicago-coding-meetups.jpg",
  },
};

export const posts: Post[] = [meetupGuide];

export const niceDate = (date: string, options: Intl.DateTimeFormatOptions = { month: "long", day: "numeric", year: "numeric" }) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { ...options, timeZone: "UTC" });
