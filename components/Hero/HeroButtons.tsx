"use client";

import Link from "next/link";
import { motion } from "motion/react";

import MagneticButton from "@/components/Magnetic/MagneticButton";

export default function HeroButtons() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: 0.7,
        duration: 1,
      }}
      className="mt-14 flex flex-wrap justify-center gap-6"
    >
      {/* Explore */}
      <MagneticButton
        className="group relative overflow-hidden rounded-full bg-cyan-500 px-8 py-4 font-bold text-black transition-all duration-300 hover:shadow-[0_0_40px_rgba(34,211,238,.6)]"
      >
        <span className="relative z-10">
          Explore Cars
        </span>

        <span className="absolute inset-0 -translate-x-full bg-white/30 transition duration-700 group-hover:translate-x-full" />
      </MagneticButton>

      {/* Trailer */}
      <Link href="/trailer">
        <MagneticButton
          className="group relative overflow-hidden rounded-full border border-cyan-400 px-8 py-4 font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-cyan-500/20 hover:shadow-[0_0_35px_rgba(34,211,238,.4)]"
        >
          <span className="relative z-10">
            ▶ Watch Trailer
          </span>

          <span className="absolute inset-0 -translate-x-full bg-cyan-500/20 transition duration-700 group-hover:translate-x-full" />
        </MagneticButton>
      </Link>

      {/* Learn More */}
      <Link href="/cars/revuelto">
        <MagneticButton
          className="group relative overflow-hidden rounded-full border border-purple-500 px-8 py-4 font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-purple-500/20 hover:shadow-[0_0_35px_rgba(168,85,247,.4)]"
        >
          <span className="relative z-10">
            Learn More
          </span>

          <span className="absolute inset-0 -translate-x-full bg-purple-500/20 transition duration-700 group-hover:translate-x-full" />
        </MagneticButton>
      </Link>
    </motion.div>
  );
}