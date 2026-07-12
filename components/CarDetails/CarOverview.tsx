"use client";

import { motion } from "motion/react";
import type { Car } from "@/components/FeaturedCars/cars";

interface Props {
  car: Car;
}

export default function CarOverview({ car }: Props) {
  return (
    <section className="relative bg-black py-28 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6">

        <motion.h2
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          className="text-center text-5xl font-black"
        >
          About{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            {car.name}
          </span>
        </motion.h2>

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            delay: 0.2,
          }}
          className="mt-14 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
        >

          <p className="text-lg leading-9 text-gray-300">
            {car.description}
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-3">

            <div className="rounded-2xl bg-black/30 p-6 text-center">

              <h3 className="text-4xl font-black text-cyan-400">
                {car.horsepower}
              </h3>

              <p className="mt-2 text-gray-400">
                Horsepower
              </p>

            </div>

            <div className="rounded-2xl bg-black/30 p-6 text-center">

              <h3 className="text-4xl font-black text-cyan-400">
                {car.speed}
              </h3>

              <p className="mt-2 text-gray-400">
                km/h Top Speed
              </p>

            </div>

            <div className="rounded-2xl bg-black/30 p-6 text-center">

              <h3 className="text-4xl font-black text-cyan-400">
                {car.acceleration}
              </h3>

              <p className="mt-2 text-gray-400">
                0–100 km/h
              </p>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}