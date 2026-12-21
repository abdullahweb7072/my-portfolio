"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { mascot } from "@/lib/mascotCue";
import { scrollToTarget } from "@/lib/scroll";
import { confettiBurst } from "@/lib/confetti";
import { siteConfig } from "@/lib/siteConfig";

const OFFERED = "tour:offered";

export default function GuidedTour() {
  const pathname = usePathname();
  const router = useRouter();
  const [mode, setMode] = useState("idle"); // idle | offer | running
  const [index, setIndex] = useState(0);
  const [steps, setSteps] = useState([]);
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const pending = useRef(false);
  const lookTimer = useRef();

  const showStep = useCallback((list, i) => {
    const el = document.getElementById(list[i].id);
    if (!el) return;
    scrollToTarget(el);
    clearTimeout(lookTimer.current);
    // look after the scroll settles so the gaze points at the right place
    lookTimer.current = setTimeout(() => {
      mascot.look(el);
      mascot.wave();
    }, 750);
  }, []);

  const begin = useCallback(() => {
    const list = siteConfig.tour.filter((s) => document.getElementById(s.id));
    if (!list.length) return;
    window.__mascotQuiet = true; // MascotReactions stays quiet during the tour
    setSteps(list);
    setIndex(0);
    setMode("running");
    showStep(list, 0);
  }, [showStep]);

  const end = useCallback((finished) => {
    clearTimeout(lookTimer.current);
    window.__mascotQuiet = false;
    mascot.lookClear();
    setMode("idle");
    if (finished) {
      mascot.celebrate("That's the tour! Say hi whenever you're ready.");
      confettiBurst({ count: 80 });
    }
  }, []);

  const go = (delta) => {
    const i = index + delta;
    if (i >= steps.length) return end(true);
    if (i < 0) return;
    setIndex(i);
    showStep(steps, i);
  };

  // start from anywhere (palette, button): the tour lives on the home page
  useEffect(() => {
    const onStart = () => {
      if (modeRef.current === "running") return;
      if (window.location.pathname !== "/") {
        pending.current = true;
        router.push("/");
      } else {
        begin();
      }
    };
    window.addEventListener("tour:start", onStart);
    return () => window.removeEventListener("tour:start", onStart);
  }, [begin, router]);

  useEffect(() => {
    if (pathname === "/" && pending.current) {
      pending.current = false;
      const t = setTimeout(begin, 900);
      return () => clearTimeout(t);
    }
    if (pathname !== "/" && modeRef.current !== "idle" && !pending.current) end(false);
  }, [pathname, begin, end]);

  // one friendly offer per session, a few seconds after arriving
  useEffect(() => {
    if (pathname !== "/") return;
    let offered = false;
    try {
      offered = sessionStorage.getItem(OFFERED) === "1";
    } catch {
      // ignore
    }
    if (offered) return;
    const t = setTimeout(() => {
      if (modeRef.current !== "idle") return;
      try {
        sessionStorage.setItem(OFFERED, "1");
      } catch {
        // ignore
      }
      setMode("offer");
      mascot.say("Want the 30-second tour?", 4000, "hi");
    }, 12000);
    return () => clearTimeout(t);
  }, [pathname]);

  // Esc ends the tour or dismisses the offer
  useEffect(() => {
    if (mode === "idle") return;
    const onKey = (e) => e.key === "Escape" && end(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, end]);

  useEffect(
    () => () => {
      clearTimeout(lookTimer.current);
      window.__mascotQuiet = false;
    },
    []
  );

  if (mode === "idle") return null;

  const step = steps[index];
  const primary =
    "rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:opacity-90 dark:bg-white dark:text-slate-900";
  const ghost =
    "rounded-full px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10";

  return (
    <div
      role="dialog"
      aria-label="Site tour"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 z-[80] w-[min(92vw,420px)] -translate-x-1/2 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-2xl backdrop-blur dark:border-white/10 dark:bg-slate-900/95"
    >
      {mode === "offer" ? (
        <>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            Want the 30-second tour?
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            I'll show you the best parts of this site.
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button type="button" className={primary} onClick={begin}>
              Start the tour
            </button>
            <button
              type="button"
              className={ghost}
              onClick={() => {
                setMode("idle");
                mascot.say("No problem. Press Ctrl K any time.", 3000);
              }}
            >
              Not now
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5" aria-hidden>
              {steps.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 w-6 rounded-full ${
                    i <= index ? "bg-accent" : "bg-slate-200 dark:bg-white/15"
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] text-slate-400">
              {index + 1} of {steps.length}
            </span>
          </div>
          <p className="mt-3 text-sm text-slate-800 dark:text-slate-100">{step.text}</p>
          <div className="mt-3 flex items-center gap-2">
            <button type="button" className={primary} onClick={() => go(1)}>
              {index === steps.length - 1 ? "Finish" : "Next"}
            </button>
            {index > 0 && (
              <button type="button" className={ghost} onClick={() => go(-1)}>
                Back
              </button>
            )}
            <button type="button" className={`${ghost} ml-auto`} onClick={() => end(false)}>
              Skip
            </button>
          </div>
        </>
      )}
    </div>
  );
}