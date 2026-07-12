"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

import { cars, type Car } from "@/components/FeaturedCars/cars";

interface Props {
  currentCar: Car;
}

export default function SimilarCars({ currentCar }: Props) {
  const similarCars = cars.filter(
    (car) => car.id !== currentCar.id
  );

  return (
    <section className="relative bg-gradient-to-b from-black via-slate-950 to-black py-28">

      <div className="mx-auto max-w-7xl px-6">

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
          className="mb-16 text-center text-5xl font-black"
        >
          Similar{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            Hypercars
          </span>
        </motion.h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {similarCars.map((car, index) => (
            <motion.div
              key={car.id}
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
                delay: index * 0.1,
              }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
            >
              <div className="relative aspect-[16/10]">

                <Image
                  src={car.image}
                  alt={car.name}
                  fill
                  className="object-cover transition duration-500 hover:scale-110"
                />

              </div>

              <div className="p-6">

                <p className="uppercase tracking-[0.25em] text-sm text-cyan-300">
                  {car.brand}
                </p>

                <h3 className="mt-2 text-2xl font-black text-white">
                  {car.name}
                </h3>

                <div className="mt-6 flex justify-between text-sm text-gray-400">
                  <span>{car.horsepower} HP</span>
                  <span>{car.speed} km/h</span>
                </div>

                <Link
                  href={`/cars/${car.slug}`}
                  className="mt-8 inline-flex rounded-full bg-cyan-500 px-6 py-3 font-bold text-black transition hover:scale-105 hover:bg-cyan-400"
                >
                  Explore →
                </Link>

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}