"use client";

import { motion } from "motion/react";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-32"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[220px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6 inline-block rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm uppercase tracking-[0.3em] text-cyan-300">
            About Project Velocity
          </div>

          <h2 className="text-5xl font-black md:text-6xl">
            The Future of
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Automotive Excellence
            </span>
          </h2>

          <p className="mt-8 text-lg leading-8 text-gray-400">
            Project Velocity is a premium showcase of the world's most
            extraordinary hypercars. It celebrates speed, engineering,
            innovation, and the passion behind modern automotive design.
          </p>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            From Ferrari and McLaren to Bugatti and Koenigsegg, every machine
            represents the highest level of craftsmanship and performance.
          </p>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid gap-6"
        >
          {[
            {
              title: "Luxury",
              text: "Designed with elegance and attention to every detail.",
            },
            {
              title: "Performance",
              text: "Engineered for breathtaking speed and precision.",
            },
            {
              title: "Innovation",
              text: "Advanced hybrid systems and futuristic technologies.",
            },
            {
              title: "Passion",
              text: "Created for enthusiasts who admire automotive excellence.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:border-cyan-400/40"
            >
              <h3 className="text-2xl font-bold text-cyan-400">
                {item.title}
              </h3>

              <p className="mt-3 text-gray-400">
                {item.text}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}