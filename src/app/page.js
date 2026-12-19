"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGithub,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiPostgresql,
  SiExpress,
} from "react-icons/si";

import ClientWrapper from "@/Components/ClientWrapper";
import ThemeToggle from "@/Components/ThemeToggle";
import MouseTrackingMascot from "@/Components/MouseTrackingMascot";

// ============================================================
// CONSTANTS & CONFIGURATIONS
// ============================================================

const SMOOTH_EASE = [0.16, 1, 0.3, 1];

const SPRING_HOVER = {
  type: "spring",
  stiffness: 180,
  damping: 22,
  mass: 0.8,
};

const STACK_MARQUEE_ITEMS = [
  { icon: <SiPostgresql className="text-blue-400" />, name: "PostgreSQL" },
  { icon: <SiExpress className="text-[var(--foreground)]" />, name: "Express.js" },
  { icon: <FaReact className="text-cyan-400" />, name: "React" },
  { icon: <FaNodeJs className="text-green-500" />, name: "Node.js" },
  { icon: <SiNextdotjs className="text-[var(--foreground)]" />, name: "Next.js" },
  { icon: <FaJs className="text-yellow-400" />, name: "JavaScript" },
  { icon: <FaHtml5 className="text-orange-500" />, name: "HTML5" },
  { icon: <FaCss3Alt className="text-blue-500" />, name: "CSS3" },
];

export default function Home() {
  const [expanded, setExpanded] = useState(false);

  // ============================================================
  // PROJECTS DATA
  // ============================================================

  const projects = [
    {
      title: "ChatHub",
      image: "/projects/chathub.PNG",
      live: "https://chathub-9bet.onrender.com",
      techs: ["Next.js", "Node.js", "PostgreSQL"],
    },
    {
      title: "Image Tools",
      image: "/projects/img-tool.PNG",
      live: "https://image-tool-project-ku6s.vercel.app/",
      techs: ["Next.js", "React", "API"],
    },
    {
      title: "Luxury Cars Site",
      image: "/projects/car-site.jpg",
      live: "https://abdullah-cars.netlify.app/",
      techs: ["Next.js", "React", "Tailwind"],
    },
  ];

  // ============================================================
  // PERN STACK ORBITAL DATA
  // ============================================================

  const pernSkills = [
    {
      icon: <SiPostgresql className="text-blue-400 text-3xl md:text-5xl" />,
      name: "PostgreSQL",
      angle: 0,
    },
    {
      icon: <SiExpress className="text-[var(--foreground)] text-3xl md:text-5xl" />,
      name: "Express.js",
      angle: 45,
    },
    {
      icon: <FaReact className="text-cyan-400 text-3xl md:text-5xl" />,
      name: "React",
      angle: 90,
    },
    {
      icon: <FaNodeJs className="text-green-500 text-3xl md:text-5xl" />,
      name: "Node.js",
      angle: 135,
    },
    {
      icon: <SiNextdotjs className="text-[var(--foreground)] text-3xl md:text-5xl" />,
      name: "Next.js",
      angle: 180,
    },
    {
      icon: <FaJs className="text-yellow-400 text-3xl md:text-5xl" />,
      name: "JavaScript",
      angle: 225,
    },
    {
      icon: <FaHtml5 className="text-orange-500 text-3xl md:text-5xl" />,
      name: "HTML5",
      angle: 270,
    },
    {
      icon: <FaCss3Alt className="text-blue-500 text-3xl md:text-5xl" />,
      name: "CSS3",
      angle: 315,
    },
  ];

  return (
    <ClientWrapper>
      <section className="relative min-h-screen overflow-x-hidden bg-transparent transition-colors duration-500">
        <ThemeToggle />

        {/* BACKGROUND GLOWS */}
        <div className="pointer-events-none absolute left-[-120px] top-20 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl dark:bg-white/5 sm:h-96 sm:w-96 transform-gpu" />
        <div className="pointer-events-none absolute right-[-120px] top-[500px] h-72 w-72 rounded-full bg-purple-300/20 blur-3xl dark:bg-white/5 sm:h-96 sm:w-96 transform-gpu" />

        {/* ========================================================
            HERO SECTION
        ======================================================== */}
        <section className="relative z-10">
          <div className="mx-auto flex min-h-[auto] w-full max-w-7xl items-center px-5 pb-20 pt-28 sm:px-8 sm:pb-24 sm:pt-32 md:min-h-screen md:px-10 md:py-20">
            <div className="grid w-full grid-cols-1  items-center gap-12 md:grid-cols-2 md:gap-14 lg:gap-20">
              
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
                  className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-500 sm:text-sm"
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
                  <span className="text-blue-600 dark:text-blue-400">
                    modern, scalable
                  </span>{" "}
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
                      className="rounded-full border border-blue-500/20 bg-blue-500/[0.06] px-3 py-1.5 text-xs text-[var(--foreground)]/70 backdrop-blur-xl transition-all duration-300 hover:border-blue-500/40 hover:bg-blue-500/10"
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
                    className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 px-6 py-3 font-semibold text-white shadow-[0_10px_30px_rgba(37,99,235,0.15)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(37,99,235,0.3)]"
                  >
                    View Work →
                  </Link>

                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-lg border border-blue-500 px-6 py-3 font-semibold text-blue-600 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-600 hover:text-white dark:text-white"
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

              {/* HERO RIGHT PORTRAIT */}
              <motion.div
                initial={{ opacity: 0, x: 40, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 1, delay: 0.15, ease: SMOOTH_EASE }}
                className="order-1 flex w-full items-center justify-center md:order-2 transform-gpu"
              >
                <div className="relative flex w-full max-w-[290px] items-center justify-center sm:max-w-[350px] md:max-w-[420px] lg:max-w-[470px]">
                  
                  {/* GLOWS */}
                  <div className="pointer-events-none absolute bottom-[5%] left-1/2 h-[65%] w-[70%] -translate-x-1/2 rounded-full bg-blue-500/15 blur-[90px] dark:bg-blue-500/20 transform-gpu" />
                  <div className="pointer-events-none absolute bottom-[15%] left-1/2 h-[40%] w-[45%] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[70px] transform-gpu" />

                

                  {/* HERO IMAGE */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="relative z-10 w-full transform-gpu will-change-transform"
                  >
                    <MouseTrackingMascot />
                  </motion.div>

                  <div className="pointer-events-none absolute bottom-0 left-1/2 z-0 h-7 w-[60%] -translate-x-1/2 rounded-full bg-black/15 blur-2xl dark:bg-black/30 transform-gpu" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ========================================================
            PROJECTS SECTION
        ======================================================== */}
        <motion.section
          id="projects"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: SMOOTH_EASE }}
          className="relative z-10 mt-4 border-t border-white/[0.06] py-20 md:mt-8 md:py-24 transform-gpu"
        >
          <div className="pointer-events-none absolute left-1/2 top-10 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-blue-500/[0.06] blur-[120px] transform-gpu" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-purple-500/[0.05] blur-[100px] transform-gpu" />

          {/* SECTION HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: SMOOTH_EASE }}
            className="relative z-10 mx-auto mb-14 max-w-6xl px-5 text-center sm:px-6 md:mb-16"
          >
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-blue-500" />
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-500 sm:text-sm">
                Selected Work
              </p>
              <span className="h-px w-8 bg-blue-500" />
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

          {/* PROJECTS GRID */}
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
                <motion.div
                  key={project.title}
                  variants={{
                    hidden: { opacity: 0, y: 35 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.7, ease: SMOOTH_EASE },
                    },
                  }}
                  className="transform-gpu"
                >
                  <Link
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <motion.article
                      whileHover={{ y: -8 }}
                      transition={SPRING_HOVER}
                      className="relative h-full overflow-hidden rounded-[24px] border border-white/[0.09] bg-white/[0.025] shadow-[0_20px_60px_rgba(0,0,0,0.22)] backdrop-blur-2xl transition-all duration-500 group-hover:border-blue-500/30 group-hover:shadow-[0_30px_80px_rgba(0,0,0,0.35)] transform-gpu"
                    >
                      <div className="relative h-[220px] overflow-hidden sm:h-[250px]">
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.6, ease: SMOOTH_EASE }}
                          className="absolute inset-0 transform-gpu"
                        >
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover brightness-[0.72] saturate-[0.85] transition-all duration-500 group-hover:brightness-[0.9] group-hover:saturate-100"
                          />
                        </motion.div>

                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                        {/* NUMBER */}
                        <div className="absolute left-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-black/40 backdrop-blur-xl">
                          <span className="text-xs font-bold text-white/80">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>

                        {/* EXTERNAL ICON */}
                        <div className="absolute right-4 top-4 z-20 flex h-10 w-10 translate-y-2 items-center justify-center rounded-xl border border-white/15 bg-black/40 opacity-0 backdrop-blur-xl transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          <span className="text-lg text-white">↗</span>
                        </div>

                        {/* CATEGORY */}
                        <div className="absolute bottom-5 left-5 right-5 z-20">
                          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-white/70 backdrop-blur-xl">
                            Full-Stack Project
                          </span>
                        </div>
                      </div>

                      {/* CARD BODY */}
                      <div className="p-5 sm:p-6">
                        <h3 className="text-xl font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-blue-500 sm:text-2xl">
                          {project.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]/55">
                          Modern web application focused on performance, responsive design and interactive user experience.
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.techs.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[10px] text-[var(--foreground)]/55 transition-all duration-300 group-hover:border-blue-500/20 group-hover:text-[var(--foreground)]/70 sm:text-[11px]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="my-5 h-px bg-white/[0.07]" />

                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-[var(--foreground)]/45 transition-colors duration-300 group-hover:text-blue-500">
                            View Project
                          </span>
                          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[var(--foreground)]/50 transition-all duration-300 group-hover:translate-x-1 group-hover:border-blue-500/40 group-hover:text-blue-500">
                            →
                          </span>
                        </div>
                      </div>

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-500/[0.05] via-transparent to-purple-500/[0.04] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    </motion.article>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* ========================================================
            ABOUT SECTION
        ======================================================== */}
        <motion.section
          id="about"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: SMOOTH_EASE }}
          className="relative mx-auto mt-28 max-w-7xl px-6 md:mt-40 transform-gpu"
        >
          <div className="pointer-events-none absolute left-[10%] top-20 h-[420px] w-[420px] rounded-full bg-blue-500/[0.05] blur-[130px] transform-gpu" />
          <div className="pointer-events-none absolute bottom-0 right-[5%] h-[380px] w-[380px] rounded-full bg-purple-500/[0.04] blur-[130px] transform-gpu" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: SMOOTH_EASE }}
            className="relative z-10 mb-16 text-center md:mb-24"
          >
            <p className="mb-4 text-xs uppercase tracking-[0.4em] text-blue-500 sm:text-sm">
              About Me
            </p>
            <h2 className="text-4xl font-black leading-tight text-[var(--foreground)] sm:text-5xl md:text-7xl">
              Building <span className="block">full-stack experiences</span>
            </h2>
          </motion.div>

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
            {/* LEFT PROFILE CARD */}
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: SMOOTH_EASE }}
              className="relative flex items-center justify-center transform-gpu"
            >
              <motion.div
                whileHover={{ y: -6 }}
                transition={SPRING_HOVER}
                className="group relative h-[480px] w-full max-w-[470px] overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.02] backdrop-blur-2xl shadow-[0_35px_100px_rgba(0,0,0,0.25)] sm:h-[590px] transform-gpu"
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-500/[0.05] via-transparent to-purple-500/[0.05]" />
                <div className="pointer-events-none absolute -top-28 left-1/2 h-[330px] w-[330px] -translate-x-1/2 rounded-full bg-blue-500/[0.10] blur-[100px] transform-gpu" />

                {/* HEADER */}
                <div className="absolute left-0 right-0 top-0 z-30 flex items-center justify-between border-b border-white/[0.07] px-6 py-5 sm:px-8">
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_14px_rgba(59,130,246,0.9)]" />
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--foreground)]/50 sm:text-xs">
                      01 / About
                    </span>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--foreground)]/30 sm:text-xs">
                    PERN
                  </span>
                </div>

                {/* PORTRAIT IMAGE */}
                <div className="absolute bottom-[110px] inset-x-0 top-[70px] flex items-end justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.04, 1], opacity: [0.25, 0.38, 0.25] }}
                    transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                    className="absolute bottom-8 h-[350px] w-[260px] rounded-full bg-blue-500/[0.10] blur-[80px] sm:h-[410px] sm:w-[310px] transform-gpu"
                  />
                  <div className="absolute bottom-0 h-[150px] w-[200px] rounded-full bg-purple-500/[0.06] blur-[65px] transform-gpu" />

                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                    className="relative z-20 flex h-full items-end justify-center transform-gpu will-change-transform"
                  >
                    <Image
                      src="/my-img-bg-removed.png"
                      alt="Abdullah Babar"
                      width={420}
                      height={620}
                      priority
                      className="h-[92%] w-auto max-w-[95%] select-none object-contain drop-shadow-[0_35px_70px_rgba(0,0,0,0.45)]"
                    />
                  </motion.div>
                </div>

                {/* CORNER BORDERS */}
                <div className="pointer-events-none absolute left-0 top-0 h-16 w-16 rounded-tl-[36px] border-l-2 border-t-2 border-blue-500/60" />
                <div className="pointer-events-none absolute right-0 top-0 h-16 w-16 rounded-tr-[36px] border-r border-t border-white/20" />
                <div className="pointer-events-none absolute bottom-0 left-0 h-16 w-16 rounded-bl-[36px] border-b border-l border-white/20" />
                <div className="pointer-events-none absolute bottom-0 right-0 h-16 w-16 rounded-br-[36px] border-b-2 border-r-2 border-purple-500/60" />

                {/* BOTTOM CAPTION */}
                <div className="absolute bottom-0 left-0 right-0 z-30 border-t border-white/[0.07] bg-[var(--background)]/20 px-6 py-4 backdrop-blur-xl sm:px-8">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="mb-1 text-[9px] uppercase tracking-[0.25em] text-[var(--foreground)]/30">Specialization</p>
                      <p className="text-sm font-medium text-[var(--foreground)]/80">PERN Stack Developer</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                      <span className="text-[9px] uppercase tracking-[0.2em] text-[var(--foreground)]/40">Available for work</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* BADGES */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="absolute -right-2 top-20 z-40 hidden rounded-2xl border border-white/10 bg-[var(--background)]/70 px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:block sm:-right-5 transform-gpu will-change-transform"
              >
                <p className="mb-1 text-[9px] uppercase tracking-[0.2em] text-[var(--foreground)]/30">Stack</p>
                <p className="text-xs font-medium text-[var(--foreground)]/80">PostgreSQL • Express</p>
                <p className="text-xs font-medium text-[var(--foreground)]/80">React • Node.js</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
                className="absolute -left-2 bottom-20 z-40 hidden rounded-2xl border border-white/10 bg-[var(--background)]/70 px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:block sm:-left-5 transform-gpu will-change-transform"
              >
                <p className="mb-1 text-[9px] uppercase tracking-[0.2em] text-[var(--foreground)]/30">Focus</p>
                <p className="text-xs font-medium text-[var(--foreground)]/80">Full-Stack • UI • Motion</p>
              </motion.div>
            </motion.div>

            {/* RIGHT DESCRIPTION BLOCKS */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: SMOOTH_EASE }}
              className="space-y-6 md:space-y-8 transform-gpu"
            >
              {/* BLOCK 1 */}
              <motion.div
                whileHover={{ y: -6, scale: 1.01 }}
                transition={SPRING_HOVER}
                className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-transparent p-6 backdrop-blur-2xl sm:rounded-[32px] sm:p-8 transform-gpu"
              >
                <div className="absolute -right-24 -top-24 h-48 w-48 rounded-full bg-blue-500/[0.07] blur-[70px] opacity-0 transition-opacity duration-500 group-hover:opacity-100 transform-gpu" />
                <p className="relative z-10 mb-4 text-xs uppercase tracking-[0.3em] text-blue-400 sm:text-sm">
                  Full-Stack Development
                </p>
                <h3 className="relative z-10 mb-4 text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
                  Building complete digital products
                </h3>
                <p className="relative z-10 text-base leading-relaxed text-[var(--foreground)]/70 sm:text-lg">
                  I enjoy building applications from database to interface —
                  designing PostgreSQL schemas, developing REST APIs with Express.js
                  and Node.js, and creating polished React experiences on top.
                </p>
                <div className="relative z-10 mt-6 flex flex-wrap gap-2 sm:gap-3">
                  {["PostgreSQL", "Express.js", "React", "Node.js"].map((item) => (
                    <div key={item} className="rounded-full border border-white/10 bg-transparent px-3 py-1.5 text-xs text-[var(--foreground)]/70 sm:px-4 sm:py-2 sm:text-sm">
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* BLOCK 2 */}
              <motion.div
                whileHover={{ y: -6, scale: 1.01 }}
                transition={SPRING_HOVER}
                className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-transparent p-6 backdrop-blur-2xl sm:rounded-[32px] sm:p-8 transform-gpu"
              >
                <div className="absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-purple-500/[0.07] blur-[70px] opacity-0 transition-opacity duration-500 group-hover:opacity-100 transform-gpu" />
                <p className="relative z-10 mb-4 text-xs uppercase tracking-[0.3em] text-purple-400 sm:text-sm">
                  Vision
                </p>
                <h3 className="relative z-10 mb-4 text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
                  Blending architecture with experience
                </h3>
                <p className="relative z-10 text-base leading-relaxed text-[var(--foreground)]/70 sm:text-lg">
                  My goal is to combine reliable backend architecture with
                  beautiful frontend experiences — creating applications that
                  are scalable, fast, responsive and memorable.
                </p>
                <div className="relative z-10 mt-6 flex flex-wrap gap-2 sm:gap-3">
                  {["REST APIs", "Performance", "UX", "Scalability"].map((item) => (
                    <div key={item} className="rounded-full border border-white/10 bg-transparent px-3 py-1.5 text-xs text-[var(--foreground)]/70 sm:px-4 sm:py-2 sm:text-sm">
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* ========================================================
            SKILLS SECTION (ORBITAL & CARDS)
        ======================================================== */}
        <motion.section
          id="skills"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: SMOOTH_EASE }}
          className="relative mx-auto mt-28 max-w-7xl overflow-hidden px-4 sm:px-6 md:mt-40 transform-gpu"
        >
          <div className="mb-16 text-center md:mb-24">
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-blue-500 sm:text-sm">
              PERN Stack & Expertise
            </p>
            <h2 className="text-4xl font-black text-[var(--foreground)] sm:text-5xl md:text-7xl">
              My Skills
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base text-[var(--foreground)]/70 sm:text-lg">
              From PostgreSQL databases and Node.js APIs to React interfaces
              and modern motion design, I build across the full application stack.
            </p>
          </div>

          <div className="relative flex min-h-[800px] items-center justify-center sm:min-h-[850px] md:min-h-[900px]">
            {/* RINGS */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
              className="absolute h-[280px] w-[280px] rounded-full border border-blue-500/10 sm:h-[500px] sm:w-[500px] md:h-[700px] md:w-[700px] transform-gpu"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
              className="absolute h-[200px] w-[200px] rounded-full border border-white/10 sm:h-[380px] sm:w-[380px] md:h-[540px] md:w-[540px] transform-gpu"
            />

            {/* FRONTEND CARD */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.8, ease: SMOOTH_EASE }}
              animate={{ y: [0, -10, 0] }}
              className="absolute top-0 left-1/2 w-full max-w-[280px] -translate-x-1/2 rounded-[24px] border border-white/10 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.25)] backdrop-blur-2xl sm:left-0 sm:top-10 sm:w-[240px] sm:translate-x-0 md:w-[260px] md:rounded-[28px] md:p-6 transform-gpu"
            >
              <div className="mb-4 flex items-center gap-4 md:mb-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/10 md:h-14 md:w-14">
                  <FaReact className="text-2xl text-cyan-400 md:text-3xl" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[var(--foreground)] md:text-xl">Frontend</h3>
                  <p className="text-xs text-[var(--foreground)]/60 md:text-sm">React Ecosystem</p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-[var(--foreground)]/70 md:text-[15px]">
                Building responsive and interactive interfaces with React, Next.js, Tailwind CSS and modern animation systems.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 md:mt-5">
                {["React", "Next.js", "Tailwind"].map((item) => (
                  <span key={item} className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-[var(--foreground)]/70 md:text-xs">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* BACKEND CARD */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8, ease: SMOOTH_EASE }}
              animate={{ y: [0, 10, 0] }}
              className="absolute bottom-0 left-1/2 w-full max-w-[280px] -translate-x-1/2 rounded-[24px] border border-white/10 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.25)] backdrop-blur-2xl sm:bottom-10 sm:left-auto sm:right-0 sm:w-[240px] sm:translate-x-0 md:w-[260px] md:rounded-[28px] md:p-6 transform-gpu"
            >
              <div className="mb-4 flex items-center gap-4 md:mb-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-green-500/10 md:h-14 md:w-14">
                  <FaNodeJs className="text-2xl text-green-500 md:text-3xl" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[var(--foreground)] md:text-xl">Backend</h3>
                  <p className="text-xs text-[var(--foreground)]/60 md:text-sm">APIs & Architecture</p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-[var(--foreground)]/70 md:text-[15px]">
                Developing scalable REST APIs and backend systems with Node.js, Express.js and PostgreSQL.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 md:mt-5">
                {["Node.js", "Express.js", "PostgreSQL"].map((item) => (
                  <span key={item} className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-[var(--foreground)]/70 md:text-xs">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* ROTATING SKILLS CONTAINER */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
              className="absolute h-[220px] w-[220px] sm:h-[420px] sm:w-[420px] md:h-[560px] md:w-[560px] transform-gpu"
            >
              {pernSkills.map((skill, i) => {
                const radius = expanded
                  ? typeof window !== "undefined" && window.innerWidth < 640
                    ? 110
                    : typeof window !== "undefined" && window.innerWidth < 768
                    ? 175
                    : 245
                  : 0;

                const x = Math.cos((skill.angle * Math.PI) / 180) * radius;
                const y = Math.sin((skill.angle * Math.PI) / 180) * radius;

                return (
                  <motion.div
                    key={skill.name}
                    animate={{
                      x,
                      y,
                      opacity: expanded ? 1 : 0,
                      scale: expanded ? 1 : 0,
                    }}
                    transition={{
                      delay: i * 0.04,
                      duration: 0.7,
                      type: "spring",
                      stiffness: 140,
                      damping: 18,
                    }}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform-gpu"
                  >
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
                      className="transform-gpu"
                    >
                      <motion.div
                        whileHover={{ scale: 1.1, y: -6 }}
                        transition={SPRING_HOVER}
                        className="flex h-16 w-16 flex-col items-center justify-center gap-1 rounded-[18px] border border-white/10 backdrop-blur-2xl shadow-[0_15px_50px_rgba(0,0,0,0.3)] sm:h-24 sm:w-24 sm:rounded-[22px] md:h-28 md:w-28 md:gap-3 md:rounded-[30px]"
                      >
                        {skill.icon}
                        <span className="px-1 text-center text-[8px] text-[var(--foreground)] sm:text-xs md:text-sm">
                          {skill.name}
                        </span>
                      </motion.div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* CENTER TRIGGER BUTTON */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.06 }}
              transition={SPRING_HOVER}
              onClick={() => setExpanded(!expanded)}
              className="relative z-30 flex h-24 w-24 flex-col items-center justify-center overflow-hidden rounded-full border border-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.4)] backdrop-blur-3xl sm:h-36 sm:w-36 md:h-44 md:w-44 transform-gpu"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20" />
              <motion.div
                animate={{ scale: [1, 1.18, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute inset-0 rounded-full border border-blue-400/20 transform-gpu"
              />
              <div className="relative z-10 px-2 text-center">
                <h3 className="text-xs font-bold text-[var(--foreground)] sm:text-xl md:text-2xl">
                  {expanded ? "Close" : "Click To Explore"}
                </h3>
                <p className="mt-0.5 text-[9px] text-[var(--foreground)]/70 sm:mt-1 sm:text-xs md:text-sm">
                  PERN Stack
                </p>
              </div>
            </motion.button>
          </div>
        </motion.section>

        {/* ========================================================
            EXPERIENCE SECTION
        ======================================================== */}
        <motion.section
          id="experience"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.9, ease: SMOOTH_EASE }}
          className="relative mx-auto mt-28 max-w-7xl overflow-hidden px-6 md:mt-40 transform-gpu"
        >
          <div className="pointer-events-none absolute -top-20 left-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl transform-gpu" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl transform-gpu" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: SMOOTH_EASE }}
            className="relative z-10 mb-16 text-center md:mb-24"
          >
            <p className="mb-4 text-xs uppercase tracking-[0.4em] text-blue-500 sm:text-sm">
              Journey
            </p>
            <h2 className="text-4xl font-black leading-tight text-[var(--foreground)] sm:text-5xl md:text-7xl">
              Experience
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base text-[var(--foreground)]/70 sm:text-lg">
              My journey building full-stack applications, scalable backend systems and immersive frontend experiences with the PERN ecosystem.
            </p>
          </motion.div>

          {/* TIMELINE */}
          <div className="relative mx-auto max-w-5xl">
            <div className="absolute left-1/2 top-0 hidden h-full w-[2px] -translate-x-1/2 bg-gradient-to-b from-blue-500/0 via-blue-500/40 to-purple-500/0 md:block" />

            {[
              {
                title: "Frontend Development",
                year: "2025",
                desc: "Built modern responsive interfaces and interactive web experiences using React, Next.js, Tailwind CSS and Framer Motion.",
                tech: ["React", "Next.js", "Tailwind"],
                side: "left",
              },
              {
                title: "PERN Stack Development",
                year: "2026",
                desc: "Expanded into full-stack development by building applications with PostgreSQL, Express.js, React and Node.js, including REST APIs and database-driven features.",
                tech: ["PostgreSQL", "Express.js", "Node.js"],
                side: "right",
              },
              {
                title: "Full-Stack Projects",
                year: "Present",
                desc: "Continuously building real-world applications while improving backend architecture, API design, authentication, database management, performance and premium UI.",
                tech: ["PERN", "REST APIs", "Performance"],
                side: "left",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.15, duration: 0.8, ease: SMOOTH_EASE }}
                className={`relative mb-12 flex md:mb-24 ${
                  item.side === "right" ? "md:justify-end" : "md:justify-start"
                } transform-gpu`}
              >
                <motion.div
                  animate={{ scale: [1, 1.25, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="absolute left-1/2 top-10 z-20 hidden h-6 w-6 -translate-x-1/2 rounded-full bg-blue-500 shadow-[0_0_35px_rgba(59,130,246,0.9)] md:flex transform-gpu"
                />

                <motion.div
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={SPRING_HOVER}
                  className="relative w-full overflow-hidden rounded-[28px] border border-white/10 p-6 backdrop-blur-3xl shadow-[0_20px_70px_rgba(0,0,0,0.25)] md:w-[44%] md:rounded-[34px] md:p-8 transform-gpu"
                >
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 opacity-0 transition-opacity duration-500 hover:opacity-100" />

                  <div className="relative z-10 mb-4 flex items-center justify-between md:mb-6">
                    <div>
                      <p className="mb-1 text-xs uppercase tracking-[0.3em] text-blue-400 sm:mb-2 sm:text-sm">Experience</p>
                      <h3 className="text-xl font-black text-[var(--foreground)] sm:text-2xl md:text-3xl">{item.title}</h3>
                    </div>
                    <div className="rounded-2xl border border-white/10 px-3 py-1.5 text-xs text-[var(--foreground)] backdrop-blur-xl sm:px-5 sm:py-2 sm:text-sm">
                      {item.year}
                    </div>
                  </div>

                  <p className="relative z-10 text-sm leading-relaxed text-[var(--foreground)]/70 sm:text-base md:text-lg">
                    {item.desc}
                  </p>

                  <div className="relative z-10 mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
                    {item.tech.map((tag) => (
                      <div key={tag} className="rounded-2xl border border-white/10 px-3 py-1.5 text-xs text-[var(--foreground)]/80 backdrop-blur-xl sm:px-4 sm:py-2 sm:text-sm">
                        {tag}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ========================================================
            CONTACT SECTION
        ======================================================== */}
        <motion.section
          id="contact"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.9, ease: SMOOTH_EASE }}
          className="relative mx-auto mt-28 max-w-7xl overflow-hidden px-4 sm:px-6 md:mt-40 transform-gpu"
        >
          <div className="pointer-events-none absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full blur-[140px] transform-gpu" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full blur-[120px] transform-gpu" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: SMOOTH_EASE }}
            className="relative z-10 mb-16 text-center md:mb-24"
          >
            <p className="mb-4 text-xs uppercase tracking-[0.4em] text-blue-500 sm:text-sm">
              Contact
            </p>
            <h2 className="text-4xl font-black leading-tight text-[var(--foreground)] sm:text-5xl md:text-7xl">
              Let’s Build <span className="block">Something Amazing</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--foreground)]/70 sm:text-lg">
              Have an idea, product or collaboration in mind? Let’s build a scalable full-stack experience together.
            </p>
          </motion.div>

          <div className="relative z-10 rounded-[28px] border border-white/10 bg-white/[0.04] p-4 backdrop-blur-3xl sm:rounded-[40px] sm:p-8">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
              
              {/* CONTACT LEFT */}
              <motion.div
                whileHover={{ y: -6, scale: 1.01 }}
                transition={SPRING_HOVER}
                className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.06] p-6 shadow-[0_15px_50px_rgba(0,0,0,0.2)] backdrop-blur-[40px] sm:rounded-[36px] sm:p-10 transform-gpu"
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10" />

                <div className="relative z-10">
                  <p className="mb-4 text-xs uppercase tracking-[0.3em] text-blue-400 sm:mb-5 sm:text-sm">
                    Why Work With Me
                  </p>
                  <h3 className="mb-4 text-2xl font-black text-[var(--foreground)] sm:mb-6 sm:text-4xl">
                    Full-Stack Architecture & <br /> Premium Experiences
                  </h3>
                  <p className="text-base leading-relaxed text-[var(--foreground)]/70 sm:text-lg">
                    I build complete web applications with PostgreSQL, Express.js, React and Node.js while maintaining a strong focus on polished UI, smooth interactions and performance.
                  </p>

                  <div className="mt-8 space-y-3 sm:mt-10 sm:space-y-4">
                    {[
                      "⚡ Fast & Scalable Applications",
                      "🗄️ PostgreSQL Database Architecture",
                      "🔌 Express.js REST APIs",
                      "⚙️ Node.js Backend Systems",
                      "🎨 Premium React Interfaces",
                      "📱 Fully Responsive Experiences",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-xs text-[var(--foreground)]/80 backdrop-blur-2xl sm:px-5 sm:py-4 sm:text-base"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* CONTACT RIGHT */}
              <div className="flex flex-col gap-6 sm:gap-8">
                <motion.div
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={SPRING_HOVER}
                  className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.06] p-6 shadow-[0_15px_50px_rgba(0,0,0,0.2)] backdrop-blur-[40px] sm:rounded-[36px] sm:p-8 transform-gpu"
                >
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent" />

                  <div className="relative z-10">
                    <p className="mb-3 text-xs uppercase tracking-[0.3em] text-blue-400 sm:text-sm">Email</p>
                    <h3 className="mb-3 text-2xl font-black text-[var(--foreground)] sm:mb-4 sm:text-3xl">Start a Project</h3>
                    <p className="mb-6 text-sm leading-relaxed text-[var(--foreground)]/70 sm:mb-8 sm:text-base">
                      Let’s discuss your idea and turn it into a scalable, modern full-stack product.
                    </p>

                    <Link
                      href="/contact"
                      className="group relative inline-flex w-full items-center justify-center overflow-hidden rounded-2xl px-8 py-4 font-semibold text-white sm:w-auto"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 transition-all duration-300 group-hover:scale-110" />
                      <span className="relative z-10 transition-all duration-300 group-hover:tracking-wider">Email Me →</span>
                    </Link>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={SPRING_HOVER}
                  className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.06] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.3)] backdrop-blur-[40px] sm:rounded-[36px] sm:p-8 transform-gpu"
                >
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent" />

                  <div className="relative z-10">
                    <p className="mb-3 text-xs uppercase tracking-[0.3em] text-purple-400 sm:text-sm">Social</p>
                    <h3 className="mb-3 text-2xl font-black text-[var(--foreground)] sm:mb-4 sm:text-3xl">Let’s Connect</h3>
                    <p className="mb-6 text-sm leading-relaxed text-[var(--foreground)]/70 sm:mb-8 sm:text-base">
                      Follow my journey, full-stack experiments, UI explorations and modern web creations.
                    </p>

                    <Link
                      href="https://github.com/abdullahweb7072"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl border border-white/10 px-8 py-4 font-semibold text-[var(--foreground)] sm:w-auto"
                    >
                      <span className="absolute inset-0 origin-left scale-x-0 bg-white transition-transform duration-300 group-hover:scale-x-100" />
                      <FaGithub className="relative z-10 text-lg transition-colors duration-300 group-hover:text-black" />
                      <span className="relative z-10 transition-colors duration-300 group-hover:tracking-wider group-hover:text-black">GitHub →</span>
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ========================================================
            INFINITE STACK MARQUEE
        ======================================================== */}
        <div className="relative z-10 mx-auto mt-16 w-full max-w-7xl overflow-hidden py-12 md:mt-24 md:py-24">
          <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-20 bg-gradient-to-r from-[var(--background)] to-transparent md:w-40" />
          <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-20 bg-gradient-to-l from-[var(--background)] to-transparent md:w-40" />

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-[250px] w-[700px] rounded-full bg-blue-500/10 blur-[120px] transform-gpu" />
          </div>

          <motion.div
            className="flex w-max gap-8 sm:gap-16 md:gap-24 transform-gpu"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          >
            {[...STACK_MARQUEE_ITEMS, ...STACK_MARQUEE_ITEMS].map((skill, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10, scale: 1.05 }}
                transition={SPRING_HOVER}
                className="group relative flex h-28 w-28 flex-col items-center justify-center overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03] backdrop-blur-3xl sm:h-36 sm:w-36 sm:rounded-[32px] transform-gpu"
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative z-10 text-4xl sm:text-6xl">{skill.icon}</div>
                <p className="relative z-10 mt-2 text-xs tracking-wide text-[var(--foreground)]/70 transition-colors duration-300 group-hover:text-[var(--foreground)] sm:mt-4 sm:text-sm">
                  {skill.name}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </ClientWrapper>
  );
}