"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { motion, useScroll, useSpring } from "framer-motion";

/* ---------- smooth scrolling (off for reduced motion) ---------- */
function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, anchors: true });
    window.__lenis = lenis;
    let raf;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);
  return null;
}

/* ---------- reading progress bar ---------- */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-accent"
      style={{ scaleX }}
    />
  );
}

/* ---------- boot screen: first visit per session, ~1.3s ---------- */
const BOOT_CSS = `
@keyframes boot-out{0%,78%{opacity:1;visibility:visible}100%{opacity:0;visibility:hidden}}
@keyframes boot-bar{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes boot-blink{0%,40%,52%,100%{transform:scaleY(1)}46%{transform:scaleY(.1)}}
.boot{animation:boot-out 1.3s ease forwards}
.boot-bar{transform-origin:left;animation:boot-bar 1s cubic-bezier(.22,1,.36,1) forwards}
.boot-eye{animation:boot-blink 1s ease .2s 1}
@media (prefers-reduced-motion:reduce){.boot{display:none}}
`;

function BootScreen() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("site:booted") === "1";
      sessionStorage.setItem("site:booted", "1");
    } catch {
      // storage blocked: just show it
    }
    if (seen) {
      setGone(true);
      return;
    }
    const t = setTimeout(() => setGone(true), 1400);
    return () => clearTimeout(t);
  }, []);

  if (gone) return null;

  // the CSS animation hides it by itself, so it never traps a visitor without JS
  return (
    <div
      aria-hidden
      className="boot pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 bg-white dark:bg-slate-950"
    >
      <style>{BOOT_CSS}</style>
      <div className="flex h-24 w-32 items-center justify-center gap-5 rounded-[2rem] bg-slate-900 shadow-xl dark:ring-1 dark:ring-white/10">
        <span className="boot-eye h-4 w-4 rounded-full bg-accent" />
        <span className="boot-eye h-4 w-4 rounded-full bg-accent" />
      </div>
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Waking up…</p>
      <div className="h-1 w-32 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
        <div className="boot-bar h-full bg-accent" />
      </div>
    </div>
  );
}

export default function SiteEffects() {
  return (
    <>
      <BootScreen />
      <SmoothScroll />
      <ScrollProgress />
    </>
  );
}