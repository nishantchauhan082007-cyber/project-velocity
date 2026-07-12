"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, Play } from "lucide-react";

import MagneticButton from "@/components/Magnetic/MagneticButton";
import type { Car } from "@/components/FeaturedCars/cars";

interface Props {
  car: Car;
}

export default function CarHero({ car }: Props) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-black via-slate-950 to-cyan-950">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24">

        {/* Back Button */}
        <Link
          href="/"
          className="mb-12 inline-flex items-center gap-2 text-cyan-300 transition hover:text-white"
        >
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left Content */}
          <div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="uppercase tracking-[0.35em] text-cyan-300"
            >
              {car.brand}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-4 text-5xl font-black md:text-7xl"
            >
              {car.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-8 text-lg leading-8 text-gray-300"
            >
              {car.description}
            </motion.p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-5">

              <MagneticButton
                className="rounded-full bg-cyan-500 px-8 py-4 font-bold text-black hover:bg-cyan-400"
              >
                View Specifications
              </MagneticButton>

              <MagneticButton
                className="flex items-center gap-2 rounded-full border border-cyan-400 px-8 py-4 font-semibold text-white hover:bg-cyan-500/20"
              >
                <Play size={18} />
                Watch Trailer
              </MagneticButton>

            </div>

            {/* Quick Stats */}
            <div className="mt-16 grid grid-cols-3 gap-5">

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-xl">
                <h2 className="text-3xl font-black text-cyan-400">
                  {car.horsepower}
                </h2>
                <p className="mt-2 text-gray-400">
                  HP
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-xl">
                <h2 className="text-3xl font-black text-cyan-400">
                  {car.speed}
                </h2>
                <p className="mt-2 text-gray-400">
                  km/h
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-xl">
                <h2 className="text-3xl font-black text-cyan-400">
                  {car.acceleration}
                </h2>
                <p className="mt-2 text-gray-400">
                  0–100 km/h
                </p>
              </div>

            </div>

          </div>

          {/* Right Image */}
          <motion.div
            initial={{
              opacity: 0,
              x: 80,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            className="relative"
          >

            <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-[120px]" />

            <Image
              src={car.image}
              alt={car.name}
              width={900}
              height={600}
              priority
              className="relative z-10 w-full object-contain drop-shadow-[0_0_70px_rgba(34,211,238,.5)]"
            />

          </motion.div>

        </div>

      </div>

    </section>
  );
}