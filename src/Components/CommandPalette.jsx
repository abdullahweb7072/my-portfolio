"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAccent } from "./AccentProvider";
import { mascot } from "@/lib/mascotCue";
import { scrollToTarget } from "@/lib/scroll";
import { confettiBurst } from "@/lib/confetti";
import { siteConfig } from "@/lib/siteConfig";

export default function CommandPalette() {
  const router = useRouter();
  const { cycleTheme } = useAccent();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [mac, setMac] = useState(false);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const returnFocus = useRef(null);
  const openRef = useRef(false);
  openRef.current = open;

  const openPalette = useCallback(() => {
    returnFocus.current = document.activeElement;
    setQuery("");
    setActive(0);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  const items = useMemo(() => {
    const goSection = (id) => {
      const el = document.getElementById(id);
      if (el) scrollToTarget(el);
      else router.push(id === "hero" ? "/" : `/#${id}`);
    };
    const openUrl = (url) => window.open(url, "_blank", "noopener,noreferrer");

    return [
      ...siteConfig.sections.map((s) => ({
        group: "Jump to",
        label: s.label,
        run: () => goSection(s.id),
      })),
      ...siteConfig.pages.map((p) => ({
        group: "Pages",
        label: p.label,
        run: () => router.push(p.href),
      })),
      {
        group: "Actions",
        label: "Take the 30-second tour",
        keywords: "guide walkthrough",
        run: () => window.dispatchEvent(new Event("tour:start")),
      },
      {
        group: "Actions",
        label: "Change accent colour",
        keywords: "theme color",
        run: () => {
          const name = cycleTheme();
          mascot.say(`${name} mode on`, 2200, "chime");
        },
      },
      {
        group: "Actions",
        label: "Copy email address",
        keywords: "mail contact",
        run: async () => {
          try {
            await navigator.clipboard.writeText(siteConfig.email);
            mascot.say("Email copied. Talk soon!", 2600, "chime");
          } catch {
            mascot.say(`Email me at ${siteConfig.email}`, 4500);
          }
        },
      },
      {
        group: "Actions",
        label: "Download resume",
        keywords: "cv pdf",
        run: () => openUrl(siteConfig.resume),
      },
      { group: "Links", label: "GitHub", run: () => openUrl(siteConfig.github) },
      { group: "Links", label: "LinkedIn", run: () => openUrl(siteConfig.linkedin) },
      {
        group: "Fun",
        label: "Surprise me",
        keywords: "party confetti",
        run: () => {
          confettiBurst();
          mascot.celebrate("Surprise!");
        },
      },
    ];
  }, [router, cycleTheme]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => `${i.label} ${i.keywords || ""}`.toLowerCase().includes(q));
  }, [items, query]);

  const safeActive = Math.min(active, Math.max(results.length - 1, 0));

  const run = (item) => {
    if (!item) return;
    close();
    // let the page unlock scrolling before the action runs
    setTimeout(item.run, 90);
  };

  // shortcut + external open event
  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (openRef.current) close();
        else openPalette();
      }
    };
    const onOpen = () => openPalette();
    window.addEventListener("keydown", onKey);
    window.addEventListener("palette:open", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("palette:open", onOpen);
    };
  }, [openPalette, close]);

  // while open: lock scroll, focus the input, mascot "thinks"
  useEffect(() => {
    if (!open) return;
    const lenis = window.__lenis;
    if (lenis) lenis.stop();
    else document.body.style.overflow = "hidden";
    mascot.mood("thinking", { text: "Where to?" });
    const raf = requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      cancelAnimationFrame(raf);
      if (lenis) lenis.start();
      else document.body.style.overflow = "";
      mascot.clearMood();
      returnFocus.current?.focus?.();
    };
  }, [open]);

  // keep the highlighted row visible
  useEffect(() => {
    listRef.current
      ?.querySelector('[data-active="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [safeActive, open]);

  const onKeyDown = (e) => {
    const n = Math.max(results.length, 1);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((safeActive + 1) % n);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((safeActive - 1 + n) % n);
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[safeActive]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      e.preventDefault(); // simple focus trap: the input is the only stop
    }
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={openPalette}
          aria-label="Open quick actions"
          className="fixed bottom-3 left-3 z-40 hidden items-center gap-2 rounded-full border border-slate-300/60 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-600 shadow backdrop-blur transition hover:scale-105 focus-visible:ring-2 focus-visible:ring-accent/60 dark:border-white/10 dark:bg-slate-800/80 dark:text-slate-200 md:flex"
        >
          Quick actions
          <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-sans text-[10px] dark:border-white/20">
            {mac ? "⌘" : "Ctrl"} K
          </kbd>
        </button>
      )}

      {open && (
        <div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-slate-950/40 px-4 pt-[15vh] backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Quick actions"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-slate-900"
          >
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onKeyDown}
              role="combobox"
              aria-expanded="true"
              aria-controls="palette-list"
              aria-activedescendant={results.length ? `palette-item-${safeActive}` : undefined}
              placeholder="Type a command or search…"
              className="w-full border-b border-slate-200 bg-transparent px-4 py-3.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:border-white/10 dark:text-white"
            />

            <div
              ref={listRef}
              id="palette-list"
              role="listbox"
              data-lenis-prevent
              className="max-h-72 overflow-y-auto p-2"
            >
              {results.length === 0 && (
                <p className="px-3 py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                  Nothing matches “{query}”.
                </p>
              )}
              {results.map((item, i) => (
                <div key={`${item.group}-${item.label}`}>
                  {(i === 0 || results[i - 1].group !== item.group) && (
                    <p className="px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      {item.group}
                    </p>
                  )}
                  <div
                    id={`palette-item-${i}`}
                    role="option"
                    aria-selected={i === safeActive}
                    data-active={i === safeActive}
                    onMouseMove={() => setActive(i)}
                    onClick={() => run(item)}
                    className={`cursor-pointer rounded-lg px-3 py-2 text-sm ${
                      i === safeActive
                        ? "bg-accent/15 text-slate-900 dark:text-white"
                        : "text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 px-4 py-2 text-[11px] text-slate-400 dark:border-white/10">
              <span>↑↓ to move · Enter to select</span>
              <span>Esc to close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}