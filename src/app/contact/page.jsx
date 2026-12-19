"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FaGithub, FaInstagram, FaWhatsapp, FaCopy, FaCheck } from "react-icons/fa";
import gsap from "gsap";

import ThemeToggle from "@/Components/ThemeToggle";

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

    const particleCount = 35;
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
   CONTACT PAGE COMPONENT
============================================================ */
export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const infoRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
      });

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1 }
      )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.65"
        )
        .fromTo(
          infoRef.current,
          { opacity: 0, x: -50 },
          { opacity: 1, x: 0, duration: 0.9 },
          "-=0.45"
        )
        .fromTo(
          formRef.current,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 1 },
          "-=0.7"
        );
    });

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText("abdullah.web7072@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/mbdbdwyj", {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (!res.ok) {
        throw new Error("Something went wrong. Please try again.");
      }

      form.reset();
      setSent(true);

      setTimeout(() => {
        setSent(false);
      }, 3500);
    } catch (err) {
      setError(
        err?.message || "Unable to send your message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="relative min-h-screen overflow-hidden bg-[var(--background)] px-5 py-24 text-[var(--foreground)] transition-colors duration-500 sm:px-8 lg:px-12">
        {/* CANVAS BACKGROUND */}
        <FloatingParticles />

        <ThemeToggle />

        {/* BACKGROUND GLOWS & GRID */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <div className="absolute left-1/2 top-[-220px] h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-blue-500/[0.08] blur-[130px] dark:bg-blue-500/[0.10]" />
          <div className="absolute bottom-[-250px] right-[-150px] h-[500px] w-[500px] rounded-full bg-indigo-500/[0.06] blur-[130px] dark:bg-indigo-500/[0.08]" />
          <div className="absolute inset-0 opacity-[0.035] dark:opacity-[0.045] bg-[linear-gradient(to_right,#64748b_1px,transparent_1px),linear-gradient(to_bottom,#64748b_1px,transparent_1px)] bg-[size:72px_72px]" />
          <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
        </div>

        {/* MAIN CONTENT */}
        <div className="relative z-10 mx-auto max-w-7xl">
          {/* HEADER */}
          <div className="mx-auto mb-20 max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/60 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] dark:text-white/60"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Available for freelance & full-stack roles
            </motion.div>

            <h1
              ref={titleRef}
              className="opacity-0 text-5xl font-black leading-[0.95] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[92px]"
            >
              Let's build <br />
              <span className="bg-gradient-to-r from-slate-900 via-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-white dark:via-blue-400 dark:to-indigo-400">
                something great.
              </span>
            </h1>

            <p
              ref={subtitleRef}
              className="mx-auto mt-8 max-w-2xl text-base leading-7 text-slate-600 opacity-0 sm:text-lg dark:text-white/55"
            >
              Have an idea, web app, or digital product in mind? Send a message
              below or reach out directly to start a conversation.
            </p>
          </div>

          {/* MAIN GRID */}
          <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            {/* LEFT SIDE */}
            <div ref={infoRef} className="opacity-0">
              <div className="mb-10">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-blue-600 dark:text-blue-400">
                  Get in touch
                </p>

                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Let's talk about your next project.
                </h2>

                <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 dark:text-white/55">
                  Whether you're launching a new web application, scaling an
                  existing site, or need a dedicated full-stack engineer, I'd
                  love to connect.
                </p>
              </div>

              {/* CONTACT CARDS */}
              <div className="space-y-4">
                {/* Email with Copy button */}
                <div className="group flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/70 p-5 shadow-[0_10px_35px_rgba(15,23,42,0.05)] backdrop-blur-xl transition-all duration-300 dark:border-white/[0.08] dark:bg-white/[0.035]">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:bg-blue-400/10 dark:text-blue-400">
                      <svg
                        width="21"
                        height="21"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="m3 7 9 6 9-6" />
                      </svg>
                    </div>

                    <div className="min-w-0">
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-white/35">
                        Email
                      </p>
                      <a
                        href="mailto:abdullah.web7072@gmail.com"
                        className="truncate text-sm font-semibold text-slate-800 hover:text-blue-600 dark:text-white/90 dark:hover:text-blue-400 sm:text-base transition-colors"
                      >
                        abdullah.web7072@gmail.com
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={handleCopyEmail}
                    className="ml-3 flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:bg-white/10 transition-all shrink-0"
                  >
                    {copied ? (
                      <>
                        <FaCheck className="text-emerald-500" />
                        <span className="text-emerald-500">Copied!</span>
                      </>
                    ) : (
                      <>
                        <FaCopy />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white/70 p-5 shadow-[0_10px_35px_rgba(15,23,42,0.05)] backdrop-blur-xl dark:border-white/[0.08] dark:bg-white/[0.035]">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
                    <svg
                      width="21"
                      height="21"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                  </div>

                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-white/35">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-slate-800 dark:text-white/90 sm:text-base">
                      Multan, Pakistan (UTC+5)
                    </p>
                  </div>
                </div>

                {/* Availability */}
                <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white/70 p-5 shadow-[0_10px_35px_rgba(15,23,42,0.05)] backdrop-blur-xl dark:border-white/[0.08] dark:bg-white/[0.035]">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400">
                    <span className="relative flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
                    </span>
                  </div>

                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-white/35">
                      Availability
                    </p>
                    <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 sm:text-base">
                      Open for new projects
                    </p>
                  </div>
                </div>
              </div>

              {/* SOCIAL / PLATFORM LINKS */}
              <div className="mt-8 flex items-center gap-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white/60 text-slate-600 hover:border-blue-500/40 hover:text-blue-600 dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:text-blue-400 transition-all"
                  aria-label="GitHub Profile"
                >
                  <FaGithub size={20} />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white/60 text-slate-600 hover:border-pink-500/40 hover:text-pink-600 dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:text-pink-400 transition-all"
                  aria-label="Instagram Profile"
                >
                  <FaInstagram size={20} />
                </a>
                <a
                  href="https://wa.me/923097072082"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white/60 text-slate-600 hover:border-emerald-500/40 hover:text-emerald-600 dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:text-emerald-400 transition-all"
                  aria-label="WhatsApp Contact"
                >
                  <FaWhatsapp size={20} />
                </a>
              </div>

              {/* Bottom Note */}
              <div className="mt-8 border-l-2 border-blue-500/30 pl-5">
                <p className="text-sm leading-6 text-slate-500 dark:text-white/40">
                  Usually replying within 24–48 hours.
                </p>
              </div>
            </div>

            {/* FORM */}
            <motion.form
              ref={formRef}
              onSubmit={handleSubmit}
              className="relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-white/75 p-6 opacity-0 shadow-[0_25px_80px_rgba(15,23,42,0.08)] backdrop-blur-2xl sm:p-8 lg:p-10 dark:border-white/[0.08] dark:bg-white/[0.035] dark:shadow-[0_25px_80px_rgba(0,0,0,0.25)]"
            >
              <div className="absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

              <div className="relative z-10">
                <div className="mb-8">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
                    Project inquiry
                  </p>
                  <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    Tell me what you're building.
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-white/40">
                    Fill out the form below and I'll get back to you shortly.
                  </p>
                </div>

                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-slate-700 dark:text-white/75"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      placeholder="John Doe"
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 dark:border-white/[0.08] dark:bg-[#080b16]/70 dark:text-white dark:placeholder:text-white/25 dark:focus:border-blue-400/60 dark:focus:bg-[#080b16] dark:focus:ring-blue-400/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-slate-700 dark:text-white/75"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="john@example.com"
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 dark:border-white/[0.08] dark:bg-[#080b16]/70 dark:text-white dark:placeholder:text-white/25 dark:focus:border-blue-400/60 dark:focus:bg-[#080b16] dark:focus:ring-blue-400/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-slate-700 dark:text-white/75"
                    >
                      Project details
                    </label>
                    <textarea
                      id="message"
                      rows={6}
                      name="message"
                      placeholder="Tell me about your project goals, scope, timeline..."
                      required
                      className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm leading-6 text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 dark:border-white/[0.08] dark:bg-[#080b16]/70 dark:text-white dark:placeholder:text-white/25 dark:focus:border-blue-400/60 dark:focus:bg-[#080b16] dark:focus:ring-blue-400/10"
                    />
                  </div>

                  <AnimatePresence>
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, height: 0, y: -5 }}
                        animate={{ opacity: 1, height: "auto", y: 0 }}
                        exit={{ opacity: 0, height: 0 }}
                        className="rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-500 dark:text-red-400"
                      >
                        {error}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={!loading ? { y: -2 } : {}}
                    whileTap={!loading ? { scale: 0.98 } : {}}
                    className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(37,99,235,0.25)] transition-all duration-300 hover:shadow-[0_18px_45px_rgba(37,99,235,0.35)] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {!loading && (
                      <span className="absolute inset-y-0 left-[-100%] w-1/2 skew-x-[-20deg] bg-white/20 transition-all duration-700 group-hover:left-[130%]" />
                    )}

                    <span className="relative z-10 flex items-center gap-3">
                      {loading ? (
                        <>
                          <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                          Sending message...
                        </>
                      ) : (
                        <>
                          Send Message
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          >
                            <path d="M5 12h14" />
                            <path d="m13 6 6 6-6 6" />
                          </svg>
                        </>
                      )}
                    </span>
                  </motion.button>
                </div>
              </div>
            </motion.form>
          </div>

          {/* FOOTER */}
          <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-slate-200/70 pt-8 text-sm text-slate-400 sm:flex-row dark:border-white/[0.07] dark:text-white/30">
            <p>© {new Date().getFullYear()} Abdullah Babar. All rights reserved.</p>
            <p>Crafted with Next.js & modern full-stack web standards.</p>
          </div>
        </div>

        {/* SUCCESS MODAL */}
        <AnimatePresence>
          {sent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center px-5"
            >
              <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md" />

              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 18,
                }}
                className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-white/10 bg-white p-8 text-center shadow-[0_30px_100px_rgba(0,0,0,0.3)] dark:bg-[#0b0f1c]"
              >
                <div className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-green-500 to-teal-400" />

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    delay: 0.15,
                    type: "spring",
                    stiffness: 220,
                  }}
                  className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500"
                >
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                </motion.div>

                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Message sent successfully
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-white/50">
                  Thanks for reaching out! I'll review your project details and get back to you shortly.
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </>
  );
}