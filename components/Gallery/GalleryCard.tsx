"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { GalleryImage } from "./galleryData";

interface Props {
  image: GalleryImage;
}

export default function GalleryCard({ image }: Props) {
  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.03,
      }}
      transition={{
        duration: 0.35,
      }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
    >
      {/* Image */}
      <div className="relative h-[320px] overflow-hidden">
        <Image
          src={image.image}
          alt={image.title}
          fill
          className="object-cover transition duration-700 group-hover:scale-110"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

        {/* Glow */}
        <div className="absolute inset-0 bg-cyan-500/0 transition duration-500 group-hover:bg-cyan-500/10" />
      </div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileHover={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-0 left-0 right-0 p-6"
      >
        <h3 className="text-2xl font-black text-white">
          {image.title}
        </h3>

        <p className="mt-2 text-sm text-gray-300">
          Luxury • Performance • Hypercar
        </p>
      </motion.div>
    </motion.div>
  );
}