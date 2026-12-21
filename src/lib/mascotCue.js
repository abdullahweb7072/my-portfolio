// ------------------------------------------------------------
// mascotCue: the bridge between the site and the mascot.
// Everything goes through one window event, "mascot:cue".
// The old exports (cue, lookAt, lookClear) still work unchanged.
// ------------------------------------------------------------

export function cue(detail) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("mascot:cue", { detail }));
}

// Make the mascot look at an element (card, input, button...) or at a
// screen point ({ x, y } in client coordinates).
export function lookAt(target, text, ms) {
  if (!target) return;
  let x;
  let y;
  if (typeof target.getBoundingClientRect === "function") {
    const r = target.getBoundingClientRect();
    x = r.left + r.width / 2;
    y = r.top + r.height / 2;
  } else {
    x = target.x;
    y = target.y;
  }
  cue({ type: "look", clientX: x, clientY: y, text, ms });
}

export const lookClear = () => cue({ type: "look-clear" });

// ------------------------------------------------------------
// Friendly API
//
//   mascot.say("Nice choice!", 2500);
//   mascot.wave("Welcome!");
//   mascot.look(element, "Check this out");
//   mascot.lookClear();
//   mascot.mood("thinking");                       // stays until cleared
//   mascot.mood("sad", { text: "Oops", ms: 4000 }); // or for a set time
//   mascot.clearMood();
//   mascot.celebrate("We did it!");
//
// Moods: happy | surprised | thinking | sad | sleepy | dizzy
// ------------------------------------------------------------

export const mascot = {
  say: (text, ms) => cue({ type: "say", text, ms }),
  wave: (text) => cue({ type: "wave", text }),
  look: lookAt,
  lookClear,
  mood: (mood, opts = {}) => cue({ type: "mood", mood, ...opts }),
  clearMood: () => cue({ type: "mood-clear" }),
  celebrate: (text) => cue({ type: "celebrate", text }),
};