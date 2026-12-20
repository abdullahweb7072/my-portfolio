"use client";

import { useEffect } from "react";
import { useAccent } from "./AccentProvider";

/**
 * Copies the mascot's current accent colour onto <html> as CSS variables,
 * so poking the antenna re-themes the whole page.
 *
 *   --accent        "#3b82f6"
 *   --accent-rgb    "59 130 246"   (for rgb(var(--accent-rgb) / 0.2))
 *
 * Render it once, anywhere inside the AccentProvider. No visible output.
 */
function hexToRgb(hex) {
  const h = String(hex).replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  if (Number.isNaN(n)) return "59 130 246";
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

export default function AccentBridge() {
  const { theme } = useAccent();

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--accent", theme.color);
    root.style.setProperty("--accent-rgb", hexToRgb(theme.color));
  }, [theme.color]);

  return null;
}