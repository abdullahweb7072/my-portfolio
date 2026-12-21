"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { FaFacebookF, FaGithub, FaEnvelope } from "react-icons/fa";

// ============================================================
// CONTENT (edit this block, the footer renders from it)
// ============================================================

const SMOOTH_EASE = [0.16, 1, 0.3, 1];

const BRAND = {
  name: "Abdullah",
  tagline:
    "PERN stack developer building modern, scalable and animated full-stack web applications.",
  availability: "Available for freelance and collaboration",
};

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Academic", href: "/academic" },
  { name: "Contact", href: "/contact" },
];

const EMAIL = "abdullah.web7072@gmail.com";
const CV_URL = "/Abdullah_Babar_CV.pdf";

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/abdullahweb7072",
    Icon: FaGithub,
    external: true,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1FfJoauR3P/?mibextid=wwXIfr",
    Icon: FaFacebookF,
    external: true,
  },
  {
    label: "Contact form",
    href: "/contact",
    Icon: FaEnvelope,
    external: false,
  },
];

// ============================================================
// COMPONENT
// ============================================================

function LiveDot() {
  return (
    <span className="relative flex h-2 w-2" aria-hidden>
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
    </span>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  const backToTop = () =>
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });

  return (
    <footer className="relative mt-12 overflow-hidden border-t border-[var(--foreground)]/10 bg-[var(--foreground)]/[0.02] text-[var(--foreground)]">
      {/* soft accent glow (skipped on phones) */}
      <div className="pointer-events-none absolute -left-24 top-0 hidden h-72 w-72 rounded-full bg-accent/10 blur-3xl sm:block transform-gpu" />
      <div className="pointer-events-none absolute -right-24 bottom-0 hidden h-72 w-72 rounded-full bg-accent-2/10 blur-3xl sm:block transform-gpu" />

      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: reduce ? 0 : 0.8, ease: SMOOTH_EASE }}
        className="relative z-10 mx-auto max-w-6xl px-6 pb-8 pt-16 sm:px-8"
      >
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr] md:gap-10">
          {/* BRAND */}
          <div>
            <Link
              href="/"
              className="inline-block text-2xl font-extrabold tracking-tight text-[var(--foreground)]"
              aria-label="Abdullah, home"
            >
              {BRAND.name}
              <span className="text-accent-text">.</span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--foreground)]/65">
              {BRAND.tagline}
            </p>

            {BRAND.availability && (
              <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--foreground)]/10 bg-[var(--foreground)]/[0.04] px-4 py-2 text-sm text-[var(--foreground)]/75">
                <LiveDot />
                {BRAND.availability}
              </div>
            )}
          </div>

          {/* NAVIGATE */}
          <nav aria-label="Footer">
            <h3 className="text-sm font-semibold text-[var(--foreground)]">
              Navigate
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative inline-block text-sm transition-colors duration-300 ${
                        active
                          ? "text-accent-text"
                          : "text-[var(--foreground)]/65 hover:text-[var(--foreground)]"
                      }`}
                    >
                      {item.name}
                      <span
                        className={`absolute -bottom-1 left-0 h-px bg-accent transition-all duration-300 ${
                          active ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* CONNECT */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--foreground)]">
              Connect
            </h3>

            <div className="mt-5 flex gap-3">
              {SOCIALS.map(({ label, href, Icon, external }) => {
                const className =
                  "flex h-11 w-11 items-center justify-center rounded-full border border-[var(--foreground)]/15 text-[var(--foreground)]/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white";
                return external ? (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={className}
                  >
                    <Icon />
                  </a>
                ) : (
                  <Link key={label} href={href} aria-label={label} className={className}>
                    <Icon />
                  </Link>
                );
              })}
            </div>

            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="break-all text-[var(--foreground)]/65 transition-colors duration-300 hover:text-accent-text"
                >
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={CV_URL}
                  download
                  className="text-[var(--foreground)]/65 transition-colors duration-300 hover:text-accent-text"
                >
                  Download CV →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[var(--foreground)]/10 pt-6 text-sm text-[var(--foreground)]/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Abdullah Babar. All rights reserved.</p>
          <p className="text-center">
            Built with Next.js, Tailwind CSS and Framer Motion
          </p>
          <button
            type="button"
            onClick={backToTop}
            className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-accent-text"
          >
            Back to top <span aria-hidden>↑</span>
          </button>
        </div>
      </motion.div>
    </footer>
  );
}