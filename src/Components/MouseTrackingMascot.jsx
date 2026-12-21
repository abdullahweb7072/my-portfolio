"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useAccent } from "./AccentProvider";
import { cue } from "@/lib/mascotCue";
import { playSound, isSoundEnabled, toggleSound } from "@/lib/mascotSound";

/* ------------------------------------------------------------------ */
/*  Config                                                             */
/* ------------------------------------------------------------------ */

const LINES = {
  head: ["Hi there!", "Hehe, that tickles.", "Hello, human.", "Ready when you are."],
  body: ["Careful, I'm ticklish!", "Boop!", "Hey, that's my power core."],
  arm: ["High five!", "Up top!"],
  hints: [
    "Psst… click me.",
    "Try dragging me around.",
    "Poke my antenna.",
    "Double-click for a trick.",
    "Ask me anything, tap the chat button!", // CHAT
  ],
  dizzy: ["Whoa… everything's spinning!", "Too… fast…", "I see stars!"],
  wake: ["Oh! I'm awake!", "Huh? I was just resting my eyes."],
  pet: ["Purrrr… wait, wrong species.", "That's nice.", "Aww, thanks!"],
};

// moods that stay on until cleared (or until a `ms` is given)
const STICKY_MOODS = new Set(["thinking", "sad"]);

// sound that goes with each mood when it is set from outside
const MOOD_SOUND = {
  happy: "hi",
  surprised: "boop",
  sad: "sad",
  thinking: "think",
  dizzy: "dizzy",
};

const PET_AFTER = 2; // seconds of hovering before the mascot feels petted

const TAU = Math.PI * 2;
const WHITE = new THREE.Color("#ffffff");
const SHADOW_INK = new THREE.Color("#0c183c");
const CONFETTI = ["#ffd166", "#06d6a0", "#4cc9f0", "#ef476f", "#c77dff"].map(
  (c) => new THREE.Color(c)
);
const { damp, lerp } = THREE.MathUtils;
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// the first mascot to come alive greets the visitor, once per page load
let greeted = false;

function greeting() {
  const h = new Date().getHours();
  const part =
    h < 5
      ? "Burning the midnight oil?"
      : h < 12
      ? "Good morning!"
      : h < 18
      ? "Good afternoon!"
      : "Good evening!";
  let returning = false;
  try {
    returning = !!localStorage.getItem("mascot:visited");
    localStorage.setItem("mascot:visited", "1");
  } catch {
    // storage can be blocked; the greeting just stays generic
  }
  return returning ? `${part} Welcome back.` : `${part} Move around, click, or drag me.`;
}

function makeGlowTexture(inner = "rgba(255,255,255,1)", outer = "rgba(255,255,255,0)") {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, inner);
  grad.addColorStop(1, outer);
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeLetterTexture(char) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  g.fillStyle = "#ffffff";
  g.font = "bold 100px system-ui, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(char, 64, 70);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const zoneOf = (obj) => {
  while (obj) {
    if (obj.userData && obj.userData.zone) return obj.userData.zone;
    obj = obj.parent;
  }
  return "head";
};

/* ------------------------------------------------------------------ */
/*  Sparkle particles                                                  */
/* ------------------------------------------------------------------ */

const MAX_PARTICLES = 64;

function Sparkles({ api, color, dark }) {
  const points = useRef();
  const tint = useRef(new THREE.Color(color));
  const darkRef = useRef(dark);
  darkRef.current = dark;
  const tex = useMemo(() => makeGlowTexture(), []);
  const d = useMemo(
    () => ({
      pos: Float32Array.from({ length: MAX_PARTICLES * 3 }, (_, i) => (i % 3 === 1 ? -9999 : 0)),
      col: new Float32Array(MAX_PARTICLES * 3),
      base: new Float32Array(MAX_PARTICLES * 3),
      vel: new Float32Array(MAX_PARTICLES * 3),
      life: new Float32Array(MAX_PARTICLES),
      next: 0,
    }),
    []
  );

  useEffect(() => {
    tint.current.set(color);
  }, [color]);

  useEffect(() => {
    api.current = {
      // multi = confetti colours instead of the accent colour
      burst(origin, count = 14, multi = false) {
        for (let n = 0; n < count; n++) {
          const i = d.next++ % MAX_PARTICLES;
          const a = Math.random() * TAU;
          const speed = 0.6 + Math.random() * 1.2;
          d.pos.set([origin.x, origin.y, origin.z + 0.2], i * 3);
          d.vel.set([Math.cos(a) * speed, 0.8 + Math.random() * 1.4, Math.sin(a) * speed * 0.5], i * 3);
          let c;
          if (multi) {
            c = pick([...CONFETTI, tint.current]).clone();
          } else {
            c = tint.current.clone().lerp(WHITE, darkRef.current ? Math.random() * 0.6 : 0);
          }
          d.base.set([c.r, c.g, c.b], i * 3);
          d.life[i] = 1;
        }
      },
    };
  }, [api, d]);

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const l = d.life[i];
      if (l <= 0) {
        d.pos[i * 3 + 1] = -9999;
        d.col.fill(0, i * 3, i * 3 + 3);
        continue;
      }
      d.life[i] = l - dt * 0.9;
      d.vel[i * 3 + 1] -= dt * 1.6;
      for (let k = 0; k < 3; k++) {
        d.pos[i * 3 + k] += d.vel[i * 3 + k] * dt;
        const f = Math.max(l, 0) ** 2;
        const b = d.base[i * 3 + k];
        // dark: fade to black (additive). light: fade to white (normal blend)
        d.col[i * 3 + k] = darkRef.current ? b * f : 1 - (1 - b) * f;
      }
    }
    const g = points.current.geometry;
    g.attributes.position.needsUpdate = true;
    g.attributes.color.needsUpdate = true;
  });

  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[d.pos, 3]} />
        <bufferAttribute attach="attributes-color" args={[d.col, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.17}
        map={tex}
        vertexColors
        transparent
        depthWrite={false}
        blending={dark ? THREE.AdditiveBlending : THREE.NormalBlending}
        sizeAttenuation
      />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/*  Robot                                                              */
/* ------------------------------------------------------------------ */

function Robot({ pointer, sparkles, theme, say, onCycleTheme, running, dark }) {
  const root = useRef();
  const spinG = useRef();
  const head = useRef();
  const antenna = useRef();
  const leftArm = useRef();
  const rightArm = useRef();
  const mouth = useRef();
  const chest = useRef();
  const thruster = useRef();
  const shadow = useRef();
  const zzz = useRef([]);
  const eyes = useRef([null, null]); // each group: [ball, happyArc, halo]

  const latest = useRef({});
  latest.current = { say, onCycleTheme, theme };
  const runningRef = useRef(running);
  runningRef.current = running;

  const reduce = useMemo(
    () =>
      typeof window !== "undefined" &&
      !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
    []
  );

  /* --- shared materials (colour-animated every frame) --- */
  const accent = useMemo(() => new THREE.Color(theme.color), []);
  const targetColor = useRef(new THREE.Color(theme.color));
  useEffect(() => {
    targetColor.current.set(theme.color);
  }, [theme.color]);

  const glowTex = useMemo(() => makeGlowTexture(), []);
  const shadowTex = useMemo(() => makeGlowTexture(), []);
  const zTex = useMemo(() => makeLetterTexture("z"), []);

  const accentMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: accent.clone(),
        emissive: accent.clone(),
        emissiveIntensity: 0.5,
        roughness: 0.2,
        clearcoat: 1,
      }),
    [accent]
  );
  const eyeMat = useMemo(() => new THREE.MeshBasicMaterial({ toneMapped: false }), []);
  const haloMat = useMemo(
    () =>
      new THREE.SpriteMaterial({
        map: glowTex,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [glowTex]
  );
  const thrusterMat = useMemo(
    () =>
      new THREE.SpriteMaterial({
        map: glowTex,
        transparent: true,
        opacity: 0.6,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [glowTex]
  );
  const zzzMats = useMemo(
    () =>
      [0, 1, 2].map(
        () =>
          new THREE.SpriteMaterial({
            map: zTex,
            transparent: true,
            opacity: 0,
            depthWrite: false,
          })
      ),
    [zTex]
  );

  /* --- animation state --- */
  const s = useRef({
    mood: "idle",
    moodUntil: 0,
    sleeping: false,
    dizzy: 0,
    prevSpin: 0,
    nextBeat: 0,
    antDroop: 0,
    jumpY: 0,
    jumpV: 0,
    squash: 0,
    squashV: 0,
    flipT: -1,
    waveUntil: 0,
    spin: 0,
    spinV: 0,
    bodyYaw: 0,
    dragging: false,
    moved: 0,
    lastX: 0,
    lastMoveT: 0,
    downZone: "head",
    downPoint: new THREE.Vector3(),
    blinkAt: 2,
    blinkT: -1,
    lastTap: 0,
    hover: false,
    hoverT: 0,
    petted: false,
    chestPulse: 0,
    nudge: 0,
    wander: { x: 0, y: 0, until: 0 },
    lastAction: performance.now() / 1000,
    lastHint: 0,
    hx: 0,
    hy: 0,
    hz: 0,
  }).current;

  /* --- interactions --- */
  const burst = (point, n, multi) => sparkles.current?.burst(point, n, multi);

  const jump = (v = 4.2) => {
    s.jumpV = v;
    s.squashV = 2.2;
  };

  const tap = (zone, point) => {
    const now = performance.now() / 1000;
    const double = now - s.lastTap < 0.32;
    s.lastTap = now;
    s.lastAction = now;
    const { say, onCycleTheme } = latest.current;

    if (double && !reduce) {
      s.flipT = 0;
      jump(5);
      s.mood = "happy";
      s.moodUntil = now + 1.1;
      say("Wheee!");
      burst(point, 24);
      playSound("celebrate");
      return;
    }

    if (zone === "antenna") {
      s.nudge = 1;
      const name = onCycleTheme();
      say(`${name} mode on`);
      burst(point, 16);
      playSound("chime");
    } else if (zone === "body") {
      s.mood = "surprised";
      s.moodUntil = now + 0.9;
      s.chestPulse = 1;
      s.squash = -0.12;
      say(pick(LINES.body));
      burst(point, 8);
      playSound("boop");
    } else if (zone === "arm") {
      s.waveUntil = now + 1.6;
      say(pick(LINES.arm));
      burst(point, 10);
      playSound("tap");
    } else {
      s.mood = "happy";
      s.moodUntil = now + 1.6;
      jump();
      say(pick(LINES.head));
      burst(point, 14);
      playSound("hi");
    }
  };

  useEffect(() => {
    const onMove = (e) => {
      if (!s.dragging) return;
      const t = performance.now() / 1000;
      const dx = e.clientX - s.lastX;
      s.lastX = e.clientX;
      const dtm = Math.max(t - s.lastMoveT, 0.008);
      s.lastMoveT = t;
      s.moved += Math.abs(dx);
      s.spin += dx * 0.012;
      s.spinV = THREE.MathUtils.clamp(lerp(s.spinV, (dx * 0.012) / dtm, 0.4), -25, 25);
    };
    const onUp = () => {
      if (!s.dragging) return;
      s.dragging = false;
      document.body.style.cursor = s.hover ? "grab" : "";
      if (s.moved < 6) tap(s.downZone, s.downPoint);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    const greet = setTimeout(() => {
      if (!runningRef.current || greeted) return;
      greeted = true;
      s.waveUntil = performance.now() / 1000 + 2;
      latest.current.say(greeting(), 3800);
      playSound("hi");
    }, 700);

    // cues from the rest of the site (see mascotCue.js)
    const onCue = (e) => {
      if (!runningRef.current) return;
      const detail = e.detail || {};
      const type = detail.type;
      const n = performance.now() / 1000;

      // an explicit sound on any cue wins over the default for that cue
      let sound = detail.sound;

      if (type === "sound") {
        playSound(sound);
        return;
      } else if (type === "wave") {
        s.lastAction = n;
        s.waveUntil = n + 2;
        sound = sound || "hi";
      } else if (type === "happy") {
        s.lastAction = n;
        s.mood = "happy";
        s.moodUntil = n + 1.6;
        jump();
        burst(new THREE.Vector3(0, 0.9, 0.6), 16);
        sound = sound || "hi";
      } else if (type === "surprised") {
        s.lastAction = n;
        s.mood = "surprised";
        s.moodUntil = n + 1.2;
        s.chestPulse = 1;
        s.squash = -0.1;
        sound = sound || "boop";
      } else if (type === "celebrate") {
        s.lastAction = n;
        s.mood = "celebrate";
        s.moodUntil = n + 2.6;
        s.nextBeat = 0;
        sound = sound || "celebrate";
      } else if (type === "mood") {
        const m = detail.mood;
        if (m === "sleepy") {
          // fall asleep right away; any movement wakes it again
          s.lastAction = n - 41;
          pointer.current.last = n - 41;
          return;
        }
        s.lastAction = n;
        s.mood = m;
        s.moodUntil = detail.ms ? n + detail.ms / 1000 : STICKY_MOODS.has(m) ? Infinity : n + 1.6;
        if (m === "surprised") {
          s.chestPulse = 1;
          s.squash = -0.1;
        } else if (m === "happy") {
          jump();
        }
        sound = sound || MOOD_SOUND[m];
      } else if (type === "mood-clear") {
        s.moodUntil = 0;
      }

      if (sound) playSound(sound);
    };
    window.addEventListener("mascot:cue", onCue);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("mascot:cue", onCue);
      clearTimeout(greet);
      document.body.style.cursor = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (running) s.lastAction = performance.now() / 1000;
  }, [running, s]);

  // additive glow works on dark backgrounds; light mode needs normal blending
  useEffect(() => {
    const mode = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
    thrusterMat.blending = mode;
    shadow.current.material.blending = mode;
    zzzMats.forEach((m) => m.color.set(dark ? "#ffffff" : "#0c183c"));
  }, [dark, thrusterMat, zzzMats]);

  /* --- frame loop --- */
  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const t = state.clock.elapsedTime;
    const now = performance.now() / 1000;
    const p = pointer.current;

    // theme colour
    accent.lerp(targetColor.current, 1 - Math.exp(-6 * dt));
    accentMat.color.copy(accent);
    accentMat.emissive.copy(accent);
    eyeMat.color.copy(accent).lerp(WHITE, 0.55);
    haloMat.color.copy(accent);
    thrusterMat.color.copy(accent);

    // falls asleep after ~40s without any pointer movement or interaction
    const idle = Math.min(now - s.lastAction, now - p.last);
    const wantsSleep = idle > 40 && !s.dragging && now >= s.moodUntil;
    if (wantsSleep !== s.sleeping) {
      if (!wantsSleep) {
        s.mood = "surprised";
        s.moodUntil = now + 0.8;
        s.chestPulse = 1;
        s.squash = -0.08;
        latest.current.say(pick(LINES.wake), 2200);
        playSound("wake");
      }
      s.sleeping = wantsSleep;
    }

    // petting: hover on the mascot for a while without clicking or dragging
    if (s.hover && !s.dragging) {
      s.hoverT += dt;
      if (s.hoverT > PET_AFTER && !s.petted) {
        s.petted = true;
        s.lastAction = now;
        s.mood = "happy";
        s.moodUntil = now + 1.4;
        s.chestPulse = 0.6;
        latest.current.say(pick(LINES.pet), 2400);
        burst(new THREE.Vector3(0, 0.9, 0.6), 8);
        playSound("pet");
      }
    } else {
      s.hoverT = 0;
      s.petted = false;
    }

    // dizzy meter: how fast the body has been spinning
    const omega = Math.abs(s.spin - s.prevSpin) / Math.max(dt, 0.001);
    s.prevSpin = s.spin;
    s.dizzy = omega > 9 ? s.dizzy + dt : Math.max(0, s.dizzy - dt * 0.8);
    if (s.dizzy > 1 && !(s.mood === "dizzy" && now < s.moodUntil)) {
      s.dizzy = 0;
      s.mood = "dizzy";
      s.moodUntil = now + 2.4;
      latest.current.say(pick(LINES.dizzy), 2400);
      playSound("dizzy");
    }

    // mood
    const mood = now < s.moodUntil ? s.mood : "idle";
    const celebrating = mood === "celebrate";
    const happy = mood === "happy" || celebrating;
    const surprised = mood === "surprised";
    const thinking = mood === "thinking";
    const sad = mood === "sad";
    const dizzy = mood === "dizzy";
    const asleep = s.sleeping && mood === "idle";
    const wob = reduce ? 0 : 1;

    // celebration: a hop and a confetti pop every beat
    if (celebrating && now > s.nextBeat) {
      s.nextBeat = now + 0.55;
      if (!reduce) jump(3.6);
      burst(
        new THREE.Vector3((Math.random() - 0.5) * 1.2, 0.6 + Math.random() * 0.8, 0.4),
        12,
        true
      );
    }

    // gaze (wanders when the pointer has been idle)
    let gx = p.x;
    let gy = p.y;
    if (now - p.last > 4 && !reduce) {
      if (now > s.wander.until) {
        s.wander.x = (Math.random() * 2 - 1) * 0.9;
        s.wander.y = (Math.random() * 2 - 1) * 0.5;
        s.wander.until = now + 1.4 + Math.random() * 2;
      }
      gx = s.wander.x;
      gy = s.wander.y;
    }
    if (thinking) {
      gx = -0.6;
      gy = 0.7;
    }
    if (asleep) {
      gx = 0;
      gy = -0.3;
    }

    // idle hint
    if (!asleep && now - s.lastAction > 16 && now - s.lastHint > 30) {
      s.lastHint = now;
      s.waveUntil = now + 1.6;
      latest.current.say(pick(LINES.hints));
      playSound("tap");
    }

    // jump physics
    if (s.jumpY > 0 || s.jumpV > 0) {
      s.jumpV -= 14 * dt;
      s.jumpY += s.jumpV * dt;
      if (s.jumpY <= 0) {
        if (s.jumpV < -2) s.squashV -= 3;
        s.jumpY = 0;
        s.jumpV = 0;
      }
    }

    // squash & stretch spring
    s.squashV += (-s.squash * 120 - s.squashV * 9) * dt;
    s.squash += s.squashV * dt;

    // root: float, jump, squash, flip, dizzy sway
    const floatY = reduce ? 0 : Math.sin(t * (asleep ? 0.7 : 1.4)) * (asleep ? 0.04 : 0.06);
    const height = floatY + s.jumpY;
    root.current.position.y = height;
    root.current.scale.set(1 - s.squash * 0.5, 1 + s.squash, 1 - s.squash * 0.5);
    root.current.rotation.z = damp(
      root.current.rotation.z,
      dizzy ? Math.sin(t * 7) * 0.1 * wob : 0,
      8,
      dt
    );
    if (s.flipT >= 0) {
      s.flipT += dt / 0.75;
      root.current.rotation.x = -easeInOut(Math.min(s.flipT, 1)) * TAU;
      if (s.flipT >= 1) {
        s.flipT = -1;
        root.current.rotation.x = 0;
      }
    }

    // drag-spin with spring back to front
    if (s.dragging) {
      s.spinV = damp(s.spinV, 0, 10, dt);
    } else {
      const target = Math.round(s.spin / TAU) * TAU;
      s.spinV += ((target - s.spin) * 60 - s.spinV * 7) * dt;
      s.spin += s.spinV * dt;
    }
    s.bodyYaw = damp(s.bodyYaw, gx * 0.18, 4, dt);
    spinG.current.rotation.y = s.spin + s.bodyYaw;

    // head
    s.hy = damp(s.hy, gx * 0.5, 8, dt);
    s.hx = damp(
      s.hx,
      -gy * 0.28 + (surprised ? -0.12 : 0) + (asleep ? 0.38 : 0) + (sad ? 0.28 : 0),
      8,
      dt
    );
    s.hz = damp(
      s.hz,
      (s.hover ? 0.08 : 0) -
        gx * 0.04 +
        (thinking ? 0.12 : 0) +
        (sad ? -0.07 : 0) +
        (dizzy ? Math.sin(t * 9) * 0.2 * wob : 0),
      6,
      dt
    );
    head.current.rotation.set(
      s.hx + (happy && !reduce ? Math.sin(t * 16) * 0.06 : 0),
      s.hy,
      s.hz + Math.sin(t * 0.9) * 0.012
    );

    // blink
    if (s.blinkT < 0 && t > s.blinkAt) s.blinkT = 0;
    let blink = 1;
    if (s.blinkT >= 0) {
      s.blinkT += dt / 0.17;
      blink = Math.max(0.08, 1 - Math.sin(Math.min(s.blinkT, 1) * Math.PI));
      if (s.blinkT >= 1) {
        s.blinkT = -1;
        s.blinkAt = t + (Math.random() < 0.2 ? 0.18 : 2 + Math.random() * 3.5);
      }
    }
    if (asleep) blink = 0.08;

    // eyes
    const open = surprised ? 1.28 : sad ? 0.85 : s.hover ? 1.08 : 1;
    eyes.current.forEach((g, i) => {
      if (!g) return;
      const [ball, arc, halo] = g.children;
      const side = i === 0 ? -1 : 1;
      g.position.x = damp(g.position.x, side * 0.27 + gx * 0.055, 14, dt);
      g.position.y = damp(
        g.position.y,
        0.08 + gy * 0.04 - (sad || asleep ? 0.03 : 0),
        14,
        dt
      );
      ball.visible = halo.visible = !(happy || dizzy);
      arc.visible = happy || dizzy;
      // dizzy: the arc spins, which reads as swirly eyes
      arc.rotation.z = dizzy && !reduce ? t * 14 * (i === 0 ? 1 : -1) : 0;
      ball.scale.set(0.085 * open, 0.12 * open * blink, 0.02);
      halo.scale.set(0.42 * open, 0.5 * open * blink, 1);
    });

    // mouth (flips into a frown when sad)
    let mx = 1;
    let my = 1;
    if (happy) {
      mx = 1.6;
      my = 1.7;
    } else if (surprised) {
      mx = 0.55;
      my = 2.1;
    } else if (dizzy) {
      mx = 1.3;
      my = 0.7;
    } else if (thinking || asleep) {
      mx = 0.6;
      my = 0.6;
    } else if (sad) {
      mx = 1.1;
      my = 1.2;
    }
    // talking: the mouth flaps while a chat reply is streaming
    if (typeof window !== "undefined" && window.__mascotTalking && !reduce) {
      mx = 1.25;
      my = 0.5 + Math.abs(Math.sin(t * 13)) * 1.5;
    }
    mouth.current.scale.x = damp(mouth.current.scale.x, mx, 12, dt);
    mouth.current.scale.y = damp(mouth.current.scale.y, my, 12, dt);
    mouth.current.rotation.z = damp(mouth.current.rotation.z, sad ? 0 : Math.PI, 10, dt);

    // arms
    const waving = now < s.waveUntil;
    let rT = 0.1 + Math.sin(t * 1.2) * 0.02;
    let lT = -rT;
    if (happy) {
      rT = 1.5 + Math.sin(t * 16) * 0.3 * wob;
      lT = -rT;
    } else if (surprised) {
      rT = 0.75;
      lT = -0.75;
    } else if (dizzy) {
      rT = 0.9 + Math.sin(t * 8) * 0.4 * wob;
      lT = -(0.9 + Math.sin(t * 8 + 1) * 0.4 * wob);
    } else if (thinking) {
      rT = 2.0;
      lT = -0.1;
    } else if (sad || asleep) {
      rT = 0;
      lT = 0;
    } else if (waving) {
      rT = 2.55 + Math.sin(t * 13) * 0.28;
    } else if (s.hover) {
      rT = 2.2 + Math.sin(t * 9) * 0.16;
    }
    rightArm.current.rotation.z = damp(rightArm.current.rotation.z, rT, 9, dt);
    leftArm.current.rotation.z = damp(leftArm.current.rotation.z, lT, 9, dt);

    // antenna (droops when sad or asleep, blinks faster while thinking)
    s.nudge = damp(s.nudge, 0, 2.5, dt);
    s.antDroop = damp(s.antDroop, asleep || sad ? 0.45 : 0, 4, dt);
    antenna.current.rotation.z =
      Math.sin(t * 2) * 0.05 + Math.sin(t * 22) * 0.25 * s.nudge + s.antDroop;
    antenna.current.children[1].scale.setScalar(
      1 + Math.sin(t * (thinking ? 9 : 3)) * 0.08 + s.nudge * 0.5
    );

    // chest light + global glow
    s.chestPulse = damp(s.chestPulse, 0, 3, dt);
    chest.current.scale.setScalar(
      1 + Math.sin(t * (thinking ? 7 : asleep ? 1 : 2.4)) * 0.12 + s.chestPulse * 0.6
    );
    accentMat.emissiveIntensity = 0.5 + s.chestPulse * 0.8 + Math.sin(t * 2.4) * 0.05;

    // sleepy "z"s drift up from the head
    zzz.current.forEach((sp, i) => {
      if (!sp) return;
      const m = zzzMats[i];
      if (!asleep) {
        m.opacity = damp(m.opacity, 0, 8, dt);
        return;
      }
      const k = (t * 0.45 + i / 3) % 1;
      sp.position.set(0.85 + k * 0.4, 1.2 + k * 0.85, 0.3);
      const sc = 0.16 + k * 0.14;
      sp.scale.set(sc, sc, 1);
      m.opacity = Math.sin(k * Math.PI) * 0.85;
    });

    // thruster + shadow
    thrusterMat.opacity =
      (0.5 + Math.sin(t * 5) * 0.08 + Math.max(s.jumpY, 0) * 0.3) * (dark ? 1.25 : 0.7);
    thruster.current.scale.set(1.1, 0.5 + Math.max(s.jumpY, 0) * 0.4, 1);
    shadow.current.scale.setScalar(Math.max(1.55 - height * 0.35, 0.5));
    // dark mode: the "shadow" becomes a soft accent glow on the floor
    const sm = shadow.current.material;
    sm.color.copy(dark ? accent : SHADOW_INK);
    sm.opacity = Math.max(0, (dark ? 0.4 : 0.55) - height * 0.35);
  });

  /* --- pointer events on the whole robot --- */
  const onPointerDown = (e) => {
    e.stopPropagation();
    s.dragging = true;
    s.moved = 0;
    s.lastX = e.clientX;
    s.lastMoveT = performance.now() / 1000;
    s.downZone = zoneOf(e.object);
    s.downPoint.copy(e.point);
    s.squash = -0.06;
    document.body.style.cursor = "grabbing";
  };
  const onPointerOver = (e) => {
    e.stopPropagation();
    s.hover = true;
    if (!s.dragging) document.body.style.cursor = "grab";
  };
  const onPointerOut = () => {
    s.hover = false;
    if (!s.dragging) document.body.style.cursor = "";
  };

  const white = {
    color: "#f4f7ff",
    roughness: 0.22,
    metalness: 0.04,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
  };
  const visor = {
    color: "#0a1224",
    roughness: 0.08,
    metalness: 0.25,
    clearcoat: 1,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.6,
  };
  const joint = { color: "#c7d4ea", roughness: 0.3, metalness: 0.15 };

  return (
    <>
      <group
        ref={root}
        onPointerDown={onPointerDown}
        onPointerOver={onPointerOver}
        onPointerOut={onPointerOut}
      >
        <group ref={spinG}>
          {/* BODY */}
          <group position={[0, -0.95, 0]} userData={{ zone: "body" }}>
            <mesh scale={[0.52, 0.62, 0.4]}>
              <sphereGeometry args={[1, 64, 64]} />
              <meshPhysicalMaterial {...white} />
            </mesh>

            {/* chest panel + light */}
            <mesh position={[0, 0.05, 0.34]} scale={[0.26, 0.22, 0.08]}>
              <sphereGeometry args={[1, 48, 48]} />
              <meshPhysicalMaterial {...visor} />
            </mesh>
            <mesh ref={chest} position={[0, 0.05, 0.415]}>
              <sphereGeometry args={[0.055, 32, 32]} />
              <primitive object={eyeMat} attach="material" />
            </mesh>

            {/* collar ring + neck */}
            <mesh position={[0, 0.52, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.2, 0.028, 16, 48]} />
              <primitive object={accentMat} attach="material" />
            </mesh>
            <mesh position={[0, 0.55, 0]}>
              <cylinderGeometry args={[0.15, 0.19, 0.2, 32]} />
              <meshPhysicalMaterial {...joint} />
            </mesh>
          </group>

          {/* ARMS */}
          {[
            { ref: leftArm, x: -0.58, dir: -1 },
            { ref: rightArm, x: 0.58, dir: 1 },
          ].map(({ ref, x, dir }) => (
            <group key={dir} ref={ref} position={[x, -0.52, 0.34]} userData={{ zone: "arm" }}>
              <mesh scale={[1.12, 1.05, 1]}>
                <sphereGeometry args={[0.15, 40, 40]} />
                <meshPhysicalMaterial {...white} />
              </mesh>
              <mesh position={[dir * 0.025, -0.2, 0.02]} rotation={[0, 0, dir * 0.08]}>
                <capsuleGeometry args={[0.105, 0.25, 8, 32]} />
                <meshPhysicalMaterial {...white} />
              </mesh>
              <mesh position={[dir * 0.045, -0.375, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.1, 0.018, 12, 32]} />
                <primitive object={accentMat} attach="material" />
              </mesh>
              <mesh position={[dir * 0.045, -0.42, 0.04]} scale={[0.12, 0.14, 0.1]}>
                <sphereGeometry args={[1, 32, 32]} />
                <meshPhysicalMaterial {...white} />
              </mesh>
            </group>
          ))}

          {/* HEAD */}
          <group ref={head} position={[0, 0.48, 0]} userData={{ zone: "head" }}>
            <mesh scale={[1, 0.94, 0.82]}>
              <sphereGeometry args={[1, 96, 96]} />
              <meshPhysicalMaterial {...white} />
            </mesh>

            {/* visor */}
            <mesh position={[0, 0.05, 0.5]} scale={[0.74, 0.58, 0.4]}>
              <sphereGeometry args={[1, 64, 64]} />
              <meshPhysicalMaterial {...visor} />
            </mesh>

            {/* ear pods */}
            {[-1, 1].map((side) => (
              <group key={side}>
                <mesh position={[side * 0.93, -0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.22, 0.22, 0.16, 48]} />
                  <meshPhysicalMaterial {...white} />
                </mesh>
                <mesh position={[side * 1.015, -0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.14, 0.14, 0.03, 40]} />
                  <primitive object={accentMat} attach="material" />
                </mesh>
              </group>
            ))}

            {/* eyes: [ball, happy arc, halo] */}
            {[-1, 1].map((side, i) => (
              <group
                key={side}
                ref={(el) => (eyes.current[i] = el)}
                position={[side * 0.27, 0.08, 0.88]}
              >
                <mesh scale={[0.085, 0.12, 0.02]}>
                  <sphereGeometry args={[1, 32, 32]} />
                  <primitive object={eyeMat} attach="material" />
                </mesh>
                <mesh visible={false}>
                  <torusGeometry args={[0.075, 0.02, 12, 32, Math.PI]} />
                  <primitive object={eyeMat} attach="material" />
                </mesh>
                <sprite position={[0, 0, 0.03]} scale={[0.42, 0.5, 1]}>
                  <primitive object={haloMat} attach="material" />
                </sprite>
              </group>
            ))}

            {/* mouth: arc is rotated so it curves into a smile (flips to a frown when sad) */}
            <mesh ref={mouth} position={[0, -0.2, 0.875]} rotation={[0, 0, Math.PI]}>
              <torusGeometry args={[0.07, 0.016, 12, 32, Math.PI]} />
              <primitive object={eyeMat} attach="material" />
            </mesh>

            {/* antenna */}
            <group ref={antenna} position={[0, 0.9, 0]} userData={{ zone: "antenna" }}>
              <mesh position={[0, 0.07, 0]}>
                <cylinderGeometry args={[0.03, 0.05, 0.16, 24]} />
                <meshPhysicalMaterial {...joint} />
              </mesh>
              <mesh position={[0, 0.19, 0]}>
                <sphereGeometry args={[0.085, 40, 40]} />
                <primitive object={accentMat} attach="material" />
              </mesh>
            </group>
          </group>
        </group>

        {/* sleepy "z"s */}
        {zzzMats.map((m, i) => (
          <sprite
            key={i}
            ref={(el) => (zzz.current[i] = el)}
            position={[0.85, 1.2, 0.3]}
            scale={[0.16, 0.16, 1]}
          >
            <primitive object={m} attach="material" />
          </sprite>
        ))}

        {/* hover glow under the body */}
        <sprite ref={thruster} position={[0, -1.68, 0]} scale={[1.1, 0.5, 1]}>
          <primitive object={thrusterMat} attach="material" />
        </sprite>
      </group>

      {/* ground shadow */}
      <mesh ref={shadow} position={[0, -1.95, 0.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.4, 1.4]} />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} />
      </mesh>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Scene                                                              */
/* ------------------------------------------------------------------ */

function Scene({ pointer, sparkles, theme, say, onCycleTheme, running, dark }) {
  const { gl, scene } = useThree();

  // soft studio reflections for the glossy look
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.9;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  useEffect(() => {
    scene.environmentIntensity = dark ? 0.6 : 0.9;
  }, [dark, scene]);

  // subtle camera parallax
  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const cam = state.camera;
    cam.position.x = damp(cam.position.x, pointer.current.x * 0.5, 3, dt);
    cam.position.y = damp(cam.position.y, 0.1 + pointer.current.y * 0.25, 3, dt);
    cam.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 5]} intensity={1.6} />
      <pointLight position={[-3, 2, 3]} intensity={dark ? 2 : 1.2} color={theme.color} />
      <pointLight position={[0, 3, -3]} intensity={1} color="#9cc8ff" />

      <Robot
        pointer={pointer}
        sparkles={sparkles}
        theme={theme}
        say={say}
        onCycleTheme={onCycleTheme}
        running={running}
        dark={dark}
      />
      <Sparkles api={sparkles} color={theme.color} dark={dark} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Public component                                                   */
/* ------------------------------------------------------------------ */

/** Follows the `dark` class on <html> (works with your custom ThemeProvider). */
function useIsDark() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const el = document.documentElement;
    const read = () => setDark(el.classList.contains("dark"));
    read();
    const mo = new MutationObserver(read);
    mo.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);
  return dark;
}

/** Tracks the sound on/off setting (starts false so server and client markup match). */
function useSoundOn() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const read = () => setOn(isSoundEnabled());
    read();
    window.addEventListener("mascot:sound", read);
    return () => window.removeEventListener("mascot:sound", read);
  }, []);
  return on;
}

export default function MouseTrackingMascot({
  active = true, // set false to pause (e.g. when hidden)
  focusable = true, // false while the mascot is visually hidden
  height = "550px",
  className = "w-full",
  bubble = "top", // "top" | "side"
}) {
  const { theme, cycleTheme } = useAccent();
  const dark = useIsDark();
  const soundOn = useSoundOn();
  const wrap = useRef(null);
  const pointer = useRef({ x: 0, y: 0, last: 0, lock: false });
  const sparkles = useRef(null);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);
  const timer = useRef();

  const running = active && inView && tabVisible;
  const runningRef = useRef(running);
  runningRef.current = running;

  // lighter rendering on touch devices
  const dpr = useMemo(
    () => [
      1,
      typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches ? 1.5 : 2,
    ],
    []
  );

  const say = useCallback((text, ms = 2600) => {
    // the chat panel owns the conversation while it is open
    if (typeof window !== "undefined" && window.__mascotChatOpen) return;
    setMessage(text);
    setVisible(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setVisible(false), ms);
  }, []);

  // CHAT: ask the chat panel to open (MascotChat listens for this event)
  const openChat = useCallback(() => {
    window.dispatchEvent(new CustomEvent("mascot:open-chat"));
  }, []);

  // pause rendering while off-screen
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  // pause rendering while the browser tab is hidden
  useEffect(() => {
    const read = () => setTabVisible(document.visibilityState === "visible");
    read();
    document.addEventListener("visibilitychange", read);
    return () => document.removeEventListener("visibilitychange", read);
  }, []);

  useEffect(() => {
    if (!running) {
      pointer.current.lock = false;
      setVisible(false);
    }
  }, [running]);

  useEffect(() => {
    pointer.current.last = performance.now() / 1000;
    const clamp = (v) => Math.max(-1, Math.min(1, v));

    // gaze is measured from the mascot itself, so a docked mascot looks correctly
    const toNorm = (cx, cy) => {
      const r = wrap.current?.getBoundingClientRect();
      const ox = r ? r.left + r.width / 2 : window.innerWidth / 2;
      const oy = r ? r.top + r.height / 2 : window.innerHeight / 2;
      return {
        x: clamp((cx - ox) / (window.innerWidth / 2)),
        y: clamp(-(cy - oy) / (window.innerHeight / 2)),
      };
    };

    const onMove = (e) => {
      pointer.current.last = performance.now() / 1000;
      if (pointer.current.lock) return;
      const n = toNorm(e.clientX, e.clientY);
      pointer.current.x = n.x;
      pointer.current.y = n.y;
    };
    const onLeave = () => {
      if (pointer.current.lock) return;
      pointer.current.x = 0;
      pointer.current.y = 0;
    };
    const onCue = (e) => {
      if (!runningRef.current) return;
      const d = e.detail || {};
      if (d.type === "look") {
        const n = toNorm(d.clientX, d.clientY);
        pointer.current.x = n.x;
        pointer.current.y = n.y;
        pointer.current.lock = true;
        pointer.current.last = performance.now() / 1000;
      } else if (d.type === "look-clear") {
        pointer.current.lock = false;
      }
      // any cue that carries text shows it in the speech bubble
      if (d.text) say(d.text, d.ms);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("mascot:cue", onCue);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mascot:cue", onCue);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      clearTimeout(timer.current);
    };
  }, [say]);

  // CHAT: react to the chat panel (thinking -> talking -> idle) and stay awake while chatting
  useEffect(() => {
    const awake = () => {
      pointer.current.last = performance.now() / 1000;
    };
    const onChatState = (e) => {
      awake();
      const state = e.detail;
      if (state === "thinking") {
        window.__mascotTalking = false;
        cue({ type: "mood", mood: "thinking" });
      } else if (state === "talking") {
        window.__mascotTalking = true;
        cue({ type: "mood-clear" });
      } else {
        window.__mascotTalking = false;
        cue({ type: "mood-clear" });
      }
    };
    window.addEventListener("mascot:chat-state", onChatState);
    window.addEventListener("mascot:open-chat", awake);
    return () => {
      window.removeEventListener("mascot:chat-state", onChatState);
      window.removeEventListener("mascot:open-chat", awake);
      window.__mascotTalking = false;
    };
  }, []);

  // keyboard: Enter or Space acts like a click on the head
  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      cue({ type: "happy", text: pick(LINES.head) });
    }
  };

  const bubbleClass =
    bubble === "side"
      ? `right-[88%] top-10 w-max max-w-[220px] ${
          visible ? "translate-x-0 opacity-100" : "translate-x-2 opacity-0"
        }`
      : `left-1/2 top-3 -translate-x-1/2 rounded-full ${
          visible ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
        }`;

  const roundBtn = `absolute bottom-1 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-slate-300/60 bg-white/80 text-slate-700 shadow backdrop-blur transition hover:scale-110 focus-visible:ring-2 focus-visible:ring-accent/60 dark:border-white/10 dark:bg-slate-800/80 dark:text-slate-100 ${
    running ? "opacity-100" : "pointer-events-none opacity-0"
  }`;

  return (
    <div
      ref={wrap}
      aria-hidden={focusable ? undefined : true}
      className={`relative rounded-3xl ${className}`}
      style={{ height }}
    >
      {/* the mascot itself is the keyboard target; the buttons sit beside it, not inside it */}
      <div
        role="button"
        tabIndex={focusable ? 0 : -1}
        aria-label="Friendly robot mascot that follows your cursor. Press Enter to say hi, or click, drag or double-click it."
        onKeyDown={onKeyDown}
        className="absolute inset-0 rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
        style={{ touchAction: "pan-y" }}
      >
        <Canvas
          aria-hidden
          frameloop={running ? "always" : "never"}
          camera={{ position: [0, 0.1, 6.8], fov: 38 }}
          dpr={dpr}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        >
          <Scene
            pointer={pointer}
            sparkles={sparkles}
            theme={theme}
            say={say}
            onCycleTheme={cycleTheme}
            running={running}
            dark={dark}
          />
        </Canvas>
      </div>

      {/* sound toggle: off by default, remembered between visits */}
      <button
        type="button"
        onClick={toggleSound}
        tabIndex={focusable ? 0 : -1}
        aria-pressed={soundOn}
        aria-label={soundOn ? "Turn mascot sounds off" : "Turn mascot sounds on"}
        title={soundOn ? "Sound on" : "Sound off"}
        className={`${roundBtn} left-1`}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M11 5 6 9H2v6h4l5 4V5z" />
          {soundOn ? (
            <>
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M19 5a10 10 0 0 1 0 14" />
            </>
          ) : (
            <>
              <line x1="22" y1="9" x2="16" y2="15" />
              <line x1="16" y1="9" x2="22" y2="15" />
            </>
          )}
        </svg>
      </button>

      {/* CHAT: opens the chat panel */}
      <button
        type="button"
        onClick={openChat}
        tabIndex={focusable ? 0 : -1}
        aria-label="Chat with the robot"
        title="Ask the robot"
        className={`${roundBtn} left-10`}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </button>

      <div
        aria-live="polite"
        className={`pointer-events-none absolute rounded-2xl bg-white/90 px-4 py-2 text-sm font-medium text-slate-800 shadow-lg backdrop-blur dark:border dark:border-white/10 dark:bg-slate-800/90 dark:text-slate-100 transition-all duration-300 ${bubbleClass}`}
      >
        {message}
      </div>
    </div>
  );
}