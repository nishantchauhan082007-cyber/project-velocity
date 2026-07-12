"use client";

import { motion } from "motion/react";
import Counter from "../Counter";

const stats = [
  {
    value: <Counter end={1001} />,
    label: "Horsepower",
  },
  {
    value: <Counter end={350} suffix=" km/h" />,
    label: "Top Speed",
  },
  {
    value: "2.5 s",
    label: "0–100 km/h",
  },
  {
    value: <Counter end={4} />,
    label: "Legendary Hypercars",
  },
];

export default function HeroStats() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 60,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: 1,
        duration: 1,
      }}
      className="mt-20 grid w-full max-w-5xl grid-cols-2 gap-6 md:grid-cols-4"
    >
      {stats.map((item) => (
        <motion.div
          key={item.label}
          whileHover={{
            scale: 1.06,
            y: -8,
          }}
          transition={{
            duration: 0.25,
          }}
          className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md"
        >
          <h3 className="text-4xl font-black text-cyan-400">
            {item.value}
          </h3>

          <p className="mt-2 text-sm text-gray-400">
            {item.label}
          </p>
        </motion.div>
      ))}
    </motion.div>
  );
}
