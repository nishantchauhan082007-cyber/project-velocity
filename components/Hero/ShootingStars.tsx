"use client";

import { motion } from "motion/react";

const stars = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  delay: i * 2.5,
  top: `${Math.random() * 70}%`,
  left: `${Math.random() * 100}%`,
}));

export default function ShootingStars() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

      {stars.map((star) => (
        <motion.div
          key={star.id}
          initial={{
            x: -300,
            y: -100,
            opacity: 0,
          }}
          animate={{
            x: 1600,
            y: 500,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 2,
            delay: star.delay,
            repeat: Infinity,
            repeatDelay: 8,
            ease: "linear",
          }}
          className="absolute"
          style={{
            top: star.top,
            left: star.left,
          }}
        >
          <div className="h-[2px] w-32 bg-gradient-to-r from-white via-cyan-300 to-transparent rotate-[25deg] shadow-[0_0_20px_#67e8f9]" />
        </motion.div>
      ))}

    </div>
  );
}