"use client";

import { motion, useScroll, useSpring } from "motion/react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 top-0 z-[9999] h-1 w-full origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_20px_rgba(34,211,238,0.8)]"
      />

      {/* Glow */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 top-0 z-[9998] h-2 w-full origin-left bg-cyan-400/30 blur-md"
      />
    </>
  );
}