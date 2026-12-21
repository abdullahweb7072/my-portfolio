"use client";

import { useEffect } from "react";
import { mascot } from "@/lib/mascotCue";
import { confettiBurst } from "@/lib/confetti";

const KONAMI = "ArrowUp,ArrowUp,ArrowDown,ArrowDown,ArrowLeft,ArrowRight,ArrowLeft,ArrowRight,b,a";

// type these anywhere on the page (not inside a form field)
const WORDS = {
  "hire me": () => {
    mascot.celebrate("Best decision of the day. Let's talk!");
    confettiBurst();
  },
  dizzy: () => mascot.mood("dizzy", { text: "Whoaaa…", ms: 2400 }),
  sleep: () => mascot.mood("sleepy"),
};

export default function MascotEasterEggs() {
  useEffect(() => {
    let seq = [];
    let buf = "";

    const onKey = (e) => {
      const t = e.target;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;

      seq = [...seq, key].slice(-10);
      if (seq.join(",") === KONAMI) {
        seq = [];
        confettiBurst({ count: 220 });
        mascot.celebrate("Konami code! +30 lives.");
        return;
      }

      if (e.key.length === 1) {
        buf = (buf + key).slice(-16);
        for (const word of Object.keys(WORDS)) {
          if (buf.endsWith(word)) {
            buf = "";
            WORDS[word]();
            break;
          }
        }
      }
    };

    // copying an email address
    const onCopy = () => {
      const sel = String(window.getSelection?.() || "");
      if (sel.includes("@") && sel.length < 80) {
        mascot.say("Emailing me? Great choice!", 2800, "chime");
      }
    };

    window.addEventListener("keydown", onKey);
    document.addEventListener("copy", onCopy);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("copy", onCopy);
    };
  }, []);

  return null;
}