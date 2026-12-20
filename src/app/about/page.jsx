"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import CountUp from "react-countup";
import { FaReact, FaNodeJs, FaBolt } from "react-icons/fa";
import { SiPostgresql } from "react-icons/si";

import ThemeToggle from "@/Components/ThemeToggle";

// ============================================================
// CONTENT (edit this block, the page renders from it)
// ============================================================

const SMOOTH_EASE = [0.16, 1, 0.3, 1];

const STATUS_TEXT = "Currently building digital products";

const STACK_LAYERS = [
  {
    title: "Interface",
    Icon: FaReact,
    iconColor: "text-cyan-400",
    tint: "bg-cyan-400/10",
    desc: "Polished, responsive interfaces with motion that responds to the person using them.",
    tools: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "GSAP"],
  },
  {
    title: "Backend & tooling",
    Icon: FaNodeJs,
    iconColor: "text-green-500",
    tint: "bg-green-500/10",
    desc: "APIs and application logic that connect the interface to the data.",
    tools: ["Node.js", "Express.js", "REST APIs", "Git"],
  },
  {
    title: "Database",
    Icon: SiPostgresql,
    iconColor: "text-blue-400",
    tint: "bg-blue-400/10",
    desc: "Relational data modelled in PostgreSQL and queried through Prisma.",
    tools: ["PostgreSQL", "Prisma"],
  },
  {
    title: "Real-time",
    Icon: FaBolt,
    iconColor: "text-amber-400",
    tint: "bg-amber-400/10",
    desc: "Live features such as instant updates, built with Socket.IO.",
    tools: ["Socket.IO"],
  },
];

// The technology count is derived from the list above, so it stays true.
const TECH_COUNT = STACK_LAYERS.reduce((n, layer) => n + layer.tools.length, 0);

const STATS = [
  { number: 10, suffix: "+", label: "Projects built" },
  { number: 1, suffix: "+", label: "Years of learning" },
  { number: TECH_COUNT, suffix: "", label: "Technologies in my stack" },
];

// ============================================================
// SMALL COMPONENTS
// ============================================================

function LiveDot() {
  return (
    <span className="relative flex h-2 w-2" aria-hidden>
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
    </span>
  );
}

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

// ============================================================
// PAGE
// ============================================================

export default function AboutPage() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-screen overflow-x-clip bg-[var(--background)] px-5 pb-28 pt-28 font-sans text-[var(--foreground)] transition-colors duration-500 sm:px-8 sm:pt-32 md:px-10">
      {/* The navbar already shows a theme toggle on desktop; keep this one for phones */}
      <div className="md:hidden">
        <ThemeToggle />
      </div>

      {/* BACKGROUND GLOWS (skipped on phones) */}
      <div className="pointer-events-none absolute left-[-120px] top-20 hidden h-72 w-72 rounded-full bg-accent/20 blur-3xl dark:bg-white/5 sm:block sm:h-96 sm:w-96 transform-gpu" />
      <div className="pointer-events-none absolute right-[-120px] top-[700px] hidden h-72 w-72 rounded-full bg-accent-2/20 blur-3xl dark:bg-white/5 sm:block sm:h-96 sm:w-96 transform-gpu" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* ====================================================
            HERO
        ==================================================== */}
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          {/* TEXT */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.9, ease: SMOOTH_EASE }}
            className="order-2 text-center lg:order-1 lg:text-left"
          >
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-accent-text sm:text-sm">
              About me
            </p>

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">
              I build from the{" "}
              <span className="text-accent-text">interface to the database.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-[var(--foreground)]/70 sm:text-lg lg:mx-0">
              I’m Abdullah Babar, a full-stack developer focused on building
              modern, scalable and interactive web applications with React,
              Next.js, Node.js and Express.
            </p>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[var(--foreground)]/70 sm:text-lg lg:mx-0">
              On the data side I work with PostgreSQL, Prisma and REST APIs, and
              I build real-time features with Socket.IO. I enjoy the whole
              process: designing the interface, adding motion, building the API
              and connecting it all into one finished product.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap lg:justify-start">
              <Link
                href="/#projects"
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
            </div>
          </motion.div>

          {/* PHOTO */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 24, scale: reduce ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: reduce ? 0 : 1,
              delay: reduce ? 0 : 0.15,
              ease: SMOOTH_EASE,
            }}
            className="order-1 flex justify-center lg:order-2 lg:justify-end"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[400px]">
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[70px] transform-gpu" />

              <div className="group relative overflow-hidden rounded-[32px] border border-[var(--foreground)]/10 bg-[var(--background)]/60 shadow-[0_25px_70px_rgba(0,0,0,0.25)]">
                <div className="relative h-[380px] overflow-hidden md:h-[460px]">
                  <Image
                    src="/myimg.jpeg"
                    alt="Abdullah Babar, full-stack developer"
                    fill
                    priority
                    sizes="(max-width: 768px) 320px, 400px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h2 className="text-2xl font-bold text-white md:text-3xl">
                      Abdullah Babar
                    </h2>
                    <p className="mt-1 text-sm text-white/75">
                      Full-stack developer
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 border-t border-[var(--foreground)]/10 px-6 py-4 text-sm text-[var(--foreground)]/80">
                  <LiveDot />
                  {STATUS_TEXT}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ====================================================
            STATS
        ==================================================== */}
        <Reveal className="mt-24 grid gap-5 md:mt-32 md:grid-cols-3">
          {STATS.map((item) => (
            <div
              key={item.label}
              className="rounded-[24px] border border-[var(--foreground)]/10 bg-[var(--background)]/40 p-7 text-center transition-colors duration-300 hover:border-accent/40"
            >
              <p className="text-5xl font-black tracking-tight text-accent-text md:text-6xl">
                <CountUp
                  end={item.number}
                  duration={reduce ? 0 : 2.2}
                  enableScrollSpy
                  scrollSpyOnce
                />
                {item.suffix}
              </p>
              <p className="mt-3 text-sm font-medium text-[var(--foreground)]/70 md:text-base">
                {item.label}
              </p>
            </div>
          ))}
        </Reveal>

        {/* ====================================================
            APPROACH + STACK
        ==================================================== */}
        <Reveal className="mt-20 md:mt-28">
          <div className="rounded-[32px] border border-[var(--foreground)]/10 bg-[var(--foreground)]/[0.03] p-7 sm:p-10 lg:p-14">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent-text sm:text-sm">
              My approach
            </p>
            <h2 className="text-3xl font-black leading-tight text-[var(--foreground)] sm:text-4xl md:text-5xl">
              Full-stack thinking.
              <span className="block text-accent-text">Complete products.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--foreground)]/70 sm:text-lg">
              I don’t see frontend and backend as separate worlds. I enjoy
              connecting the two: designing the experience, writing the
              application logic, building the APIs and structuring the database
              so everything works together reliably.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STACK_LAYERS.map((layer) => (
                <div
                  key={layer.title}
                  className="flex flex-col rounded-2xl border border-[var(--foreground)]/10 bg-[var(--background)]/40 p-5 transition-colors duration-300 hover:border-accent/40"
                >
                  <div
                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-2xl ${layer.tint}`}
                  >
                    <layer.Icon className={`text-xl ${layer.iconColor}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--foreground)]">
                    {layer.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]/70">
                    {layer.desc}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2 pt-1">
                    {layer.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-[var(--foreground)]/10 px-2.5 py-1 text-[11px] text-[var(--foreground)]/75"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* ====================================================
            CLOSING CTA
        ==================================================== */}
        <Reveal className="mt-20 md:mt-28">
          <div className="flex flex-col gap-7 rounded-[32px] border border-accent/20 bg-gradient-to-br from-accent/10 to-accent-2/10 p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div>
              <h2 className="text-2xl font-black text-[var(--foreground)] sm:text-3xl md:text-4xl">
                Want to build something together?
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--foreground)]/70 sm:text-base">
                Tell me about your idea and I’ll get back to you.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-accent to-accent-2 px-6 py-3 font-semibold text-white shadow-[0_10px_30px_var(--accent-soft)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_var(--accent-soft)]"
              >
                Start a project →
              </Link>
              <Link
                href="/#projects"
                className="inline-flex items-center justify-center rounded-lg border border-[var(--foreground)]/20 px-6 py-3 font-semibold text-[var(--foreground)]/80 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--foreground)]/40 hover:bg-[var(--foreground)]/[0.05]"
              >
                See my work
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}