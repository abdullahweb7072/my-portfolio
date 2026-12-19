
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  FaGraduationCap,
  FaSchool,
  FaUniversity,
  FaArrowRight,
  FaDownload,
  FaAward,
  FaBookOpen,
} from "react-icons/fa";

/* ============================================================
   BACKGROUND PARTICLES ANIMATION
============================================================ */
function FloatingParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;

    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = Math.max(
        document.documentElement.scrollHeight,
        window.innerHeight
      );

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const particleCount = 40;
    const particles = [];

    const createParticle = () => {
      const docWidth = window.innerWidth;
      const docHeight = Math.max(
        document.documentElement.scrollHeight,
        window.innerHeight
      );

      return {
        x: Math.random() * docWidth,
        y: Math.random() * docHeight,
        radius: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        opacity: Math.random() * 0.45 + 0.15,
      };
    };

    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle());
    }

    const render = () => {
      const width = window.innerWidth;
      const height = Math.max(
        document.documentElement.scrollHeight,
        window.innerHeight
      );

      ctx.clearRect(0, 0, width, height);

      // Draw constellation links
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.12 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59, 130, 246, ${p.opacity})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}

/* ============================================================
   ACADEMIC PAGE COMPONENT
============================================================ */
export default function AcademicPage() {
  const academicJourney = [
    {
      level: "Bachelor of Science",
      title: "Computer Science",
      institution:
        "Muhammad Nawaz Sharif University of Agriculture, Multan",
      result: "3.8 CGPA",
      icon: FaUniversity,
      current: true,
      description:
        "Pursuing a Bachelor's degree in Computer Science with a strong focus on software engineering principles, core algorithms, database architectures, and scalable full-stack development.",
      courses: [
        "Data Structures & Algorithms",
        "Object Oriented Programming",
        "Database Systems",
        "Operating Systems",
        "Software Engineering",
        "Web Engineering",
      ],
    },
    {
      level: "Intermediate",
      title: "ICS — Intermediate in Computer Science",
      institution: "Garrison Grammar College, Multan",
      result: "829 / 1100",
      percentage: "75.36%",
      icon: FaGraduationCap,
      description:
        "Completed Intermediate education specializing in Computer Science, Mathematics, and Physics, establishing foundational knowledge in algorithmic thinking.",
      courses: ["Computer Studies", "Mathematics", "Physics"],
    },
    {
      level: "Matriculation",
      title: "Science & Mathematics",
      institution: "Garrison Grammar School, Multan",
      result: "1076 / 1100",
      percentage: "97.82%",
      icon: FaSchool,
      honors: "High Distinction (Top 1%)",
      description:
        "Completed secondary school education with exceptional performance in general science, mathematics, and analytical reasoning.",
      courses: ["Mathematics", "Physics", "Chemistry"],
    },
  ];

  const academicInterests = [
    "Software Engineering",
    "Full-Stack Architecture",
    "Modern Web Technologies",
    "Relational & NoSQL Databases",
    "Distributed Systems",
    "Cloud Native Computing",
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      {/* CANVO BACKGROUND */}
      <FloatingParticles />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-36 pb-20 px-6">
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-[120px]" />
          <div className="absolute top-40 right-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-600 dark:text-blue-400 text-sm font-medium mb-6">
              <FaGraduationCap />
              Academic Profile
            </span>

            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
              Building my foundation in{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400">
                Computer Science.
              </span>
            </h1>

            <p className="mt-7 text-lg md:text-xl text-black/60 dark:text-white/60 max-w-3xl leading-relaxed">
              My academic journey spans foundational computer science studies to
              advanced technical specialization in modern software design,
              scalable systems, and full-stack development.
            </p>
          </motion.div>

          {/* Academic Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14"
          >
            <AcademicStat
              value="3.8"
              label="CGPA"
              sublabel="BS Computer Science"
            />

            <AcademicStat
              value="97.82%"
              label="Matriculation"
              sublabel="1076 / 1100 Marks"
            />

            <AcademicStat
              value="75.36%"
              label="Intermediate"
              sublabel="829 / 1100 Marks"
            />
          </motion.div>
        </div>
      </section>

      {/* EDUCATION JOURNEY */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Education"
            title="My academic journey"
            description="A formal progression from foundational math and sciences to higher computing education."
          />

          <div className="mt-14 space-y-6">
            {academicJourney.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                  className={`
                    relative overflow-hidden
                    rounded-3xl
                    border
                    p-6 md:p-8
                    backdrop-blur-xl
                    transition-all duration-300
                    ${
                      item.current
                        ? "border-blue-500/30 bg-blue-500/[0.04]"
                        : "border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02]"
                    }
                  `}
                >
                  {item.current && (
                    <div className="absolute top-6 right-6">
                      <span className="px-3 py-1.5 rounded-full bg-blue-600 text-white text-xs font-semibold">
                        Current
                      </span>
                    </div>
                  )}

                  <div className="flex flex-col md:flex-row gap-6">
                    {/* ICON */}
                    <div
                      className={`
                        w-14 h-14 shrink-0
                        rounded-2xl
                        flex items-center justify-center
                        ${
                          item.current
                            ? "bg-blue-600 text-white"
                            : "bg-black/5 dark:bg-white/10 text-blue-600 dark:text-blue-400"
                        }
                      `}
                    >
                      <Icon size={22} />
                    </div>

                    {/* CONTENT */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                          {item.level}
                        </p>
                        {item.honors && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                            <FaAward size={10} />
                            {item.honors}
                          </span>
                        )}
                      </div>

                      <h3 className="text-2xl md:text-3xl font-bold mt-1">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-black/60 dark:text-white/60">
                        {item.institution}
                      </p>

                      <p className="mt-4 text-black/70 dark:text-white/70 leading-relaxed max-w-3xl">
                        {item.description}
                      </p>

                      {/* Coursework Tags */}
                      {item.courses && (
                        <div className="mt-5">
                          <p className="text-xs font-semibold uppercase tracking-wider text-black/40 dark:text-white/40 mb-2.5 flex items-center gap-2">
                            <FaBookOpen size={11} /> Key Modules / Subjects
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {item.courses.map((course) => (
                              <span
                                key={course}
                                className="px-3 py-1 rounded-lg bg-black/5 dark:bg-white/5 text-xs font-medium text-black/80 dark:text-white/80"
                              >
                                {course}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-3 mt-6">
                        <span className="px-4 py-2 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-sm font-semibold">
                          {item.result}
                        </span>

                        {item.percentage && (
                          <span className="px-4 py-2 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-sm font-semibold">
                            {item.percentage}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ACADEMIC INTERESTS */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Interests"
            title="What I want to explore further"
            description="Core subfields in Computer Science aligning with my software development background and postgraduate aspirations."
          />

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12">
            {academicInterests.map((interest, index) => (
              <motion.div
                key={interest}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -5 }}
                className="
                  rounded-2xl
                  border border-black/10 dark:border-white/10
                  bg-black/[0.02] dark:bg-white/[0.03]
                  p-5
                  transition-all duration-300
                  hover:border-blue-500/30
                "
              >
                <div className="w-2.5 h-2.5 rounded-full bg-blue-600 dark:bg-blue-400 mb-4" />

                <h3 className="font-semibold text-base md:text-lg">
                  {interest}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CV SECTION */}
      <section className="relative z-10 px-6 pt-20 pb-32">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="
              rounded-[2rem]
              bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700
              text-white
              p-8 md:p-12
              flex flex-col md:flex-row
              items-start md:items-center
              justify-between
              gap-8
              shadow-2xl
            "
          >
            <div>
              <p className="text-white/70 font-medium mb-2">
                Want to know more?
              </p>

              <h2 className="text-3xl md:text-4xl font-bold">
                View my complete CV
              </h2>

              <p className="mt-3 text-white/75 max-w-xl">
                Explore my complete academic performance, technical skill sets,
                production web builds, and project details in my resume.
              </p>
            </div>

            <Link
              href="/Abdullah_Babar_CV.pdf"
              target="_blank"
              className="
                inline-flex items-center gap-3
                px-6 py-4
                rounded-2xl
                bg-white
                text-blue-600
                font-semibold
                hover:scale-105
                transition-all duration-300
                shrink-0
                shadow-md
              "
            >
              <FaDownload />
              View CV
              <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

/* ----------------------------- */
/* ACADEMIC STAT HELPER */
/* ----------------------------- */
function AcademicStat({ value, label, sublabel }) {
  return (
    <div
      className="
        rounded-3xl
        border border-black/10 dark:border-white/10
        bg-black/[0.02] dark:bg-white/[0.03]
        backdrop-blur-xl
        p-6
      "
    >
      <div className="text-3xl md:text-4xl font-black">{value}</div>
      <div className="mt-2 font-semibold">{label}</div>
      <div className="mt-1 text-sm text-black/50 dark:text-white/50">
        {sublabel}
      </div>
    </div>
  );
}

/* ----------------------------- */
/* SECTION HEADING HELPER */
/* ----------------------------- */
function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="max-w-3xl"
    >
      <p className="text-sm uppercase tracking-[0.2em] font-semibold text-blue-600 dark:text-blue-400">
        {eyebrow}
      </p>

      <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight">
        {title}
      </h2>

      <p className="mt-4 text-lg text-black/60 dark:text-white/60 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
