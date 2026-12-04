"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/** Pink reading-progress strip pinned to the bottom edge of the sticky header. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const spring = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });
  return <motion.div aria-hidden="true" className="scroll-progress" style={{ scaleX: reduce ? scrollYProgress : spring }} />;
}
