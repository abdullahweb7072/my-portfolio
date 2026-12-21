"use client";

import { useEffect } from "react";
import Link from "next/link";
import { mascot } from "@/lib/mascotCue";

export default function NotFound() {
  useEffect(() => {
    // wait for the lazy-loaded docked mascot to come alive
    const t = setTimeout(() => {
      mascot.mood("sad", { text: "I looked everywhere… this page isn't here.", ms: 6000 });
    }, 1800);
    return () => {
      clearTimeout(t);
      mascot.clearMood();
    };
  }, []);

  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-8xl font-bold tracking-tight text-accent sm:text-9xl">404</p>
      <h1 className="mt-4 text-2xl font-semibold text-slate-900 dark:text-white">
        This page wandered off
      </h1>
      <p className="mt-2 max-w-md text-slate-600 dark:text-slate-300">
        The link may be broken or the page may have moved. Let's get you back on track.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90 dark:bg-white dark:text-slate-900"
        >
          Back home
        </Link>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("palette:open"))}
          className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/10"
        >
          Search the site
        </button>
      </div>
    </main>
  );
}