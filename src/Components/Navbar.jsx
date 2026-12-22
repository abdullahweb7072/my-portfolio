"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { cue } from "@/lib/mascotCue";

const ACCENT = "var(--accent, #2563eb)";
const ACCENT_RGB = "var(--accent-rgb, 37 99 235)";

const navLinks = [
  { name: "Home", id: "hero", say: "Welcome back!" },
  { name: "About", id: "about", say: "Curious about Abdullah?" },
  { name: "Projects", id: "projects", say: "The fun part." },
  { name: "Skills", id: "skills", say: "Check out his skills!" },
  {
    name: "Experience",
    id: "experience",
    say: "See his experience!",
  },
  {
    name: "Academic",
    id: "academic",
    href: "/academic",
    say: "He studies too.",
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const pathname = usePathname();
  const router = useRouter();

  // Scroll progress bar
  const { scrollYProgress } = useScroll();

  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.4,
  });

  // Track the currently visible section
 useEffect(() => {
  const sectionIds = [
    "hero",
    "about",
    "projects",
    "skills",
    "experience",
  ];

  let ticking = false;

  const updateActiveSection = () => {
    const activationPoint = window.innerHeight * 0.35;
    let currentSection = "hero";

    for (const id of sectionIds) {
      const section = document.getElementById(id);

      if (!section) continue;

      const rect = section.getBoundingClientRect();

      if (rect.top <= activationPoint) {
        currentSection = id;
      }
    }

    setActiveSection(currentSection);
    ticking = false;
  };

  const handleScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateActiveSection);
      ticking = true;
    }
  };

  updateActiveSection();

  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("resize", updateActiveSection);

  return () => {
    window.removeEventListener("scroll", handleScroll);
    window.removeEventListener("resize", updateActiveSection);
  };
}, []);

  // Smooth scrolling
  const scrollToSection = (id) => {
    setIsOpen(false);

    // Return to homepage if currently on another page
    if (pathname !== "/") {
      router.push(`/#${id}`);
      return;
    }

    const section = document.getElementById(id);

    if (!section) return;

    const navbarHeight = 80;

    const position =
      section.getBoundingClientRect().top +
      window.scrollY -
      navbarHeight;

    window.scrollTo({
      top: id === "hero" ? 0 : position,
      behavior: "smooth",
    });

    setActiveSection(id);
  };

  // Lock page scroll and close on Escape
  useEffect(() => {
    if (!isOpen) return;

    const prev = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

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
        <button
          type="button"
          onClick={() => scrollToSection("hero")}
          className="
            text-2xl font-black tracking-tight
            text-black dark:text-white
            transition-transform duration-300
            hover:scale-105
          "
        >
          Abdullah
          <span style={{ color: ACCENT }}>.</span>
        </button>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = activeSection === link.id;

            const navClass = `
              relative rounded-full px-4 py-2 text-[15px] font-medium
              transition-colors duration-300
              ${
                active
                  ? "text-black dark:text-white"
                  : "text-black/60 hover:text-black dark:text-white/60 dark:hover:text-white"
              }
            `;

            const content = (
              <>
                {active && (
                  <motion.span
                    layoutId="navbar-pill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                    }}
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: `rgb(${ACCENT_RGB} / 0.14)`,
                      boxShadow: `inset 0 0 0 1px rgb(${ACCENT_RGB} / 0.35)`,
                    }}
                  />
                )}

                <span className="relative z-10">
                  {link.name}
                </span>
              </>
            );

            // Academic opens as a separate page
            if (link.href) {
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  onMouseEnter={() =>
                    cue({ type: "wave", text: link.say })
                  }
                  aria-current={active ? "page" : undefined}
                  className={navClass}
                >
                  {content}
                </Link>
              );
            }

            // Homepage sections smooth scroll
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                onMouseEnter={() =>
                  cue({ type: "wave", text: link.say })
                }
                aria-current={active ? "location" : undefined}
                className={navClass}
              >
                {content}
              </button>
            );
          })}
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3">
          {/* THEME TOGGLE */}
          <div className="hidden md:flex">
            <ThemeToggle />
          </div>

          {/* HIRE ME */}
          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            onMouseEnter={() =>
              cue({
                type: "happy",
                text: "Say hi, he replies fast.",
              })
            }
            className="
              hidden md:inline-flex items-center justify-center
              rounded-full px-5 py-2.5 text-sm font-semibold text-white
              transition-transform duration-200
              hover:scale-[1.05] active:scale-95
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-offset-2
            "
            style={{
              background: ACCENT,
              boxShadow: `0 8px 24px rgb(${ACCENT_RGB} / 0.35)`,
            }}
          >
            Hire me
          </button>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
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
        style={{
          scaleX: progress,
          background: ACCENT,
        }}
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
                const active = activeSection === link.id;

                const mobileClass = `
                  rounded-2xl px-5 py-4 font-medium text-left
                  transition-colors duration-300
                  ${
                    active
                      ? "text-white"
                      : "text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/5"
                  }
                `;

                const mobileStyle = active
                  ? { background: ACCENT }
                  : undefined;

                // Academic opens as a separate page
                if (link.href) {
                  return (
                    <motion.div
                      key={link.id}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`block ${mobileClass}`}
                        style={mobileStyle}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                }

                // Homepage sections smooth scroll
                return (
                  <motion.button
                    key={link.id}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => scrollToSection(link.id)}
                    aria-current={active ? "location" : undefined}
                    className={mobileClass}
                    style={mobileStyle}
                  >
                    {link.name}
                  </motion.button>
                );
              })}

              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="mt-2 rounded-2xl px-5 py-4 text-center font-semibold text-white"
                style={{
                  background: ACCENT,
                  boxShadow: `0 8px 24px rgb(${ACCENT_RGB} / 0.35)`,
                }}
              >
                Hire me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}