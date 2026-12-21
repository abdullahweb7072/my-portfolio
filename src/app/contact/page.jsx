"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import {
  FaGithub,
  FaInstagram,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaCopy,
  FaCheck,
} from "react-icons/fa";

import ThemeToggle from "@/Components/ThemeToggle";
import { mascot } from "@/lib/mascotCue";

// ============================================================
// CONTENT (edit this block, the page renders from it)
// Leave `instagram` empty ("") to hide that row.
// ============================================================

const SMOOTH_EASE = [0.16, 1, 0.3, 1];

const FORM_ENDPOINT = "https://formspree.io/f/mbdbdwyj";

const CONTACT = {
  availability: "Available for freelance & full-stack roles",
  email: "abdullah.web7072@gmail.com",
  whatsapp: "923097072082",
  github: "https://github.com/abdullahweb7072",
  instagram: "", // e.g. "https://instagram.com/your-handle"
  location: "Multan, Pakistan (UTC+5)",
  responseTime: "Usually replies within 24–48 hours",
};

const PROJECT_TYPES = [
  "Web application",
  "Frontend / UI",
  "API & database",
  "Something else",
];

const ROW_CLASS =
  "group flex items-center gap-4 border-b border-[var(--foreground)]/10 py-5";

const ICON_BOX_CLASS =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--foreground)]/10 bg-[var(--foreground)]/[0.04] text-lg text-[var(--foreground)]/80 transition-colors duration-300";

const FIELD_CLASS =
  "w-full rounded-xl border border-[var(--foreground)]/15 bg-[var(--foreground)]/[0.04] px-4 py-3.5 text-sm text-[var(--foreground)] outline-none transition-all duration-300 placeholder:text-[var(--foreground)]/35 focus:border-accent focus:ring-4 focus:ring-accent/15";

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

const stripProtocol = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function InfoRow({ Icon, title, sub, href }) {
  const content = (
    <>
      <span
        className={`${ICON_BOX_CLASS} ${
          href ? "group-hover:border-accent/40 group-hover:text-accent-text" : ""
        }`}
      >
        <Icon />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-[var(--foreground)]">{title}</span>
        <span className="block truncate text-sm text-[var(--foreground)]/60">{sub}</span>
      </span>
      {href && (
        <span
          aria-hidden
          className="text-[var(--foreground)]/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent-text"
        >
          →
        </span>
      )}
    </>
  );

  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={ROW_CLASS}>
      {content}
    </a>
  ) : (
    <div className={ROW_CLASS}>{content}</div>
  );
}

function EmailRow({ email }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard can be blocked; the mailto link still works.
    }
  };

  return (
    <div className={ROW_CLASS}>
      <a href={`mailto:${email}`} className="flex min-w-0 flex-1 items-center gap-4">
        <span className={`${ICON_BOX_CLASS} group-hover:border-accent/40 group-hover:text-accent-text`}>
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
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--foreground)]/15 px-3.5 py-1.5 text-xs font-medium text-[var(--foreground)]/80 transition-colors duration-300 hover:border-accent/40 hover:text-accent-text"
      >
        {copied ? <FaCheck className="text-accent-text" /> : <FaCopy />}
        {copied ? "Copied" : "Copy"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  );
}

// ============================================================
// PAGE
// ============================================================

export default function ContactPage() {
  const reduce = useReducedMotion();

  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setError("");
    mascot.mood("thinking", { text: "Sending your message…" });

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (!res.ok) {
        throw new Error("Something went wrong. Please try again.");
      }

      form.reset();
      setSent(true);
      mascot.celebrate("Message sent! Thank you.");
    } catch (err) {
      setError(err?.message || "Unable to send your message. Please try again.");
      mascot.mood("sad", { text: "Oops, that didn’t send.", ms: 4000 });
    } finally {
      setLoading(false);
    }
  };

  const enter = (delay = 0) => ({
    initial: { opacity: 0, y: reduce ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    transition: {
      delay: reduce ? 0 : delay,
      duration: reduce ? 0 : 0.9,
      ease: SMOOTH_EASE,
    },
  });

  return (
    <section className="relative min-h-screen overflow-x-clip bg-[var(--background)] px-5 pb-24 pt-28 text-[var(--foreground)] transition-colors duration-500 sm:px-8 sm:pt-32 md:px-10">
      {/* The navbar already shows a theme toggle on desktop; keep this one for phones */}
      <div className="md:hidden">
        <ThemeToggle />
      </div>

      {/* BACKGROUND GLOWS (skipped on phones) */}
      <div className="pointer-events-none absolute left-[-120px] top-20 hidden h-72 w-72 rounded-full bg-accent/20 blur-3xl dark:bg-white/5 sm:block sm:h-96 sm:w-96 transform-gpu" />
      <div className="pointer-events-none absolute right-[-120px] top-[600px] hidden h-72 w-72 rounded-full bg-accent-2/20 blur-3xl dark:bg-white/5 sm:block sm:h-96 sm:w-96 transform-gpu" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* HEADER */}
        <motion.div {...enter(0)} className="mx-auto mb-14 max-w-3xl text-center md:mb-20">
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[var(--foreground)]/10 bg-[var(--foreground)]/[0.04] px-4 py-2 text-sm text-[var(--foreground)]/75">
            <LiveDot />
            {CONTACT.availability}
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl lg:text-7xl">
            Let’s build{" "}
            <span className="block text-accent-text">something great.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-[var(--foreground)]/70 sm:text-lg">
            Have an idea, web app or digital product in mind? Send a message
            below or reach out directly to start the conversation.
          </p>
        </motion.div>

        {/* MAIN GRID */}
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          {/* LEFT: direct channels */}
          <motion.div {...enter(0.15)} className="lg:pt-4">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent-text sm:text-sm">
              Get in touch
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
              Prefer to reach out directly?
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--foreground)]/70">
              Whether you’re launching a new web application, improving an
              existing site or need a dedicated full-stack developer, I’d love
              to hear about it.
            </p>

            <div className="mt-8 border-t border-[var(--foreground)]/10">
              <EmailRow email={CONTACT.email} />
              <InfoRow
                Icon={FaWhatsapp}
                title="WhatsApp"
                sub="Chat with me directly"
                href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
                  "Hi Abdullah, I’d like to talk about a project."
                )}`}
              />
              {CONTACT.github && (
                <InfoRow
                  Icon={FaGithub}
                  title="GitHub"
                  sub={stripProtocol(CONTACT.github)}
                  href={CONTACT.github}
                />
              )}
              {CONTACT.instagram && (
                <InfoRow
                  Icon={FaInstagram}
                  title="Instagram"
                  sub={stripProtocol(CONTACT.instagram)}
                  href={CONTACT.instagram}
                />
              )}
              <InfoRow Icon={FaMapMarkerAlt} title="Location" sub={CONTACT.location} />
              <InfoRow Icon={FaClock} title="Response time" sub={CONTACT.responseTime} />
            </div>
          </motion.div>

          {/* RIGHT: form */}
          <motion.div
            {...enter(0.25)}
            className="rounded-[32px] border border-[var(--foreground)]/10 bg-[var(--foreground)]/[0.03] p-6 shadow-[0_25px_70px_rgba(0,0,0,0.15)] sm:p-8 lg:p-10"
          >
            <AnimatePresence mode="wait" initial={false}>
              {sent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.5, ease: SMOOTH_EASE }}
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                  role="status"
                >
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent-text">
                    <svg
                      width="30"
                      height="30"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      aria-hidden
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
                    Message sent
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--foreground)]/70 sm:text-base">
                    Thanks for reaching out. I’ll review your project details and
                    get back to you shortly.
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="inline-flex items-center justify-center rounded-lg border border-[var(--foreground)]/20 px-6 py-3 text-sm font-semibold text-[var(--foreground)]/80 transition-all duration-300 hover:border-[var(--foreground)]/40 hover:bg-[var(--foreground)]/[0.05]"
                    >
                      Send another message
                    </button>
                    <Link
                      href="/#projects"
                      className="inline-flex items-center justify-center rounded-lg border border-accent px-6 py-3 text-sm font-semibold text-accent-text transition-all duration-300 hover:bg-accent hover:text-white dark:text-white"
                    >
                      See my work →
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.4 }}
                  aria-busy={loading}
                >
                  <div className="mb-8">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-accent-text">
                      Project inquiry
                    </p>
                    <h3 className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
                      Tell me what you’re building.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]/60">
                      Fill out the form and I’ll get back to you shortly.
                    </p>
                  </div>

                  {/* Formspree extras: email subject + spam honeypot */}
                  <input type="hidden" name="_subject" value="New portfolio inquiry" />
                  <input
                    type="text"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden
                  />

                  <div className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-2 block text-sm font-medium text-[var(--foreground)]/80"
                        >
                          Name
                        </label>
                        <input
                          id="name"
                          data-mascot-look
                          data-mascot-say="Hi! What should I call you?"
                          type="text"
                          name="name"
                          autoComplete="name"
                          placeholder="Your name"
                          required
                          className={FIELD_CLASS}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-sm font-medium text-[var(--foreground)]/80"
                        >
                          Email
                        </label>
                        <input
                          id="email"
                          data-mascot-look
                          data-mascot-say="Where can I reply?"
                          type="email"
                          name="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          required
                          className={FIELD_CLASS}
                        />
                      </div>
                    </div>

                    <fieldset>
                      <legend className="mb-3 text-sm font-medium text-[var(--foreground)]/80">
                        What do you need?{" "}
                        <span className="font-normal text-[var(--foreground)]/50">
                          (optional)
                        </span>
                      </legend>
                      <div className="flex flex-wrap gap-2.5">
                        {PROJECT_TYPES.map((type) => (
                          <label key={type} className="cursor-pointer">
                            <input
                              type="radio"
                              name="project_type"
                              value={type}
                              className="peer sr-only"
                            />
                            <span className="inline-flex rounded-full border border-[var(--foreground)]/15 px-4 py-2 text-sm text-[var(--foreground)]/75 transition-colors duration-300 hover:border-accent/40 peer-checked:border-accent peer-checked:bg-accent/10 peer-checked:text-accent-text peer-focus-visible:ring-2 peer-focus-visible:ring-accent/50">
                              {type}
                            </span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-sm font-medium text-[var(--foreground)]/80"
                      >
                        Project details
                      </label>
                      <textarea
                        id="message"
                        data-mascot-look
                        data-mascot-say="Tell me about your idea."
                        rows={6}
                        name="message"
                        placeholder="Tell me about your goals, scope and timeline..."
                        required
                        className={`${FIELD_CLASS} resize-none leading-6`}
                      />
                    </div>

                    <AnimatePresence>
                      {error && (
                        <motion.div
                          role="alert"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden rounded-xl border border-red-500/25 bg-red-500/5 px-4 py-3 text-sm text-red-500 dark:text-red-400"
                        >
                          {error}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-accent to-accent-2 px-6 py-4 text-sm font-semibold text-white shadow-[0_10px_30px_var(--accent-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_40px_var(--accent-soft)] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                    >
                      {loading ? (
                        <>
                          <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white motion-reduce:animate-none" />
                          Sending message...
                        </>
                      ) : (
                        "Send message →"
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* FOOTER */}
        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-[var(--foreground)]/10 pt-8 text-sm text-[var(--foreground)]/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Abdullah Babar. All rights reserved.</p>
          <Link href="/" className="transition-colors duration-300 hover:text-accent-text">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}