"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { about } from "@/data/about";
import { cue } from "@/lib/mascotCue";

const SMOOTH_EASE = [0.16, 1, 0.3, 1];

const gridV = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const tileV = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: SMOOTH_EASE } },
};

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
function Tile({ className = "", children }) {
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
      variants={tileV}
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

const label = "mb-3 text-sm font-medium text-accent-text";

export default function AboutSection() {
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
        variants={gridV}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative z-10 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-6 lg:auto-rows-[minmax(150px,auto)]"
      >
        {/* PORTRAIT (tall) */}
        <Tile className="min-h-[360px] !p-0 md:col-span-2 md:row-span-2 md:min-h-[420px]">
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
        </Tile>

        {/* BIO */}
        <Tile className="md:col-span-4">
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
        </Tile>

        {/* RIGHT NOW */}
        <Tile className="md:col-span-2">
          <p className={label}>{about.now.title}</p>
          <ul className="space-y-2.5">
            {about.now.items.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm text-[var(--foreground)]/75">
                <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </Tile>

        {/* LOCATION, TIME, AVAILABILITY */}
        <Tile className="md:col-span-2">
          <p className={label}>Based in</p>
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
        </Tile>

        {/* STUDYING */}
        <Tile className="md:col-span-2">
          <p className={label}>{about.study.title}</p>
          <p className="text-sm leading-relaxed text-[var(--foreground)]/75">{about.study.text}</p>
          <Link
            href={about.study.href}
            className="mt-auto pt-5 text-sm font-medium text-accent-text underline-offset-4 hover:underline"
          >
            {about.study.cta}
          </Link>
        </Tile>

        {/* FUN FACT */}
        <Tile className="md:col-span-2">
          <p className={label}>{about.funFact.title}</p>
          <p className="text-sm leading-relaxed text-[var(--foreground)]/75">{about.funFact.text}</p>
        </Tile>

        {/* CV */}
        <Tile className="md:col-span-2">
          <p className={label}>Want the details?</p>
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
        </Tile>
      </motion.div>
    </motion.section>
  );
}