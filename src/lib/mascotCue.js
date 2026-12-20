

export function cue(detail) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("mascot:cue", { detail }));
}

// Make the mascot look at an element (card, input, button...).
export function lookAt(el, text, ms) {
  if (!el) return;
  const r = el.getBoundingClientRect();
  cue({
    type: "look",
    clientX: r.left + r.width / 2,
    clientY: r.top + r.height / 2,
    text,
    ms,
  });
}

export const lookClear = () => cue({ type: "look-clear" });