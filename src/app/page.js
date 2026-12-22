"use client";

import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGithub,
  FaGitAlt,
  FaServer,
  FaLock,
  FaDownload,
  FaEnvelope,
  FaLinkedinIn,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiPostgresql,
  SiExpress,
  SiTailwindcss,
  SiFramer,
  SiPostman,
  SiVercel,
} from "react-icons/si";

import ClientWrapper from "@/Components/ClientWrapper";
import ThemeToggle from "@/Components/ThemeToggle";
import DockedMascot from "@/Components/DockedMascot";
import ProjectCard from "@/Components/ProjectCard";
import { projects } from "@/data/projects";
import { about } from "@/data/about";
import { cue } from "@/lib/mascotCue";

// ============================================================
// LAZY MASCOT: three.js is loaded in its own chunk, so the page
// is interactive before the 3D scene starts.
// ============================================================

function MascotPlaceholder() {
  return (
    <div className="flex h-[550px] w-full items-center justify-center" aria-hidden>
      <div className="h-40 w-40 animate-pulse rounded-full bg-accent/20 blur-2xl" />
    </div>
  );
}

const MouseTrackingMascot = dynamic(
  () => import("@/Components/MouseTrackingMascot"),
  { ssr: false, loading: () => <MascotPlaceholder /> }
);

// ============================================================
// CONSTANTS & CONFIGURATIONS
// ============================================================

const SMOOTH_EASE = [0.16, 1, 0.3, 1];

// ------------------------------------------------------------
// SKILLS: request-flow diagram + bento grid
// Edit the copy below so every claim matches what you really do.
// ------------------------------------------------------------

const FLOW_NODES = [
  {
    key: "client",
    Icon: FaReact,
    iconColor: "text-cyan-400",
    tint: "bg-cyan-400/10",
    layer: "Client",
    title: "React & Next.js",
    desc: "Responsive, animated interfaces that request data from the API and render it.",
    tags: ["React", "Next.js", "Tailwind", "Framer Motion"],
  },
  {
    key: "server",
    Icon: FaNodeJs,
    iconColor: "text-green-500",
    tint: "bg-green-500/10",
    layer: "Server",
    title: "Node.js & Express",
    desc: "REST endpoints, authentication and the business logic between the UI and the data.",
    tags: ["REST APIs", "Authentication", "Express.js"],
  },
  {
    key: "database",
    Icon: SiPostgresql,
    iconColor: "text-blue-400",
    tint: "bg-blue-400/10",
    layer: "Database",
    title: "PostgreSQL",
    desc: "Relational schema design, queries and data integrity.",
    tags: ["Schema design", "SQL", "Relations"],
  },
];

const FLOW_LINKS = [
  { label: "REST requests" },
  { label: "SQL queries" },
];

const TOOLS = [
  { name: "Git", Icon: FaGitAlt, color: "text-orange-600" },
  { name: "GitHub", Icon: FaGithub, color: "text-[var(--foreground)]" },
  { name: "Postman", Icon: SiPostman, color: "text-orange-400" },
  { name: "Vercel", Icon: SiVercel, color: "text-[var(--foreground)]" },
];

const BACKEND_SNIPPET = `router.get("/projects", auth, async (req, res) => {
  const { rows } = await pool.query(
    "SELECT * FROM projects WHERE user_id = $1",
    [req.user.id]
  );
  res.json(rows);
});`;

// ------------------------------------------------------------
// EXPERIENCE / JOURNEY (edit this block, the section renders from it)
// For each entry: what you built, what you learned, and where to see it.
// Replace the copy with real specifics (endpoints, pages, users, load
// times) and point `link` at the matching project.
// ------------------------------------------------------------

const STATUS = {
  title: "Currently building",
  text: "Full-stack projects with the PERN stack, and open to freelance work and collaboration.",
};

const TIMELINE = [
  {
    id: "frontend",
    period: "2025",
    title: "Frontend development",
    summary:
      "Where it started: responsive, animated interfaces in React and Next.js.",
    built:
      "Responsive interfaces and interactive pages with React, Next.js, Tailwind CSS and Framer Motion.",
    learned:
      "Component structure, layout systems, and motion that supports the interface instead of distracting from it.",
    link: { label: "See frontend projects", href: "#projects" },
  },
  {
    id: "pern",
    period: "2026",
    title: "PERN stack development",
    summary:
      "Moved from the interface to the whole stack: the API and the database behind it.",
    built:
      "Full-stack applications with PostgreSQL, Express.js, React and Node.js, including REST APIs and database-driven features.",
    learned:
      "Designing schemas and API contracts, and connecting the interface to real data.",
    link: { label: "See full-stack projects", href: "#projects" },
  },
  {
    id: "present",
    period: "Now",
    live: true,
    title: "Full-stack projects",
    summary:
      "Building real applications and tightening the parts that make them production-ready.",
    built:
      "Applications with a focus on backend architecture, API design, authentication, database management and performance.",
    learned:
      "Keeping performance and polish in balance as a project grows.",
    link: { label: "See latest work", href: "#projects" },
  },
];

// ============================================================
// SMALL COMPONENTS
// ============================================================

function Chip({ Icon, color, children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--foreground)]/10 px-3 py-1.5 text-xs text-[var(--foreground)]/80 md:text-sm">
      {Icon && <Icon className={color} />}
      {children}
    </span>
  );
}

// One connector between two diagram nodes.
// Vertical on phones/tablets, horizontal from lg up.
// The line draws itself, then a request dot travels forward and a
// smaller response dot travels back. Pulses only run while the
// section is on screen and never with reduced motion.
function FlowConnector({ label, delay, active, reduce }) {
  const draw = { duration: reduce ? 0 : 0.7, delay: reduce ? 0 : delay, ease: SMOOTH_EASE };
  const pulseDelay = delay + 1.4;
  const pulse = (extra) => ({
    duration: 1.8,
    ease: "easeInOut",
    repeat: Infinity,
    repeatDelay: 1.4,
    delay: pulseDelay + extra,
    times: [0, 0.15, 0.85, 1],
  });
  const fade = [0, 1, 1, 0];

  return (
    <div className="relative flex items-center justify-center py-2 lg:py-0">
      {/* VERTICAL (below lg) */}
      <div className="relative mx-auto h-20 w-px lg:hidden">
        <motion.span
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={draw}
          className="absolute inset-0 origin-top bg-gradient-to-b from-accent to-accent-2"
        />
        {active && (
          <>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ top: ["0%", "100%"], opacity: fade }}
              transition={pulse(0)}
              className="absolute left-1/2 -ml-[3px] -mt-[3px] h-[7px] w-[7px] rounded-full bg-accent shadow-[0_0_12px_var(--accent)]"
            />
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ top: ["100%", "0%"], opacity: fade }}
              transition={pulse(1.6)}
              className="absolute left-1/2 -ml-[2px] -mt-[2px] h-[5px] w-[5px] rounded-full bg-accent-2"
            />
          </>
        )}
        <span className="absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap text-xs text-[var(--foreground)]/50">
          {label}
        </span>
      </div>

      {/* HORIZONTAL (lg and up) */}
      <div className="relative hidden h-px w-full lg:block">
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={draw}
          className="absolute inset-0 origin-left bg-gradient-to-r from-accent to-accent-2"
        />
        {active && (
          <>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ left: ["0%", "100%"], opacity: fade }}
              transition={pulse(0)}
              className="absolute top-1/2 -ml-[3px] -mt-[3px] h-[7px] w-[7px] rounded-full bg-accent shadow-[0_0_12px_var(--accent)]"
            />
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ left: ["100%", "0%"], opacity: fade }}
              transition={pulse(1.6)}
              className="absolute top-1/2 -ml-[2px] -mt-[2px] h-[5px] w-[5px] rounded-full bg-accent-2"
            />
          </>
        )}
        <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-[var(--foreground)]/50">
          {label}
        </span>
      </div>
    </div>
  );
}

function BentoTile({ className = "", children }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[28px] border border-[var(--foreground)]/10 bg-[var(--background)]/40 p-6 backdrop-blur-md transition-colors duration-300 hover:border-accent/40 md:p-7 ${className}`}
    >
      {children}
    </div>
  );
}

function TableCard({ name, rows }) {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-[var(--foreground)]/15 bg-[var(--foreground)]/[0.04] text-xs">
      <div className="border-b border-[var(--foreground)]/10 bg-accent/10 px-3 py-1.5 font-semibold text-[var(--foreground)]">
        {name}
      </div>
      <ul>
        {rows.map(([col, kind]) => (
          <li
            key={col}
            className="flex items-center justify-between gap-4 px-3 py-1.5 text-[var(--foreground)]/70"
          >
            <span>{col}</span>
            {kind && <span className="text-accent-text">{kind}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function LiveDot() {
  return (
    <span className="relative flex h-2 w-2" aria-hidden>
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
    </span>
  );
}

// ============================================================
// ABOUT SECTION (data lives in data/about.js)
// ============================================================

const aboutGridV = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const aboutTileV = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: SMOOTH_EASE } },
};

const ABOUT_LABEL = "mb-3 text-sm font-medium text-accent-text";

/** Visitor-facing local time for the timezone you set in data/about.js */
function useLocalTime(timeZone) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const read = () => {
      try {
        return new Intl.DateTimeFormat("en-US", {
          hour: "numeric",
          minute: "2-digit",
          timeZone,
        }).format(new Date());
      } catch {
        return "";
      }
    };
    setTime(read());
    const id = setInterval(() => setTime(read()), 30000);
    return () => clearInterval(id);
  }, [timeZone]);
  return time;
}

/** One bento tile, with a cursor-follow spotlight in the accent colour. */
function AboutTile({ className = "", children }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.div
      ref={ref}
      variants={aboutTileV}
      onMouseMove={onMove}
      className={`group relative overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-colors duration-500 hover:border-accent/40 sm:p-7 ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(320px circle at var(--mx,50%) var(--my,50%), rgb(var(--accent-rgb,43 140 255) / 0.14), transparent 60%)",
        }}
      />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </motion.div>
  );
}

function AboutSection() {
  const time = useLocalTime(about.location.timezone);

  return (
    <motion.section
      id="about"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      onViewportEnter={() => cue({ type: "wave", text: "That's the human." })}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: SMOOTH_EASE }}
      className="relative mx-auto mt-28 max-w-7xl px-5 sm:px-6 md:mt-40"
    >
      <div className="pointer-events-none absolute left-[10%] top-20 hidden h-[420px] w-[420px] rounded-full bg-accent/[0.05] blur-[100px] md:block" />

      <div className="relative z-10 mb-12 text-center md:mb-16">
        <h2 className="text-4xl font-black leading-tight text-[var(--foreground)] sm:text-5xl md:text-6xl">
          {about.title}
        </h2>
      </div>

      <motion.div
        variants={aboutGridV}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative z-10 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-6 lg:auto-rows-[minmax(150px,auto)]"
      >
        {/* PORTRAIT (tall) */}
        <AboutTile className="min-h-[360px] !p-0 md:col-span-2 md:row-span-2 md:min-h-[420px]">
          <div className="absolute inset-0 bg-gradient-to-b from-accent/[0.08] via-transparent to-accent-2/[0.08]" />
          <div className="relative h-full min-h-[360px] w-full md:min-h-[420px]">
            <Image
              src="/my-img-bg-removed.png"
              alt="Abdullah Babar"
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="select-none object-contain object-bottom drop-shadow-[0_25px_50px_rgba(0,0,0,0.4)]"
            />
          </div>
        </AboutTile>

        {/* BIO */}
        <AboutTile className="md:col-span-4">
          <div className="space-y-4 text-base leading-relaxed text-[var(--foreground)]/80 sm:text-lg">
            {about.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {about.stats.length > 0 && (
            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-5">
              {about.stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-xs text-[var(--foreground)]/50">{s.label}</dt>
                  <dd className="text-2xl font-bold text-[var(--foreground)]">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </AboutTile>

        {/* RIGHT NOW */}
        <AboutTile className="md:col-span-2">
          <p className={ABOUT_LABEL}>{about.now.title}</p>
          <ul className="space-y-2.5">
            {about.now.items.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm text-[var(--foreground)]/75">
                <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </AboutTile>

        {/* LOCATION, TIME, AVAILABILITY */}
        <AboutTile className="md:col-span-2">
          <p className={ABOUT_LABEL}>Based in</p>
          <p className="text-xl font-bold text-[var(--foreground)]">{about.location.city}</p>
          <p className="mt-1 min-h-[1.5rem] text-sm text-[var(--foreground)]/60">
            {time ? `${time} local time` : "\u00A0"}
          </p>
          {about.location.available && (
            <div className="mt-auto flex items-center gap-2 pt-5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-sm text-[var(--foreground)]/75">{about.location.availableText}</span>
            </div>
          )}
        </AboutTile>

        {/* STUDYING */}
        <AboutTile className="md:col-span-2">
          <p className={ABOUT_LABEL}>{about.study.title}</p>
          <p className="text-sm leading-relaxed text-[var(--foreground)]/75">{about.study.text}</p>
          <Link
            href={about.study.href}
            className="mt-auto pt-5 text-sm font-medium text-accent-text underline-offset-4 hover:underline"
          >
            {about.study.cta}
          </Link>
        </AboutTile>

        {/* FUN FACT */}
        <AboutTile className="md:col-span-2">
          <p className={ABOUT_LABEL}>{about.funFact.title}</p>
          <p className="text-sm leading-relaxed text-[var(--foreground)]/75">{about.funFact.text}</p>
        </AboutTile>

        {/* CV */}
        <AboutTile className="md:col-span-2">
          <p className={ABOUT_LABEL}>Want the details?</p>
          <p className="text-sm leading-relaxed text-[var(--foreground)]/75">
            Skills, projects and education on one page.
          </p>
          <a
            href={about.cv.href}
            download
            className="mt-auto inline-flex w-fit items-center justify-center rounded-full bg-gradient-to-r from-accent to-accent-2 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_var(--accent-soft)] transition-transform duration-200 hover:scale-[1.04] active:scale-95"
          >
            {about.cv.label}
          </a>
        </AboutTile>
      </motion.div>
    </motion.section>
  );
}

// ============================================================
// EXPERIENCE
// ============================================================

function TimelineEntry({ item, index, active, onActive, reduce }) {
  const ref = useRef(null);
  // An entry counts as "current" while it crosses the middle of the viewport.
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  const reached = index <= active;
  const current = index === active;

  return (
    <li ref={ref} className="relative pb-12 pl-10 last:pb-0 md:pl-12">
      {/* Dot on the rail: fills once reached, glows while current */}
      <span
        aria-hidden
        className={`absolute left-0 top-7 z-10 h-4 w-4 rounded-full border-2 transition-all duration-500 ${
          reached
            ? "border-accent bg-accent"
            : "border-[var(--foreground)]/25 bg-[var(--background)]"
        } ${current ? "shadow-[0_0_0_6px_var(--accent-soft)]" : ""}`}
      />

      <motion.article
        initial={{ opacity: 0, y: reduce ? 0 : 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: reduce ? 0 : 0.7, ease: SMOOTH_EASE }}
        className={`rounded-[24px] border bg-[var(--background)]/40 p-6 transition-colors duration-500 md:p-7 ${
          current ? "border-accent/40" : "border-[var(--foreground)]/10"
        }`}
      >
        <div className="flex items-center gap-2.5 text-sm text-[var(--foreground)]/60">
          {item.live && <LiveDot />}
          <span>{item.period}</span>
        </div>

        <h3 className="mt-2 text-xl font-bold text-[var(--foreground)] md:text-2xl">
          {item.title}
        </h3>
        <p className="mt-2 max-w-prose text-sm leading-relaxed text-[var(--foreground)]/70 md:text-base">
          {item.summary}
        </p>

        <dl className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-semibold text-accent-text">What I built</dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-[var(--foreground)]/70">
              {item.built}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-accent-text">What I learned</dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-[var(--foreground)]/70">
              {item.learned}
            </dd>
          </div>
        </dl>

        <Link
          href={item.link.href}
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]/80 transition-colors duration-300 hover:text-accent-text"
        >
          {item.link.label} →
        </Link>
      </motion.article>
    </li>
  );
}

function ExperienceSection() {
  const reduce = useReducedMotion();
  const listRef = useRef(null);
  const [active, setActive] = useState(0);

  // The accent line fills as the list scrolls through the viewport.
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    // No overflow-hidden here: it would break the sticky intro column.
    <section
      id="experience"
      className="relative mx-auto mt-28 max-w-6xl scroll-mt-24 px-4 sm:px-6 md:mt-40"
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        {/* STICKY INTRO */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: reduce ? 0 : 0.8, ease: SMOOTH_EASE }}
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-accent-text sm:text-sm">
            Experience
          </p>
          <h2 className="text-4xl font-black leading-tight text-[var(--foreground)] sm:text-5xl md:text-6xl">
            My journey
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--foreground)]/70 sm:text-lg">
            How I went from building interfaces to shipping complete full-stack
            applications with the PERN stack.
          </p>

          <div className="mt-8 max-w-md rounded-[24px] border border-[var(--foreground)]/10 bg-[var(--background)]/40 p-5">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[var(--foreground)]">
              <LiveDot />
              {STATUS.title}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]/70">
              {STATUS.text}
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]/80 transition-colors duration-300 hover:text-accent-text"
            >
              Get in touch →
            </Link>
          </div>
        </motion.div>

        {/* TIMELINE */}
        <div ref={listRef} className="relative">
          {/* rail: faint track + accent fill */}
          <div
            aria-hidden
            className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-[var(--foreground)]/15 to-transparent"
          />
          <motion.div
            aria-hidden
            style={{ scaleY: reduce ? 1 : progress }}
            className="absolute bottom-2 left-2 top-2 w-px origin-top bg-gradient-to-b from-accent via-accent-2 to-transparent"
          />

          <ol>
            {TIMELINE.map((item, i) => (
              <TimelineEntry
                key={item.id}
                item={item}
                index={i}
                active={active}
                onActive={setActive}
                reduce={reduce}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

// ------------------------------------------------------------
// CONTACT (edit this block, the section renders from it)
// Leave `email` or `linkedin` empty ("") to hide that row.
// ------------------------------------------------------------

const CONTACT = {
  availability: "Open to freelance work and collaboration",
  email: "", // e.g. "you@example.com" (adds an email row with a copy button)
  linkedin: "", // e.g. "https://www.linkedin.com/in/your-handle"
  github: "https://github.com/abdullahweb7072",
  cv: "/Abdullah_Babar_CV.pdf",
};

const SERVICES = [
  "Full-stack web applications",
  "REST APIs and PostgreSQL databases",
  "Animated, responsive React interfaces",
];

const ROW_CLASS =
  "group flex items-center gap-4 border-b border-[var(--foreground)]/10 py-5";

const ICON_BOX_CLASS =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--foreground)]/10 bg-[var(--foreground)]/[0.04] text-lg text-[var(--foreground)]/80 transition-colors duration-300 group-hover:border-accent/40 group-hover:text-accent-text";

const stripProtocol = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function ChannelRow({ channel }) {
  const { Icon, title, sub, href, download, external } = channel;
  const linkProps = download
    ? { download: true }
    : external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <a href={href} {...linkProps} className={ROW_CLASS}>
      <span className={ICON_BOX_CLASS}>
        <Icon />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-[var(--foreground)]">{title}</span>
        <span className="block truncate text-sm text-[var(--foreground)]/60">{sub}</span>
      </span>
      <span
        aria-hidden
        className="text-[var(--foreground)]/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent-text"
      >
        →
      </span>
    </a>
  );
}

function EmailRow({ email }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the mailto link still works.
    }
  };

  return (
    <div className={ROW_CLASS}>
      <a href={`mailto:${email}`} className="flex min-w-0 flex-1 items-center gap-4">
        <span className={ICON_BOX_CLASS}>
          <FaEnvelope />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-[var(--foreground)]">Email</span>
          <span className="block truncate text-sm text-[var(--foreground)]/60">{email}</span>
        </span>
      </a>
      <button
        type="button"
        onClick={copy}
        className="shrink-0 rounded-full border border-[var(--foreground)]/15 px-3.5 py-1.5 text-xs font-medium text-[var(--foreground)]/80 transition-colors duration-300 hover:border-accent/40 hover:text-accent-text"
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  );
}

function ContactSection() {
  const reduce = useReducedMotion();

  const channels = [
    CONTACT.github && {
      key: "github",
      Icon: FaGithub,
      title: "GitHub",
      sub: stripProtocol(CONTACT.github),
      href: CONTACT.github,
      external: true,
    },
    CONTACT.linkedin && {
      key: "linkedin",
      Icon: FaLinkedinIn,
      title: "LinkedIn",
      sub: stripProtocol(CONTACT.linkedin),
      href: CONTACT.linkedin,
      external: true,
    },
    CONTACT.cv && {
      key: "cv",
      Icon: FaDownload,
      title: "Résumé",
      sub: "Download CV (PDF)",
      href: CONTACT.cv,
      download: true,
    },
  ].filter(Boolean);

  return (
    <section
      id="contact"
      className="relative mx-auto mt-28 max-w-6xl px-4 pb-24 sm:px-6 md:mt-40 md:pb-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 hidden h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[110px] md:block transform-gpu" />

      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: reduce ? 0 : 0.8, ease: SMOOTH_EASE }}
        className="relative z-10 rounded-[32px] border border-[var(--foreground)]/10 bg-[var(--foreground)]/[0.03] p-7 sm:p-10 lg:p-14"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
          {/* LEFT: the pitch */}
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.35em] text-accent-text sm:text-sm">
              Contact
            </p>

            <h2 className="text-4xl font-black leading-[1.08] tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl">
              Have an idea? <span className="block">Let’s build it.</span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-[var(--foreground)]/70 sm:text-lg">
              I take on full-stack projects from the first database schema to the
              last animation. Tell me what you’re building and I’ll get back to you.
            </p>

            <ul className="mt-8 space-y-3">
              {SERVICES.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm text-[var(--foreground)]/80 sm:text-base"
                >
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-accent to-accent-2 px-7 py-3.5 font-semibold text-white shadow-[0_10px_30px_var(--accent-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_40px_var(--accent-soft)]"
              >
                Start a project →
              </Link>

              {CONTACT.availability && (
                <div className="flex items-center gap-2.5 text-sm text-[var(--foreground)]/70">
                  <LiveDot />
                  {CONTACT.availability}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: other ways to reach me */}
          <div>
            <p className="mb-4 text-sm font-semibold text-[var(--foreground)]/60">
              Other ways to reach me
            </p>
            <div className="border-t border-[var(--foreground)]/10">
              {CONTACT.email && <EmailRow email={CONTACT.email} />}
              {channels.map((channel, i) => (
                <motion.div
                  key={channel.key}
                  initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: reduce ? 0 : 0.15 + i * 0.08,
                    duration: reduce ? 0 : 0.6,
                    ease: SMOOTH_EASE,
                  }}
                >
                  <ChannelRow channel={channel} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default function Home() {
  const reduce = useReducedMotion();

  // The flow pulses only run while the skills section is near the viewport.
  const skillsRef = useRef(null);
  const skillsInView = useInView(skillsRef, { margin: "200px 0px 200px 0px" });
  const pulsesActive = skillsInView && !reduce;

  return (
    <ClientWrapper>
      <section className="relative min-h-screen overflow-x-clip bg-transparent transition-colors duration-500">
        {/* The navbar already shows a theme toggle on desktop; keep this one for phones */}
        <div className="md:hidden">
          <ThemeToggle />
        </div>

        {/* BACKGROUND GLOWS (large blurs are skipped on phones) */}
        <div className="pointer-events-none absolute left-[-120px] top-20 hidden h-72 w-72 rounded-full bg-accent/20 blur-3xl dark:bg-white/5 sm:block sm:h-96 sm:w-96 transform-gpu" />
        <div className="pointer-events-none absolute right-[-120px] top-[500px] hidden h-72 w-72 rounded-full bg-accent-2/20 blur-3xl dark:bg-white/5 sm:block sm:h-96 sm:w-96 transform-gpu" />

        {/* ========================================================
            HERO SECTION
        ======================================================== */}
        <section id="hero" className="relative z-10">
          <div className="mx-auto flex min-h-[auto] w-full max-w-7xl items-center px-5 pb-20 pt-28 sm:px-8 sm:pb-24 sm:pt-32 md:min-h-screen md:px-10 md:py-20">
            <div className="grid w-full grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-14 lg:gap-20">
              {/* HERO LEFT CONTENT */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: SMOOTH_EASE }}
                className="order-2 space-y-6 text-center md:order-1 md:text-left transform-gpu"
              >
                <motion.p
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.6, ease: SMOOTH_EASE }}
                  className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-text sm:text-sm"
                >
                  PERN Stack Developer
                </motion.p>

                <motion.h1
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8, ease: SMOOTH_EASE }}
                  className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[var(--foreground)] sm:text-4xl md:text-5xl lg:text-6xl xl:text-[4.2rem]"
                >
                  I build{" "}
                  <span className="text-accent-text">modern, scalable</span>{" "}
                  & animated full-stack web experiences
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8, ease: SMOOTH_EASE }}
                  className="mx-auto max-w-2xl text-base leading-relaxed text-[var(--foreground)]/70 sm:text-lg md:mx-0"
                >
                  I’m Abdullah Babar, a PERN stack developer focused on
                  building scalable full-stack applications using PostgreSQL,
                  Express.js, React and Node.js — with polished interfaces,
                  smooth motion and performance-first architecture.
                </motion.p>

                {/* TECH PILLS */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.7, ease: SMOOTH_EASE }}
                  className="flex flex-wrap justify-center gap-2 pt-1 md:justify-start"
                >
                  {["PostgreSQL", "Express.js", "React", "Node.js"].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-accent/20 bg-accent/[0.06] px-3 py-1.5 text-xs text-[var(--foreground)]/70 transition-all duration-300 hover:border-accent/40 hover:bg-accent/10"
                    >
                      {tech}
                    </span>
                  ))}
                </motion.div>

                {/* ACTION BUTTONS */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.7, ease: SMOOTH_EASE }}
                  className="flex flex-col justify-center gap-3 pt-4 sm:flex-row sm:flex-wrap md:justify-start"
                >
                  <Link
                    href="#projects"
                    className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-accent to-accent-2 px-6 py-3 font-semibold text-white shadow-[0_10px_30px_var(--accent-soft)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_var(--accent-soft)]"
                  >
                    View Work →
                  </Link>

                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-lg border border-accent px-6 py-3 font-semibold text-accent-text transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:text-white dark:text-white"
                  >
                    Contact Me →
                  </Link>

                  <a
                    href="/Abdullah_Babar_CV.pdf"
                    download
                    className="inline-flex items-center justify-center rounded-lg border border-[var(--foreground)]/20 px-6 py-3 font-semibold text-[var(--foreground)]/80 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--foreground)]/40 hover:bg-[var(--foreground)]/[0.05]"
                  >
                    Download CV →
                  </a>
                </motion.div>
              </motion.div>

              {/* HERO RIGHT: MASCOT */}
              <motion.div
                initial={{ opacity: 0, x: 40, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 1, delay: 0.15, ease: SMOOTH_EASE }}
                className="order-1 flex w-full items-center justify-center md:order-2 transform-gpu"
              >
                <div className="relative flex w-full max-w-[290px] items-center justify-center sm:max-w-[350px] md:max-w-[420px] lg:max-w-[470px]">
                  {/* GLOWS */}
                  <div className="pointer-events-none absolute bottom-[5%] left-1/2 h-[65%] w-[70%] -translate-x-1/2 rounded-full bg-accent/15 blur-[60px] dark:bg-accent/20 transform-gpu" />

                  <div className="relative z-10 w-full">
                    <MouseTrackingMascot />
                  </div>

                  <div className="pointer-events-none absolute bottom-0 left-1/2 z-0 h-7 w-[60%] -translate-x-1/2 rounded-full bg-black/15 blur-xl dark:bg-black/30 transform-gpu" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ========================================================
            ABOUT SECTION (defined above in this file)
        ======================================================== */}
        <AboutSection />

        {/* ========================================================
            PROJECTS SECTION
        ======================================================== */}
        <motion.section
          id="projects"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: SMOOTH_EASE }}
          className="relative z-10 mt-4 border-t border-[var(--foreground)]/[0.06] py-20 md:mt-8 md:py-24 transform-gpu"
        >
          <div className="pointer-events-none absolute left-1/2 top-10 hidden h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[100px] md:block transform-gpu" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: SMOOTH_EASE }}
            className="relative z-10 mx-auto mb-14 max-w-6xl px-5 text-center sm:px-6 md:mb-16"
          >
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-accent" />
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-text sm:text-sm">
                Selected Work
              </p>
              <span className="h-px w-8 bg-accent" />
            </div>

            <h2 className="text-4xl font-black leading-tight text-[var(--foreground)] sm:text-5xl md:text-6xl">
              Projects
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[var(--foreground)]/60 sm:text-base md:text-lg">
              A selection of full-stack applications built with modern
              technologies, scalable architecture and polished user
              experiences.
            </p>
          </motion.div>

          <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.12 } },
              }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
            >
              {projects.map((project, i) => (
                <ProjectCard key={project.title} project={project} index={i} />
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* ========================================================
            SKILLS SECTION (REQUEST-FLOW DIAGRAM + BENTO GRID)
        ======================================================== */}
        <section
          ref={skillsRef}
          id="skills"
          className="relative mx-auto mt-28 max-w-7xl scroll-mt-24 overflow-hidden px-4 sm:px-6 md:mt-40"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: SMOOTH_EASE }}
            className="mb-14 text-center md:mb-20"
          >
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-accent-text sm:text-sm">
              PERN Stack & Expertise
            </p>
            <h2 className="text-4xl font-black text-[var(--foreground)] sm:text-5xl md:text-7xl">
              My Skills
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base text-[var(--foreground)]/70 sm:text-lg">
              Follow a request through the stack: from the React interface to
              the Express API and into PostgreSQL, and back again.
            </p>
          </motion.div>

          {/* FLOW DIAGRAM */}
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-[1fr_minmax(80px,140px)_1fr_minmax(80px,140px)_1fr]">
              {FLOW_NODES.map((node, i) => (
                <div key={node.key} className="contents">
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      delay: reduce ? 0 : i * 0.5,
                      duration: reduce ? 0 : 0.7,
                      ease: SMOOTH_EASE,
                    }}
                    className="mx-auto w-full max-w-md lg:max-w-none"
                  >
                    <div className="h-full rounded-[28px] border border-[var(--foreground)]/10 bg-[var(--background)]/40 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.2)] backdrop-blur-md md:p-7">
                      <div className="mb-5 flex items-center justify-between gap-3">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl md:h-14 md:w-14 ${node.tint}`}
                        >
                          <node.Icon className={`text-2xl md:text-3xl ${node.iconColor}`} />
                        </div>
                        <span className="rounded-full border border-[var(--foreground)]/10 px-3 py-1 text-xs text-[var(--foreground)]/60">
                          {node.layer}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                        {node.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]/70 md:text-[15px]">
                        {node.desc}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {node.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[var(--foreground)]/10 px-2.5 py-1 text-[11px] text-[var(--foreground)]/70 md:text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  {i < FLOW_NODES.length - 1 && (
                    <FlowConnector
                      label={FLOW_LINKS[i].label}
                      delay={i * 0.5 + 0.35}
                      active={pulsesActive}
                      reduce={reduce}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* BENTO GRID */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: reduce ? 0 : 0.1 } },
            }}
            className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-5 md:mt-24 md:grid-cols-2 lg:grid-cols-6"
          >
            {/* INTERFACES (wide) */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: SMOOTH_EASE } },
              }}
              className="md:col-span-2 lg:col-span-4"
            >
              <BentoTile className="h-full">
                <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">Interfaces</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--foreground)]/70 md:text-base">
                  Responsive React and Next.js interfaces, styled with Tailwind and
                  animated with Framer Motion so interactions respond to what
                  people actually do.
                </p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <Chip Icon={FaReact} color="text-cyan-400">React</Chip>
                  <Chip Icon={SiNextdotjs} color="text-[var(--foreground)]">Next.js</Chip>
                  <Chip Icon={FaJs} color="text-yellow-400">JavaScript</Chip>
                  <Chip Icon={SiTailwindcss} color="text-sky-400">Tailwind CSS</Chip>
                  <Chip Icon={SiFramer} color="text-fuchsia-400">Framer Motion</Chip>
                  <Chip Icon={FaHtml5} color="text-orange-500">HTML5</Chip>
                  <Chip Icon={FaCss3Alt} color="text-blue-500">CSS3</Chip>
                </div>
              </BentoTile>
            </motion.div>

            {/* DATA (mini schema) */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: SMOOTH_EASE } },
              }}
              className="lg:col-span-2"
            >
              <BentoTile className="h-full">
                <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">Data</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]/70 md:text-base">
                  Relational schemas in PostgreSQL, designed around how the app
                  reads and writes.
                </p>
                <div className="mt-5 flex flex-col items-stretch gap-2" aria-hidden>
                  <TableCard
                    name="users"
                    rows={[
                      ["id", "PK"],
                      ["email", ""],
                    ]}
                  />
                  <div className="flex items-center justify-center gap-2 text-xs text-[var(--foreground)]/50">
                    <span className="h-3 w-px bg-accent/60" />
                    one to many
                    <span className="h-3 w-px bg-accent/60" />
                  </div>
                  <TableCard
                    name="projects"
                    rows={[
                      ["id", "PK"],
                      ["user_id", "FK"],
                      ["title", ""],
                    ]}
                  />
                </div>
              </BentoTile>
            </motion.div>

            {/* APIs (code) */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: SMOOTH_EASE } },
              }}
              className="lg:col-span-3"
            >
              <BentoTile className="h-full">
                <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">APIs</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]/70 md:text-base">
                  Authenticated REST endpoints on Node.js and Express, backed by
                  PostgreSQL.
                </p>
                <pre className="mt-5 overflow-x-auto rounded-xl border border-[var(--foreground)]/10 bg-[var(--foreground)]/[0.05] p-4 text-[11px] leading-relaxed text-[var(--foreground)]/80 md:text-xs">
                  <code>{BACKEND_SNIPPET}</code>
                </pre>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <Chip Icon={FaNodeJs} color="text-green-500">Node.js</Chip>
                  <Chip Icon={SiExpress} color="text-[var(--foreground)]">Express.js</Chip>
                  <Chip Icon={FaServer} color="text-emerald-400">REST APIs</Chip>
                  <Chip Icon={FaLock} color="text-amber-400">Authentication</Chip>
                </div>
              </BentoTile>
            </motion.div>

            {/* PERFORMANCE */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: SMOOTH_EASE } },
              }}
              className="lg:col-span-3"
            >
              <BentoTile className="h-full">
                <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">Performance</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]/70 md:text-base">
                  This page works the way I build: the 3D mascot loads in its own
                  chunk after the page is interactive, looping animations pause
                  when they scroll out of view, and reduced-motion settings are
                  respected.
                </p>
                <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                  {["Lazy-loaded 3D", "Paused off-screen", "Reduced motion"].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-[var(--foreground)]/10 bg-[var(--foreground)]/[0.04] px-2 py-3 text-[11px] text-[var(--foreground)]/80 md:text-xs"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </BentoTile>
            </motion.div>

            {/* WORKFLOW (tools) */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: SMOOTH_EASE } },
              }}
              className="md:col-span-2 lg:col-span-6"
            >
              <BentoTile>
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">Workflow</h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--foreground)]/70 md:text-base">
                      Version control, API testing and deployment tools I use to
                      ship.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {TOOLS.map((tool) => (
                      <Chip key={tool.name} Icon={tool.Icon} color={tool.color}>
                        {tool.name}
                      </Chip>
                    ))}
                  </div>
                </div>
              </BentoTile>
            </motion.div>
          </motion.div>
        </section>

        {/* ========================================================
            EXPERIENCE SECTION (data in TIMELINE above)
        ======================================================== */}
        <ExperienceSection />

        {/* ========================================================
            CONTACT SECTION (data in CONTACT above)
        ======================================================== */}
        <ContactSection />

        {/* small mascot that appears once the hero scrolls out of view */}
        <DockedMascot />
      </section>
    </ClientWrapper>
  );
}