"use client";

import { motion } from "motion/react";
import {
  Gauge,
  Cpu,
  Cog,
  CarFront,
  Weight,
  DollarSign,
} from "lucide-react";

import type { Car } from "@/components/FeaturedCars/cars";

interface Props {
  car: Car;
}

export default function CarSpecs({ car }: Props) {
  const specs = [
    {
      icon: <Cpu size={28} />,
      title: "Engine",
      value: car.engine,
    },
    {
      icon: <Cog size={28} />,
      title: "Transmission",
      value: car.transmission,
    },
    {
      icon: <CarFront size={28} />,
      title: "Drivetrain",
      value: car.drivetrain,
    },
    {
      icon: <Gauge size={28} />,
      title: "Torque",
      value: car.torque,
    },
    {
      icon: <Weight size={28} />,
      title: "Weight",
      value: car.weight,
    },
    {
      icon: <DollarSign size={28} />,
      title: "Price",
      value: car.price,
    },
  ];

  return (
    <section className="relative bg-black py-28">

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
          Technical{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            Specifications
          </span>
        </motion.h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {specs.map((spec, index) => (
            <motion.div
              key={spec.title}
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
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >
              <div className="mb-6 inline-flex rounded-2xl bg-cyan-500/15 p-4 text-cyan-400">
                {spec.icon}
              </div>

              <h3 className="text-xl font-bold text-white">
                {spec.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-400">
                {spec.value}
              </p>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}