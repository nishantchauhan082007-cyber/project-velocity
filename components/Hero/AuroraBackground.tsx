"use client";

import { motion } from "motion/react";

export default function AuroraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

      {/* Cyan Aurora */}
      <motion.div
        animate={{
          x: [-150, 150, -150],
          y: [-80, 60, -80],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-1/4 top-1/4 h-[550px] w-[550px] rounded-full bg-cyan-500/15 blur-[180px]"
      />

      {/* Blue Aurora */}
      <motion.div
        animate={{
          x: [120, -120, 120],
          y: [80, -80, 80],
          scale: [1.1, 1, 1.1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-1/4 top-1/3 h-[500px] w-[500px] rounded-full bg-blue-500/15 blur-[180px]"
      />

      {/* Purple Aurora */}
      <motion.div
        animate={{
          x: [-100, 100, -100],
          y: [100, -100, 100],
          scale: [1, 1.25, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-0 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-purple-500/15 blur-[220px]"
      />

    </div>
  );
}