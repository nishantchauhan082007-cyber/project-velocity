"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

export default function Cursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      {/* Outer Glow */}
      <motion.div
        animate={{
          x: position.x - 18,
          y: position.y - 18,
        }}
        transition={{
          type: "spring",
          stiffness: 350,
          damping: 25,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-9 w-9 rounded-full border border-cyan-400/60 bg-cyan-400/10 backdrop-blur-md"
      />

      {/* Center Dot */}
      <motion.div
        animate={{
          x: position.x - 3,
          y: position.y - 3,
        }}
        transition={{
          type: "spring",
          stiffness: 800,
          damping: 35,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-cyan-400"
      />
    </>
  );
}