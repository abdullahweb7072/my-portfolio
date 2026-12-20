"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { lookAt, lookClear } from "@/lib/mascotCue";

const SMOOTH_EASE = [0.16, 1, 0.3, 1];

export default function ProjectCard({ project, index }) {
  const card = useRef(null);

  // cursor-follow spotlight in the current accent colour
  const onMove = (e) => {
    const el = card.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.article
      ref={card}
      onMouseMove={onMove}
      onMouseEnter={() => lookAt(card.current, `${project.title}? Good pick.`)}
      onMouseLeave={lookClear}
      variants={{
        hidden: { opacity: 0, y: 35 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: SMOOTH_EASE } },
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-white/[0.09] bg-white/[0.025] backdrop-blur-xl transition-colors duration-500 hover:border-[rgb(var(--accent-rgb,59_130_246)/0.4)]"
    >
      {/* spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(360px circle at var(--mx,50%) var(--my,50%), rgb(var(--accent-rgb,59 130 246) / 0.14), transparent 60%)",
        }}
      />

      {/* image */}
      <div className="relative h-[210px] overflow-hidden sm:h-[230px]">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes="(min-width:1280px) 380px, (min-width:768px) 50vw, 100vw"
          className="object-cover brightness-[0.8] transition-all duration-700 group-hover:scale-[1.04] group-hover:brightness-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] text-white/80 backdrop-blur-md">
          {project.year}
        </span>
      </div>

      {/* body */}
      <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-bold text-[var(--foreground)] sm:text-2xl">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]/70">{project.summary}</p>

        <p className="mt-4 text-xs leading-relaxed text-[var(--foreground)]/50">
          <span className="font-semibold text-[var(--foreground)]/70">Why: </span>
          {project.problem}
        </p>

        <ul className="mt-4 space-y-1.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-2 text-xs text-[var(--foreground)]/65">
              <span
                aria-hidden
                className="mt-[6px] h-1 w-1 shrink-0 rounded-full"
                style={{ background: "var(--accent,#3b82f6)" }}
              />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.techs.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-[var(--foreground)]/60"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-3 pt-6">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full px-4 py-2 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.04] active:scale-95"
            style={{ background: "var(--accent,#3b82f6)" }}
          >
            Open live site
          </a>
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-[var(--foreground)]/80 transition-colors hover:border-white/35"
            >
              Source code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}