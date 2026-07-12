"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function HeroImage() {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springX = useSpring(rotateX, {
    stiffness: 120,
    damping: 18,
  });

  const springY = useSpring(rotateY, {
    stiffness: 120,
    damping: 18,
  });

  function handleMouseMove(
    e: React.MouseEvent<HTMLDivElement>
  ) {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    rotateY.set(((x / rect.width) - 0.5) * 16);
    rotateX.set(-((y / rect.height) - 0.5) * 16);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: springX,
        rotateY: springY,
        transformPerspective: 1400,
      }}
      initial={{
        opacity: 0,
        scale: 0.85,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -15, 0],
      }}
      transition={{
        opacity: { duration: 1 },
        scale: { duration: 1 },
        y: {
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      className="relative mt-16 flex justify-center"
    >
      {/* Main Cyan Glow */}
      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="absolute inset-0 rounded-full bg-cyan-500/20 blur-[140px]"
      />

      {/* Purple Glow */}
      <div className="absolute -right-16 top-12 h-56 w-56 rounded-full bg-purple-500/15 blur-[120px]" />

      {/* Blue Glow */}
      <div className="absolute -left-16 bottom-8 h-56 w-56 rounded-full bg-blue-500/15 blur-[120px]" />

      {/* Glass Reflection */}
      <div className="absolute left-1/2 top-10 h-56 w-28 -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />

      {/* Hero Car */}
      <motion.div
        whileHover={{
          scale: 1.05,
        }}
        transition={{
          duration: 0.3,
        }}
        className="relative z-10"
      >
        <Image
          src="/images/hero.jpg"
          alt="Hero Hypercar"
          width={1500}
          height={850}
          priority
          className="w-full max-w-6xl object-contain drop-shadow-[0_0_80px_rgba(34,211,238,.55)] select-none"
          draggable={false}
        />
      </motion.div>
    </motion.div>
  );
}