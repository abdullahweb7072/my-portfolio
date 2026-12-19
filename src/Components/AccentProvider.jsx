"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

export const ACCENTS = [
  { name: "Azure", color: "#2b8cff", ink: "#04142e" },
  { name: "Violet", color: "#8b6bff", ink: "#0f0a2e" },
  { name: "Mint", color: "#16d9a6", ink: "#04261c" },
  { name: "Coral", color: "#ff6f61", ink: "#2a0a06" },
];

const STORAGE_KEY = "accent-theme";
const AccentContext = createContext(null);

export function AccentProvider({ children }) {
  const [index, setIndex] = useState(0);
  const ref = useRef(0);

  // restore the visitor's last choice
  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY));
      if (Number.isInteger(saved) && saved >= 0 && saved < ACCENTS.length) {
        ref.current = saved;
        setIndex(saved);
      }
    } catch {}
  }, []);

  // push the colour into CSS variables for the whole site
  useEffect(() => {
    const t = ACCENTS[index];
    const root = document.documentElement;
    root.style.setProperty("--accent", t.color);
    root.style.setProperty("--accent-ink", t.ink);
    root.dataset.accent = t.name.toLowerCase();
    try {
      localStorage.setItem(STORAGE_KEY, String(index));
    } catch {}
  }, [index]);

  const setTheme = useCallback((i) => {
    ref.current = i;
    setIndex(i);
    return ACCENTS[i].name;
  }, []);

  const cycleTheme = useCallback(() => setTheme((ref.current + 1) % ACCENTS.length), [setTheme]);

  const value = useMemo(
    () => ({ theme: ACCENTS[index], index, themes: ACCENTS, setTheme, cycleTheme }),
    [index, setTheme, cycleTheme]
  );

  return <AccentContext.Provider value={value}>{children}</AccentContext.Provider>;
}

export function useAccent() {
  const ctx = useContext(AccentContext);
  if (!ctx) throw new Error("Wrap your app in <AccentProvider> (inside your existing ThemeProvider).");
  return ctx;
}

/** Optional colour dots for your navbar. Stays in sync with the mascot's antenna. */
export function AccentDots({ className = "" }) {
  const { themes, index, setTheme } = useAccent();
  return (
    <div className={`flex items-center gap-2 ${className}`} role="radiogroup" aria-label="Accent colour">
      {themes.map((t, i) => (
        <button
          key={t.name}
          type="button"
          role="radio"
          aria-checked={i === index}
          aria-label={t.name}
          onClick={() => setTheme(i)}
          className="h-5 w-5 rounded-full border-2 transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            background: t.color,
            borderColor: i === index ? "#fff" : "transparent",
            outlineColor: t.color,
          }}
        />
      ))}
    </div>
  );
}
