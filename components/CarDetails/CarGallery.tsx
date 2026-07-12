"use client";

import Image from "next/image";
import { motion } from "motion/react";

import type { Car } from "@/components/FeaturedCars/cars";

interface Props {
  car: Car;
}

export default function CarGallery({ car }: Props) {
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
          Car{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            Gallery
          </span>
        </motion.h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {car.gallery.map((image, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.15,
              }}
              whileHover={{
                scale: 1.05,
                y: -8,
              }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden">

                <Image
                  src={image}
                  alt={`${car.name} ${index + 1}`}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

              </div>
            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}