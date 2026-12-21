"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// three.js is only downloaded and started once the visitor has scrolled past the hero
const MouseTrackingMascot = dynamic(() => import("./MouseTrackingMascot"), { ssr: false });

/**
 * A small copy of the mascot pinned to the bottom-right corner.
 * - Not mounted at all until the hero first leaves the screen (no second WebGL
 *   context at page load).
 * - Only runs while the hero (#hero) is off-screen. On pages without a #hero
 *   (about, projects, contact) it is docked from the start.
 * - Hidden below the md breakpoint.
 * - While hidden behind the hero it is not keyboard-focusable.
 */
export default function DockedMascot() {
  const [heroVisible, setHeroVisible] = useState(true);
  const [everDocked, setEverDocked] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) {
      setHeroVisible(false);
      setEverDocked(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        setHeroVisible(e.isIntersecting);
        if (!e.isIntersecting) setEverDocked(true);
      },
      { threshold: 0.15 }
    );
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  if (!everDocked) return null;

  return (
    <div
      className={`fixed bottom-3 right-3 z-40 hidden h-[190px] w-[150px] transition-all duration-500 md:block ${
        heroVisible ? "translate-y-6 opacity-0" : "translate-y-0 opacity-100"
      }`}
      style={{ pointerEvents: heroVisible ? "none" : "auto" }}
    >
      <MouseTrackingMascot
        active={!heroVisible}
        focusable={!heroVisible}
        height="190px"
        className="w-full"
        bubble="side"
      />
    </div>
  );
}