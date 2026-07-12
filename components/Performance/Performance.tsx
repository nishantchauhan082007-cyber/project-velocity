"use client";

import { motion } from "motion/react";
import PerformanceCard from "./PerformanceCard";

export default function Performance() {
  const stats = [
    {
      title: "Horsepower",
      value: "1001 HP",
      subtitle: "Naturally Aspirated V12 + Hybrid",
      color: "from-cyan-500 to-blue-500",
    },
    {
      title: "Top Speed",
      value: "350 km/h",
      subtitle: "Electronically Limited",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Acceleration",
      value: "2.5 s",
      subtitle: "0–100 km/h",
      color: "from-orange-500 to-red-500",
    },
    {
      title: "Powertrain",
      value: "Hybrid",
      subtitle: "Next Generation Performance",
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <section
      id="performance"
      className="relative overflow-hidden py-32"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-20 h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[200px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-6 w-fit rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm uppercase tracking-[0.3em] text-cyan-300"
        >
          Ultimate Performance
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center text-5xl font-black md:text-6xl"
        >
          Built For
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            {" "}
            Speed
          </span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mx-auto mt-6 max-w-3xl text-center text-lg leading-8 text-gray-400"
        >
          Every hypercar in Project Velocity is engineered to deliver
          breathtaking acceleration, unmatched handling, and world-class
          performance on road and track.
        </motion.p>

        {/* Cards */}
        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
            >
              <PerformanceCard
                title={stat.title}
                value={stat.value}
                subtitle={stat.subtitle}
                color={stat.color}
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}