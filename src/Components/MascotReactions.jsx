"use client";

import { useEffect } from "react";
import { cue, lookAt, lookClear } from "@/lib/mascotCue";

// ------------------------------------------------------------
// Makes the mascot react to the page without wiring each section by hand.
//
// 1) Add attributes to any element:
//      data-mascot-look                     -> the mascot looks at it
//      data-mascot-say="Check this out"     -> and says something
//    Hover (mouse) and keyboard focus both trigger it.
//
// 2) Section awareness: the first time each section below scrolls into
//    view, the mascot says a short line about it.
//    Stays quiet while the guided tour is running (window.__mascotQuiet).
// ------------------------------------------------------------

const SECTION_LINES = {
  projects: "Take a look at these projects.",
  skills: "The stack, from React to PostgreSQL.",
  experience: "This is how it all started.",
  contact: "Say hello. I'll make sure it arrives!",
};

const SELECTOR = "[data-mascot-say],[data-mascot-look]";
const COOLDOWN_MS = 4000;

export default function MascotReactions() {
  useEffect(() => {
    let current = null;
    let lastAny = 0;
    const lastSaid = new WeakMap();

    const enter = (el) => {
      if (!el || el === current) return;
      current = el;

      const text = el.getAttribute("data-mascot-say") || undefined;
      const now = Date.now();
      const canSpeak = !!text && now - (lastSaid.get(el) || 0) > COOLDOWN_MS;

      if (canSpeak) {
        lastSaid.set(el, now);
        lastAny = now;
      }

      if (el.hasAttribute("data-mascot-look")) {
        lookAt(el, canSpeak ? text : undefined);
      } else if (canSpeak) {
        cue({ type: "say", text });
      }
    };

    const leave = (el, related) => {
      if (!el || el !== current) return;
      if (related && el.contains(related)) return;
      current = null;
      if (el.hasAttribute("data-mascot-look")) lookClear();
    };

    const closest = (target) =>
      target && typeof target.closest === "function" ? target.closest(SELECTOR) : null;

    const onOver = (e) => {
      if (e.pointerType === "touch") return;
      if (window.__mascotQuiet) return; // the guided tour is in control of the gaze
      enter(closest(e.target));
    };
    const onOut = (e) => {
      if (e.pointerType === "touch") return;
      leave(closest(e.target), e.relatedTarget);
    };
    const onFocusIn = (e) => {
      if (window.__mascotQuiet) return;
      enter(closest(e.target));
    };
    const onFocusOut = (e) => leave(closest(e.target), e.relatedTarget);

    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);

    // section awareness (one line per section per page load)
    const seen = new Set();
    const io = new IntersectionObserver(
      (entries) => {
        if (window.__mascotQuiet) return; // the guided tour is talking
        entries.forEach((entry) => {
          const id = entry.target.id;
          if (!entry.isIntersecting || seen.has(id)) return;
          if (Date.now() - lastAny < COOLDOWN_MS) return; // don't talk over another message
          seen.add(id);
          lastAny = Date.now();
          cue({ type: "say", text: SECTION_LINES[id], ms: 3200, sound: "chime" });
        });
      },
      { threshold: 0.2 }
    );
    Object.keys(SECTION_LINES).forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
      io.disconnect();
    };
  }, []);

  return null;
}