"use client";

import { motion } from "motion/react";

import { cars } from "./cars";
import CarCard from "./CarCard";

export default function FeaturedCars() {
  return (
    <section
      id="featured"
      className="relative overflow-hidden bg-black py-32"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Badge */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          className="mx-auto mb-6 w-fit rounded-full border border-cyan-400/30 bg-cyan-500/10 px-6 py-2 text-sm uppercase tracking-[0.35em] text-cyan-300 backdrop-blur-xl"
        >
          Featured Collection
        </motion.div>

        {/* Heading */}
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
          transition={{
            duration: 0.7,
          }}
          className="text-center text-5xl font-black md:text-6xl"
        >
          Legendary{" "}

          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            Hypercars
          </span>

        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{ once: true }}
          transition={{
            delay: 0.2,
          }}
          className="mx-auto mt-8 max-w-3xl text-center text-lg leading-8 text-gray-400"
        >
          Explore a carefully selected collection of the world's
          most powerful and technologically advanced hypercars,
          engineered for ultimate performance and luxury.
        </motion.p>

        {/* Cards */}
        <div className="mt-20 grid gap-10 md:grid-cols-2 xl:grid-cols-4">

          {cars.map((car, index) => (
            <motion.div
              key={car.id}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
            >
              <CarCard car={car} />
            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}