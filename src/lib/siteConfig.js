export const siteConfig = {
  name: "ABDULLAH",
  email: "abdullah.web7072@gmail.com",
  github: "https://github.com/yourname",
  
  resume: "/Abdullah_Babar_CV.pdf", // put the file in /public

  // jump targets in the command palette
  sections: [
    { id: "hero", label: "Top" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ],
  pages: [
    { href: "/about", label: "About page" },
    { href: "/projects", label: "All projects page" },
    { href: "/contact", label: "Contact page" },
  ],

  // the guided tour (steps whose id isn't on the page are skipped)
  tour: [
    { id: "projects", text: "These are the projects I'm proudest of. Open one for the full story." },
    { id: "skills", text: "The stack I reach for, from React to PostgreSQL." },
    { id: "experience", text: "Where I've worked and what I learned along the way." },
    { id: "contact", text: "And this is where you say hello." },
  ],
};