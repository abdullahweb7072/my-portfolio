"use client";

import DockedMascot from "./DockedMascot";
import MascotReactions from "./MascotReactions";
import MascotEasterEggs from "./MascotEasterEggs";
import CommandPalette from "./CommandPalette";
import GuidedTour from "./GuideTour";
import MascotChat from "./chat/MascotChat";

// Mount once in your root layout, inside the same provider that wraps
// the app (the mascot and palette read the accent theme from AccentProvider).
export default function MascotLayer() {
  return (
    <>
      <DockedMascot />
      <MascotReactions />
      <MascotEasterEggs />
      <CommandPalette />
      <GuidedTour />
      <MascotChat />
    </>
  );
}