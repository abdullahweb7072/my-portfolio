// EDIT ME: I wrote these from the project names and tech lists only.
// Replace anything that isn't true with what you actually built, and
// add repo links. Specific, honest details beat big claims.

export const projects = [
  {
    title: "ChatHub",
    image: "/projects/chathub.PNG",
    live: "https://chathub-9bet.onrender.com",
    repo: "", // https://github.com/abdullahweb7072/...
    summary: "A chat app where people sign in, join rooms and message each other.",
    problem: "Wanted to learn how a real messaging app handles users, history and live updates.",
    highlights: [
      "Accounts and sessions backed by PostgreSQL", // TODO verify
      "Messages stored per conversation, loaded on demand", // TODO verify
      "Deployed on Render with a hosted database", // TODO verify
    ],
    role: "Design, frontend, backend",
    year: "2026",
    techs: ["Next.js", "Node.js", "PostgreSQL"],
  },
  {
    title: "Image Tools",
    image: "/projects/img-tool.PNG",
    live: "https://image-tool-project-ku6s.vercel.app/",
    repo: "",
    summary: "Small browser tools for everyday image jobs, with no sign-up.",
    problem: "Most free image tools are slow, ad-heavy or ask for an account first.",
    highlights: [
      "Upload, process and download in a few clicks", // TODO verify
      "Responsive layout that works on a phone", // TODO verify
      "Hosted on Vercel", // TODO verify
    ],
    role: "Design and development",
    year: "2026",
    techs: ["Next.js", "React", "API"],
  },
  {
    title: "Luxury Cars Site",
    image: "/projects/car-site.jpg",
    live: "https://abdullah-cars.netlify.app/",
    repo: "",
    summary: "A showroom-style landing site for a luxury car dealership concept.",
    problem: "Practice at making a visual-first site that still loads fast.",
    highlights: [
      "Large imagery with smooth scroll motion", // TODO verify
      "Fully responsive from phone to desktop", // TODO verify
      "Hosted on Netlify", // TODO verify
    ],
    role: "Design and frontend",
    year: "2025",
    techs: ["Next.js", "React", "Tailwind"],
  },
];