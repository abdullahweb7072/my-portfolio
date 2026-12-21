// ------------------------------------------------------------
// Tiny synthesized sound effects for the mascot (no audio files).
// OFF by default. The visitor opts in with the speaker button on the
// mascot, and the choice is remembered in localStorage.
// ------------------------------------------------------------

const KEY = "mascot:sound";

let ctx = null;
let enabled = null; // read lazily from localStorage
const lastPlayed = {};

function readEnabled() {
  if (enabled === null) {
    try {
      enabled = localStorage.getItem(KEY) === "1";
    } catch {
      enabled = false;
    }
  }
  return enabled;
}

export const isSoundEnabled = () => typeof window !== "undefined" && readEnabled();

export function setSoundEnabled(on) {
  enabled = !!on;
  try {
    localStorage.setItem(KEY, enabled ? "1" : "0");
  } catch {
    // storage can be blocked; the choice just lasts for this visit
  }
  if (typeof window !== "undefined") window.dispatchEvent(new Event("mascot:sound"));
}

// Flip the setting. Call from a click so the browser allows audio, and
// confirm with a chime when turning on. Returns the new state.
export function toggleSound() {
  const next = !isSoundEnabled();
  setSoundEnabled(next);
  if (next) playSound("chime");
  return next;
}

function getCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}

function tone(c, { freq, start = 0, dur = 0.12, type = "sine", gain = 0.05, to }) {
  const t0 = c.currentTime + start;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g);
  g.connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.03);
}

// Notes are intentionally short and quiet.
const SOUNDS = {
  tap: [{ freq: 660, dur: 0.09, type: "triangle", to: 880 }],
  boop: [{ freq: 230, dur: 0.15, gain: 0.07, to: 160 }],
  chime: [
    { freq: 880, dur: 0.14 },
    { freq: 1320, start: 0.09, dur: 0.2 },
  ],
  hi: [
    { freq: 523, dur: 0.09, type: "triangle" },
    { freq: 659, start: 0.08, dur: 0.12, type: "triangle" },
  ],
  celebrate: [
    { freq: 523, dur: 0.1, type: "triangle" },
    { freq: 659, start: 0.09, dur: 0.1, type: "triangle" },
    { freq: 784, start: 0.18, dur: 0.1, type: "triangle" },
    { freq: 1047, start: 0.27, dur: 0.22, type: "triangle" },
  ],
  sad: [
    { freq: 330, dur: 0.22, to: 220 },
    { freq: 247, start: 0.2, dur: 0.32, to: 185 },
  ],
  dizzy: [
    { freq: 440, dur: 0.14, to: 330 },
    { freq: 330, start: 0.13, dur: 0.14, to: 440 },
    { freq: 440, start: 0.26, dur: 0.18, to: 300 },
  ],
  wake: [
    { freq: 392, dur: 0.1 },
    { freq: 523, start: 0.1, dur: 0.16 },
  ],
  think: [
    { freq: 300, dur: 0.08 },
    { freq: 360, start: 0.11, dur: 0.1 },
  ],
  pet: [{ freq: 520, dur: 0.24, gain: 0.035, to: 640 }],
};

export function playSound(name) {
  if (typeof window === "undefined" || !readEnabled()) return;
  const list = SOUNDS[name];
  if (!list) return;
  const now = performance.now();
  if (now - (lastPlayed[name] || 0) < 120) return; // no machine-gun repeats
  lastPlayed[name] = now;
  try {
    const c = getCtx();
    if (!c) return;
    list.forEach((n) => tone(c, n));
  } catch {
    // audio can fail (autoplay policy, no device); the mascot just stays quiet
  }
}