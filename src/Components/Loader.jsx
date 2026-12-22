"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const FLY = 2.2; // seconds the mascot takes to arrive
const TOTAL = 4; // seconds before the loader fades out

function Mascot({ flying, still }) {
  return (
    <motion.svg
      viewBox="0 0 100 120"
      className="w-20 md:w-32 shrink-0 overflow-visible"
      animate={{ y: still ? 0 : [0, -10, 0], rotate: flying ? 12 : 0 }}
      transition={{ y: { repeat: Infinity, duration: 1.2, ease: "easeInOut" }, rotate: { duration: 0.4 } }}
      aria-hidden="true"
    >
      {/* jet flames */}
      {[38, 62].map((x) => (
        <motion.ellipse
          key={x} cx={x} cy="104" rx="6" ry="11" fill="#22d3ee"
          style={{ originX: 0.5, originY: 0 }}
          animate={{ scaleY: still ? 1 : flying ? [1.4, 2, 1.4] : [0.8, 1.1, 0.8], opacity: 0.8 }}
          transition={{ repeat: still ? 0 : Infinity, duration: 0.25 }}
        />
      ))}

      {/* other arm */}
      <rect x="4" y="70" width="24" height="10" rx="5" fill="#6366f1" />

      {/* waving arm */}
      <motion.rect
        x="74" y="66" width="24" height="10" rx="5" fill="#6366f1"
        style={{ originX: 0, originY: 0.5 }}
        animate={{ rotate: flying || still ? 20 : [20, -60, -20, -60, -20, -50] }}
        transition={{ duration: 1.2 }}
      />

      {/* body */}
      <rect x="24" y="60" width="52" height="36" rx="16" fill="#6366f1" />
      <circle cx="50" cy="78" r="6" fill="#a5f3fc" />

      {/* antenna and head */}
      <line x1="50" y1="14" x2="50" y2="4" stroke="#6366f1" strokeWidth="4" />
      <circle cx="50" cy="4" r="5" fill="#a855f7" />
      <rect x="14" y="12" width="72" height="50" rx="22" fill="#3b82f6" />
      <rect x="23" y="22" width="54" height="30" rx="14" fill="#0b1026" />

      {/* eyes: blink, then smile on arrival */}
      {flying ? (
        <g fill="#a5f3fc">
          <circle cx="39" cy="37" r="5" />
          <circle cx="61" cy="37" r="5" />
        </g>
      ) : (
        <g fill="none" stroke="#a5f3fc" strokeWidth="4" strokeLinecap="round">
          <path d="M33 40 q6 -9 12 0" />
          <path d="M55 40 q6 -9 12 0" />
        </g>
      )}
    </motion.svg>
  );
}

export default function Loader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), TOTAL * 1000);
    return () => clearTimeout(timer);
  }, []);

  const flying = !arrived && !reduce;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#f5f7ff] dark:bg-[#05070d]"
        >
          {/* ambient glows */}
          <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-500/20 blur-[160px]" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-500/20 blur-[160px]" />

          {/* grid */}
          <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#3b82f622_1px,transparent_1px),linear-gradient(to_bottom,#3b82f622_1px,transparent_1px)] bg-[size:70px_70px]" />

          {/* floating dots (fixed positions avoid hydration errors) */}
          {[...Array(18)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -30, 0], opacity: [0.2, 0.7, 0.2] }}
              transition={{ repeat: Infinity, duration: 3 + i * 0.2, delay: i * 0.15 }}
              className="absolute w-2 h-2 rounded-full bg-blue-400/40"
              style={{ left: `${(i * 37 + 7) % 100}%`, top: `${(i * 53 + 11) % 100}%` }}
            />
          ))}

          {/* mascot flies in carrying the name and lines */}
          <motion.div
            initial={reduce ? false : { x: "-90vw", y: "-45vh", rotate: -8 }}
            animate={{ x: 0, y: 0, rotate: 0 }}
            transition={{ duration: reduce ? 0 : FLY, ease: [0.25, 0.8, 0.3, 1] }}
            onAnimationComplete={() => setArrived(true)}
            className="relative z-10 flex flex-col items-center"
          >
            <Mascot flying={flying} still={reduce} />

            <h1 className="mt-2 whitespace-nowrap text-4xl md:text-7xl font-black tracking-tight text-gray-900 dark:text-white">
              Abdullah Babar
            </h1>

            <div className="mt-6 h-[2px] w-[280px] rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 shadow-[0_0_30px_rgba(59,130,246,0.6)]" />

            <p className="mt-5 px-2 text-center text-sm md:text-base tracking-[0.3em] uppercase text-gray-500 dark:text-white/50">
              Full Stack • Next.js • Express.js
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}