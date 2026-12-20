"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import ThemeToggle from "@/Components/ThemeToggle";

// ============================================================
// CONTENT (edit this block, the page renders from it)
// The first project with `featured: true` gets the large card.
// Add `repo: "https://github.com/..."` to show a "Source code" link.
// ============================================================

const SMOOTH_EASE = [0.16, 1, 0.3, 1];

const GITHUB_URL = "https://github.com/abdullahweb7072";

const PROJECTS = [
  {
    title: "ChatHub",
    type: "Real-time platform",
    featured: true,
    description:
      "A real-time communication platform with messaging, presence, reactions, file sharing, games and video calling.",
    highlights: [
      "Messaging",
      "Presence",
      "Reactions",
      "File sharing",
      "Games",
      "Video calling",
    ],
    image: "/projects/chathub.PNG",
    tech: ["React", "Next.js", "Prisma", "Tailwind CSS"],
    live: "https://chathub-9bet.onrender.com",
    repo: "",
  },
  {
    title: "Image Tools",
    type: "Web utility",
    description:
      "A modern image utility platform built for a smooth, elegant experience, with powerful image-focused tools.",
    image: "/projects/img-tool.PNG",
    tech: ["Next.js", "Tailwind CSS"],
    live: "https://image-tool-project-ku6s.vercel.app/",
    repo: "",
  },
  {
    title: "Luxury Cars",
    type: "Showcase website",
    description:
      "A premium automotive experience that presents luxury vehicles through an elegant, responsive and immersive interface.",
    image: "/projects/car-site.jpg",
    tech: ["Next.js", "Tailwind CSS"],
    live: "https://abdullah-cars.netlify.app/",
    repo: "",
  },
];

// ============================================================
// SMALL COMPONENTS
// ============================================================

function Reveal({ children, delay = 0, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        delay: reduce ? 0 : delay,
        duration: reduce ? 0 : 0.8,
        ease: SMOOTH_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Tag({ children }) {
  return (
    <span className="rounded-full border border-[var(--foreground)]/10 px-3 py-1 text-xs text-[var(--foreground)]/75">
      {children}
    </span>
  );
}

function TypePill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/[0.08] px-3 py-1 text-xs font-medium text-accent-text">
      {children}
    </span>
  );
}

function ProjectImage({ project, priority, className = "" }) {
  return (
    <div
      className={`relative overflow-hidden bg-[var(--foreground)]/[0.04] ${className}`}
    >
      <Image
        src={project.image}
        alt={`${project.title} project preview`}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 700px"
        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
      />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[var(--foreground)]/10" />
    </div>
  );
}

function ProjectActions({ project, primary }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        className={
          primary
            ? "inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-accent to-accent-2 px-6 py-3 font-semibold text-white shadow-[0_10px_30px_var(--accent-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_40px_var(--accent-soft)]"
            : "inline-flex items-center justify-center rounded-lg border border-accent px-5 py-2.5 text-sm font-semibold text-accent-text transition-all duration-300 hover:bg-accent hover:text-white dark:text-white"
        }
      >
        View live project →
      </a>
      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-[var(--foreground)]/70 transition-colors duration-300 hover:text-accent-text"
        >
          Source code
        </a>
      )}
    </div>
  );
}

function FeaturedProject({ project }) {
  return (
    <article className="group grid overflow-hidden rounded-[32px] border border-[var(--foreground)]/10 bg-[var(--background)]/40 shadow-[0_25px_70px_rgba(0,0,0,0.18)] transition-colors duration-300 hover:border-accent/40 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <ProjectImage
        project={project}
        priority
        className="aspect-[16/10] lg:aspect-auto lg:min-h-[440px]"
      />

      <div className="flex flex-col justify-center p-7 sm:p-10">
        <div>
          <TypePill>{project.type}</TypePill>
        </div>
        <h2 className="mt-5 text-3xl font-black tracking-tight text-[var(--foreground)] sm:text-4xl">
          {project.title}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-[var(--foreground)]/70 sm:text-base">
          {project.description}
        </p>

        {project.highlights?.length > 0 && (
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-sm text-[var(--foreground)]/80"
              >
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                {item}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        <div className="mt-8">
          <ProjectActions project={project} primary />
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[var(--foreground)]/10 bg-[var(--background)]/40 transition-colors duration-300 hover:border-accent/40">
      <ProjectImage project={project} className="aspect-[16/10]" />

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div>
          <TypePill>{project.type}</TypePill>
        </div>
        <h2 className="mt-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
          {project.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--foreground)]/70">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        <div className="mt-auto pt-7">
          <ProjectActions project={project} />
        </div>
      </div>
    </article>
  );
}

// ============================================================
// PAGE
// ============================================================

export default function ProjectsPage() {
  const reduce = useReducedMotion();

  const featured = PROJECTS.find((p) => p.featured);
  const rest = PROJECTS.filter((p) => p !== featured);

  return (
    <section className="relative min-h-screen overflow-x-clip bg-[var(--background)] px-5 pb-28 pt-28 text-[var(--foreground)] transition-colors duration-500 sm:px-8 sm:pt-32 md:px-10">
      {/* The navbar already shows a theme toggle on desktop; keep this one for phones */}
      <div className="md:hidden">
        <ThemeToggle />
      </div>

      {/* BACKGROUND GLOWS (skipped on phones) */}
      <div className="pointer-events-none absolute left-[-120px] top-20 hidden h-72 w-72 rounded-full bg-accent/20 blur-3xl dark:bg-white/5 sm:block sm:h-96 sm:w-96 transform-gpu" />
      <div className="pointer-events-none absolute right-[-120px] top-[900px] hidden h-72 w-72 rounded-full bg-accent-2/20 blur-3xl dark:bg-white/5 sm:block sm:h-96 sm:w-96 transform-gpu" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.9, ease: SMOOTH_EASE }}
          className="mx-auto mb-14 max-w-3xl text-center md:mb-20"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-accent" />
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-text sm:text-sm">
              Selected work
            </p>
            <span className="h-px w-8 bg-accent" />
          </div>

          <h1 className="text-4xl font-black leading-tight tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl">
            Projects
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[var(--foreground)]/70 sm:text-lg">
            Applications and interfaces I’ve built from the database to the
            design. Every project has a live demo you can open.
          </p>
        </motion.div>

        {/* FEATURED */}
        {featured && (
          <Reveal>
            <FeaturedProject project={featured} />
          </Reveal>
        )}

        {/* GRID */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.1}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {/* CLOSING CTA */}
        <Reveal className="mt-20 md:mt-28">
          <div className="flex flex-col gap-7 rounded-[32px] border border-accent/20 bg-gradient-to-br from-accent/10 to-accent-2/10 p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div>
              <h2 className="text-2xl font-black text-[var(--foreground)] sm:text-3xl md:text-4xl">
                Have a project in mind?
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--foreground)]/70 sm:text-base">
                More work is on the way. Tell me what you’re building and I’ll
                get back to you.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-accent to-accent-2 px-6 py-3 font-semibold text-white shadow-[0_10px_30px_var(--accent-soft)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_var(--accent-soft)]"
              >
                Start a project →
              </Link>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-[var(--foreground)]/20 px-6 py-3 font-semibold text-[var(--foreground)]/80 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--foreground)]/40 hover:bg-[var(--foreground)]/[0.05]"
              >
                More on GitHub
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}