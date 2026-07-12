"use client";

import { motion } from "motion/react";

import StarsBackground from "./StarsBackground";
import ShootingStars from "./ShootingStars";
import AuroraBackground from "./AuroraBackground";

import HeroImage from "./HeroImage";
import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-black via-slate-950 to-cyan-950">

      {/* Background */}
      <StarsBackground />
      <ShootingStars />
      <AuroraBackground />

      {/* Animated Main Glow */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[750px] w-[750px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/15 blur-[180px]"
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.25, 0.45, 0.25],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating Side Glows */}
      <motion.div
        animate={{
          y: [-30, 30, -30],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-0 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[140px]"
      />

      <motion.div
        animate={{
          y: [30, -30, 30],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-purple-500/10 blur-[160px]"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-6 py-20 text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          className="mb-6 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-6 py-2 text-sm uppercase tracking-[0.35em] text-cyan-300 backdrop-blur-md"
        >
          Future • Speed • Luxury
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{
            opacity: 0,
            y: -60,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          className="text-5xl font-black leading-tight md:text-7xl lg:text-8xl"
        >
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
            PROJECT
          </span>

          <br />

          <span className="text-white">
            VELOCITY
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: .3,
            duration: 1,
          }}
          className="mt-8 max-w-3xl text-lg leading-8 text-gray-300 md:text-xl"
        >
          Experience the world's most extraordinary hypercars.
          Explore breathtaking performance,
          futuristic engineering,
          and iconic automotive design.
        </motion.p>

        {/* Hero Image */}
        <HeroImage />

        {/* Hero Buttons */}
        <HeroButtons />

        {/* Hero Stats */}
        <HeroStats />

      </div>
    </section>
  );
}