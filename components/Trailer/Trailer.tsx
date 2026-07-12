"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Play } from "lucide-react";

import MagneticButton from "@/components/Magnetic/MagneticButton";
import VideoModal from "./VideoModal";

export default function Trailer() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <section
        id="trailer"
        className="relative overflow-hidden py-36"
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/trailer-bg.jpg')",
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/75" />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/70 to-black" />

        {/* Glow */}
        <div className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[220px]" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="inline-block rounded-full border border-cyan-500/20 bg-cyan-500/10 px-6 py-2 text-sm uppercase tracking-[0.35em] text-cyan-300"
          >
            Cinematic Experience
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-8 text-5xl font-black md:text-7xl"
          >
            Watch The

            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              {" "}Trailer
            </span>

          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.2,
              duration: 0.8,
            }}
            className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-300"
          >
            Feel the adrenaline of legendary hypercars,
            experience breathtaking speed,
            and witness the future of automotive engineering.
          </motion.p>

          {/* Play Button */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{ once: true }}
            transition={{
              delay: 0.4,
              duration: 0.8,
            }}
            className="mt-20 flex justify-center"
          >
            <MagneticButton
              onClick={() => setIsOpen(true)}
              className="group"
            >
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-cyan-500 shadow-[0_0_60px_rgba(34,211,238,.6)] transition duration-300 group-hover:rotate-6">

                <Play
                  size={42}
                  fill="black"
                  className="ml-1 text-black"
                />

              </div>
            </MagneticButton>
          </motion.div>
                    {/* Bottom Content */}
          <motion.div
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
              delay: 0.6,
              duration: 0.8,
            }}
            className="mt-16"
          >
            <h3 className="text-2xl font-bold text-white">
              PROJECT VELOCITY
            </h3>

            <p className="mt-4 max-w-2xl mx-auto text-gray-400">
              Luxury. Innovation. Performance. Experience every
              detail through a cinematic journey inspired by the
              world's greatest hypercars.
            </p>

            <div className="mt-10 flex justify-center">

              <MagneticButton
                onClick={() => setIsOpen(true)}
                className="rounded-full border border-cyan-400 px-8 py-4 font-semibold text-white transition duration-300 hover:bg-cyan-500/20"
              >
                ▶ Watch Full Trailer
              </MagneticButton>

            </div>

          </motion.div>

        </div>

      </section>

      {/* Video Modal */}
      <VideoModal
        open={isOpen}
        setOpen={setIsOpen}
      />

    </>
  );
}