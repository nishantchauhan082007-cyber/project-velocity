"use client";

import Link from "next/link";
import { motion } from "motion/react";
import * as Icons from "lucide-react";

import MagneticButton from "@/components/Magnetic/MagneticButton";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[200px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20">

        {/* Top Grid */}
        <div className="grid gap-12 md:grid-cols-4">

          {/* Brand */}
          <div>

            <h2 className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-4xl font-black text-transparent">
              PROJECT
            </h2>

            <h2 className="text-4xl font-black text-white">
              VELOCITY
            </h2>

            <p className="mt-6 leading-7 text-gray-400">
              Discover the world's fastest hypercars with futuristic
              engineering, cinematic visuals and luxury performance.
            </p>

            <div className="mt-8 flex gap-4">

              <motion.a
                whileHover={{ scale: 1.15, y: -4 }}
                href="#"
                className="rounded-full border border-white/10 bg-white/5 p-3 text-cyan-400 backdrop-blur-xl"
              >
              
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.15, y: -4 }}
                href="#"
                className="rounded-full border border-white/10 bg-white/5 p-3 text-cyan-400 backdrop-blur-xl"
              >
                
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.15, y: -4 }}
                href="#"
                className="rounded-full border border-white/10 bg-white/5 p-3 text-cyan-400 backdrop-blur-xl"
              >
                <Icons.Play size={20} />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.15, y: -4 }}
                href="#"
                className="rounded-full border border-white/10 bg-white/5 p-3 text-cyan-400 backdrop-blur-xl"
              >
                
              </motion.a>

            </div>

          </div>

          </div>
                    {/* Quick Links */}
          <div>

            <h3 className="mb-6 text-xl font-bold text-white">
              Quick Links
            </h3>

            <div className="space-y-4">

              <Link
                href="#featured"
                className="block text-gray-400 transition hover:text-cyan-400"
              >
                Featured Cars
              </Link>

              <Link
                href="#performance"
                className="block text-gray-400 transition hover:text-cyan-400"
              >
                Performance
              </Link>

              <Link
                href="#gallery"
                className="block text-gray-400 transition hover:text-cyan-400"
              >
                Gallery
              </Link>

              <Link
                href="#trailer"
                className="block text-gray-400 transition hover:text-cyan-400"
              >
                Trailer
              </Link>

              <Link
                href="#about"
                className="block text-gray-400 transition hover:text-cyan-400"
              >
                About
              </Link>

            </div>

          </div>

          {/* Company */}
          <div>

            <h3 className="mb-6 text-xl font-bold text-white">
              Company
            </h3>

            <div className="space-y-4">

              <Link
                href="#"
                className="block text-gray-400 transition hover:text-cyan-400"
              >
                Privacy Policy
              </Link>

              <Link
                href="#"
                className="block text-gray-400 transition hover:text-cyan-400"
              >
                Terms of Service
              </Link>

              <Link
                href="#"
                className="block text-gray-400 transition hover:text-cyan-400"
              >
                Support
              </Link>

              <Link
                href="#"
                className="block text-gray-400 transition hover:text-cyan-400"
              >
                Careers
              </Link>

            </div>

          </div>

          {/* Newsletter */}
          <div>

            <h3 className="mb-6 text-xl font-bold text-white">
              Stay Updated
            </h3>

            <p className="mb-6 text-gray-400">
              Get the latest hypercar news and Project Velocity updates.
            </p>

            <div className="space-y-4">

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none backdrop-blur-xl transition focus:border-cyan-400"
              />

              <MagneticButton
                className="w-full rounded-2xl bg-cyan-500 px-6 py-4 font-bold text-black transition hover:bg-cyan-400"
              >
                Subscribe
              </MagneticButton>

            </div>

          </div>

        </div>
                {/* Divider */}
        <div className="my-12 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          <p className="text-center text-sm text-gray-500 md:text-left">
            © {new Date().getFullYear()} Project Velocity.
            All Rights Reserved.
          </p>

          <p className="text-center text-sm text-gray-500">
            Built with ❤️ using Next.js, Tailwind CSS & Motion.
          </p>

          <MagneticButton
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="rounded-full border border-cyan-400/40 bg-cyan-500/10 p-4 text-cyan-400 transition hover:bg-cyan-500/20"
          >
            <Icons.ArrowUp size={22} />
          </MagneticButton>

        </div>

    </footer>
  );
}