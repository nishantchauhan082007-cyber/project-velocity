"use client";

import { motion } from "motion/react";

interface Props {
  title: string;
  value: string;
  subtitle: string;
  color: string;
}

export default function PerformanceCard({
  title,
  value,
  subtitle,
  color,
}: Props) {
  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.03,
      }}
      transition={{
        duration: 0.3,
      }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
    >
      {/* Glow */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${color} opacity-10 group-hover:opacity-20 transition`}
      />

      <div
        className={`absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r ${color} blur-[130px] opacity-20`}
      />

      <div className="relative z-10">

        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
          {title}
        </p>

        <h3 className="mt-6 text-5xl font-black text-white">
          {value}
        </h3>

        <p className="mt-3 text-gray-400">
          {subtitle}
        </p>

      </div>
    </motion.div>
  );
}