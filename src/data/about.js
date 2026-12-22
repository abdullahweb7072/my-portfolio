// EDIT ME: everything the About section shows lives here.
// Lines marked TODO are placeholders I wrote without knowing your story.
// Replace them with the real thing; short and specific beats polished and vague.

export const about = {
  title: "The person behind the code",

  // TODO: first person, 2-3 short paragraphs. How you started, what you enjoy,
  // what you care about when you build.
  bio: [
    "I'm Abdullah, a full-stack developer who likes building the whole thing: the database, the API and the interface people actually touch.",
    "I started with front-end work and kept pulling on the thread until I was designing schemas and writing REST APIs too. I care about apps that feel quick and look considered.",
  ],

  // Only real numbers. Leave the array empty to hide the row.
  stats: [
    // { value: "3", label: "projects live" },
    // { value: "2025", label: "started coding" },
  ],

  // TODO: update this every month or so, it tells visitors you're active.
  now: {
    title: "Right now",
    items: [
      "Building full-stack projects with PostgreSQL and Express",
      "Improving auth and API design",
      "Polishing this portfolio",
    ],
  },

  // timezone: an IANA name, e.g. "Europe/London", "America/New_York", "Asia/Dubai".
  location: {
    city: "Multan, Pakistan", // TODO
    timezone: "Asia/karachi", // TODO
    available: true,
    availableText: "Open to work", // TODO e.g. "Open to freelance and junior roles"
  },

  // TODO: what you study / where. Links to your /academic page.
  study: {
    title: "Studying",
    text: "Computer science alongside building real projects.",
    href: "/academic",
    cta: "See academic page",
  },

  // TODO: something human. Hobby, habit, odd skill.
  funFact: {
    title: "Fun fact",
    text: "The robot in the hero has opinions. Poke its antenna and it changes the whole site's color.",
  },

  cv: { href: "/Abdullah_Babar_CV.pdf", label: "Download CV" },
};