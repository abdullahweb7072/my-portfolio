"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import { cue } from "@/lib/mascotCue";

const ACCENT = "var(--accent, #2563eb)";
const ACCENT_RGB = "var(--accent-rgb, 37 99 235)";

const navLinks = [
  { name: "Home", href: "/", say: "Welcome back!" },
  { name: "About", href: "/about", say: "Curious about Abdullah?" },
  { name: "Projects", href: "/projects", say: "The fun part." },
  { name: "Academic", href: "/academic", say: "He studies too." },
];

const isActiveLink = (pathname, href) => {
  const clean = (s) => (s || "/").replace(/\/$/, "") || "/";
  return clean(pathname) === clean(href);
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // scroll progress bar
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });

  // compact + stronger background after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // lock page scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const contactActive = isActiveLink(pathname, "/contact");

  return (
    <nav
      aria-label="Primary"
      className={`
        fixed top-0 left-0 w-full z-50
        backdrop-blur-xl
        border-b border-black/5 dark:border-white/10
        transition-all duration-500
        ${
          scrolled
            ? "bg-white/80 dark:bg-black/60 shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
            : "bg-white/50 dark:bg-black/20"
        }
      `}
    >
      <div
        className={`
          max-w-7xl mx-auto px-6
          flex items-center justify-between
          transition-all duration-500
          ${scrolled ? "h-16" : "h-20"}
        `}
      >
        {/* LOGO */}
        <Link
          href="/"
          className="
            text-2xl font-black tracking-tight
            text-black dark:text-white
            transition-transform duration-300
            hover:scale-105
          "
        >
          Abdullah
          <span style={{ color: ACCENT }}>.</span>
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = isActiveLink(pathname, link.href);

            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={active ? "page" : undefined}
                onMouseEnter={() => cue({ type: "wave", text: link.say })}
                className={`
                  relative rounded-full px-4 py-2 text-[15px] font-medium
                  transition-colors duration-300
                  ${
                    active
                      ? "text-black dark:text-white"
                      : "text-black/60 hover:text-black dark:text-white/60 dark:hover:text-white"
                  }
                `}
              >
                {active && (
                  <motion.span
                    layoutId="navbar-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: `rgb(${ACCENT_RGB} / 0.14)`,
                      boxShadow: `inset 0 0 0 1px rgb(${ACCENT_RGB} / 0.35)`,
                    }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </Link>
            );
          })}
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3">
          {/* THEME TOGGLE (ONLY ON DESKTOP) */}
          <div className="hidden md:flex">
            <ThemeToggle />
          </div>

          {/* CTA (DESKTOP) */}
          <Link
            href="/contact"
            aria-current={contactActive ? "page" : undefined}
            onMouseEnter={() => cue({ type: "happy", text: "Say hi, he replies fast." })}
            className="
              hidden md:inline-flex items-center justify-center
              rounded-full px-5 py-2.5 text-sm font-semibold text-white
              transition-transform duration-200
              hover:scale-[1.05] active:scale-95
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
            "
            style={{
              background: ACCENT,
              boxShadow: `0 8px 24px rgb(${ACCENT_RGB} / 0.35)`,
            }}
          >
            Hire me
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen((v) => !v)}
            className="
              md:hidden w-11 h-11 rounded-2xl
              flex items-center justify-center
              bg-white/70 dark:bg-white/5
              border border-black/10 dark:border-white/10
              backdrop-blur-xl
              transition-transform duration-300
              active:scale-95
            "
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <div className="relative w-5 h-4">
              <span
                className={`
                  absolute top-0 left-0 w-full h-[2px]
                  rounded-full bg-black dark:bg-white
                  transition-all duration-300
                  ${isOpen ? "rotate-45 top-[7px]" : ""}
                `}
              />
              <span
                className={`
                  absolute top-[7px] left-0 w-full h-[2px]
                  rounded-full bg-black dark:bg-white
                  transition-all duration-300
                  ${isOpen ? "opacity-0" : "opacity-100"}
                `}
              />
              <span
                className={`
                  absolute bottom-0 left-0 w-full h-[2px]
                  rounded-full bg-black dark:bg-white
                  transition-all duration-300
                  ${isOpen ? "-rotate-45 bottom-[7px]" : ""}
                `}
              />
            </div>
          </button>
        </div>
      </div>

      {/* SCROLL PROGRESS */}
      <motion.div
        aria-hidden
        style={{ scaleX: progress, background: ACCENT }}
        className="absolute bottom-[-1px] left-0 h-[2px] w-full origin-left"
      />

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="
              md:hidden
              border-t border-black/5 dark:border-white/10
              bg-white/90 dark:bg-black/80
              backdrop-blur-xl
              max-h-[calc(100vh-4rem)] overflow-y-auto
            "
          >
            <div className="px-6 py-6 flex flex-col gap-2">
              {navLinks.map((link) => {
                const active = isActiveLink(pathname, link.href);

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setIsOpen(false)}
                  >
                    <motion.div
                      whileTap={{ scale: 0.97 }}
                      className={`
                        rounded-2xl px-5 py-4 font-medium
                        transition-colors duration-300
                        ${
                          active
                            ? "text-white"
                            : "text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/5"
                        }
                      `}
                      style={active ? { background: ACCENT } : undefined}
                    >
                      {link.name}
                    </motion.div>
                  </Link>
                );
              })}

              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="mt-2 rounded-2xl px-5 py-4 text-center font-semibold text-white"
                style={{
                  background: ACCENT,
                  boxShadow: `0 8px 24px rgb(${ACCENT_RGB} / 0.35)`,
                }}
              >
                Hire me
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}