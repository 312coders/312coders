// Everything in the free classes guide. After checking the programs again, change `date` for the guide in src/posts/index.ts too.

const perScholas = "https://perscholas.org/courses/software-engineer/chicago/";

export const deadlines = [
  { date: "2027-03-15", group: "Per Scholas", what: "Apply for the spring class", where: "Starts March 29. Hybrid, with in-person days at Gary Comer Youth Center.", url: perScholas },
  { date: "2027-04-26", group: "Per Scholas", what: "Apply for the summer class", where: "Starts May 10. Fully remote.", url: perScholas },
];

export const classes = [
  {
    name: "freeCodeCamp",
    url: "https://www.freecodecamp.org/",
    text: "Start here if you've never written code. Lessons run in your browser, and you build small projects as you go. The certifications are free too. Give it two weeks before you commit to anything bigger.",
    who: "Anyone",
    cost: "Free, no catch",
  },
  {
    name: "LinkedIn Learning, with a library card",
    url: "https://www.chipublib.org/blogs/post/build-your-digital-skills-with-library-resources/",
    text: "Your Chicago Public Library card gets you thousands of video courses, coding included, in English, Spanish and Chinese. Sign in with your card number and PIN. It's best when you want someone to explain one topic clearly.",
    who: "Library cardholders",
    cost: "Free with your card",
  },
  {
    name: "City Colleges, through Future Ready",
    url: "https://pages.ccc.edu/futureready/",
    text: "Real college classes with a certificate at the end. Web Development and Software Development both take two semesters, and all seven colleges offer them. You have to file the FAFSA first, or a different form if you're undocumented.",
    who: "Chicago residents who are new to City Colleges, or have been away for two fall or spring semesters",
    cost: "Tuition is covered. Books and other fees aren't.",
  },
  {
    name: "Per Scholas",
    url: perScholas,
    text: "Fifteen weeks of full-time web development: HTML, CSS, JavaScript, React and Node, plus help with your resume and interviews. Plan on 35 hours a week in class and 10 to 20 more on your own, so it's hard to do alongside a job.",
    who: "18 or older with a high school diploma or GED, allowed to work in the US, and under their income limit",
    cost: "Free, but you aren't paid while you train",
  },
  {
    name: "i.c.stars",
    url: "https://www.icstars.org/location/chicago/",
    text: "This one pays you to learn. You work in teams on real projects using JavaScript, HTML, CSS, C# and SQL, then get two years of support. It's intense: their application lists 8 am to 8 pm, Monday to Friday, for about four months. Go to an info session before you decide.",
    who: "18 or older with financial need and a high school diploma or GED. Not open to people with a bachelor's degree or a past coding bootcamp.",
    cost: "Free, with a weekly stipend",
  },
];
