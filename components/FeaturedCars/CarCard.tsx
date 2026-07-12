"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue } from "motion/react";

import type { Car } from "./cars";

interface Props {
  car: Car;
}

export default function CarCard({ car }: Props) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  function handleMouseMove(
    e: React.MouseEvent<HTMLDivElement>
  ) {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    rotateY.set(((x / rect.width) - 0.5) * 18);
    rotateX.set(-((y / rect.height) - 0.5) * 18);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1200,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{
        scale: 1.03,
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
    >
      {/* Gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${car.color} opacity-10 transition duration-500 group-hover:opacity-20`}
      />

      {/* Glow */}
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/15 blur-[120px]" />

      <div className="relative z-10 flex h-full flex-col p-6">

        {/* Brand */}
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">
          {car.brand}
        </p>

        {/* Name */}
        <h2 className="mt-2 text-3xl font-black text-white">
          {car.name}
        </h2>

        {/* Image */}
        <motion.div
          whileHover={{
            scale: 1.06,
          }}
          className="my-8 flex justify-center"
        >
          <Image
            src={car.image}
            alt={car.name}
            width={700}
            height={420}
           className="h-[220px] w-full object-contain drop-shadow-[0_0_60px_rgba(34,211,238,.45)]"
          />
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">

          <div className="rounded-xl bg-black/30 p-3 text-center">
            <h3 className="text-2xl font-black text-cyan-400">
              {car.horsepower}
            </h3>
            <p className="text-xs text-gray-400">
              HP
            </p>
          </div>

          <div className="rounded-xl bg-black/30 p-3 text-center">
            <h3 className="text-2xl font-black text-cyan-400">
              {car.speed}
            </h3>
            <p className="text-xs text-gray-400">
              km/h
            </p>
          </div>

          <div className="rounded-xl bg-black/30 p-3 text-center">
            <h3 className="text-2xl font-black text-cyan-400">
              {car.acceleration}
            </h3>
            <p className="text-xs text-gray-400">
              0–100
            </p>
          </div>

        </div>

        {/* Price */}
        <div className="mt-8">

          <p className="text-sm text-gray-400">
            Starting From
          </p>

          <h3 className="mt-1 text-2xl font-bold text-white">
            {car.price}
          </h3>

        </div>

        {/* Button */}
        <Link
          href={`/cars/${car.slug}`}
          className="mt-8 rounded-full bg-cyan-500 py-4 text-center font-bold text-black transition duration-300 hover:scale-105 hover:bg-cyan-400"
        >
          Explore →
        </Link>

      </div>

    </motion.div>
  );
}