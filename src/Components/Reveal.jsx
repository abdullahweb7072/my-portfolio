"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Fades and slides its children in when they scroll into view.
 *   <Reveal>...</Reveal>
 *   <Reveal delay={i * 0.08} as="li">...</Reveal>   // staggered lists
 * Use it below the fold, not on the hero (it would delay your first paint).
 */
export default function Reveal({ children, delay = 0, y = 24, as = "div", className, once = true }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}