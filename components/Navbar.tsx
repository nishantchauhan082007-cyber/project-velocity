"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);

      const sections = [
        { id: "featured", name: "Cars" },
        { id: "performance", name: "Performance" },
        { id: "gallery", name: "Gallery" },
      ];

      let current = "Home";

      sections.forEach((section) => {
        const element = document.getElementById(section.id);

        if (!element) return;

        const top = element.offsetTop - 150;

        if (window.scrollY >= top) {
          current = section.name;
        }
      });

      setActive(current);
    }

    window.addEventListener("scroll", onScroll);

    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    {
      title: "Home",
      href: "/",
    },
    {
      title: "Cars",
      href: "#featured",
    },
    {
      title: "Performance",
      href: "#performance",
    },
    {
      title: "Gallery",
      href: "#gallery",
    },
  ];

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-black/40 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <Link href="/">
          <motion.h1
            whileHover={{ scale: 1.05 }}
            className="cursor-pointer text-2xl font-black tracking-widest"
          >
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              PROJECT
            </span>{" "}
            <span className="text-white">
              VELOCITY
            </span>
          </motion.h1>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 md:flex">
          {links.map((link) => {
            const isActive = active === link.title;

            return (
              <motion.a
                key={link.title}
                href={link.href}
                whileHover={{ y: -2 }}
                className={`group relative transition ${
                  isActive
                    ? "text-cyan-400"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {link.title}

                <span
                  className={`absolute -bottom-2 left-0 h-[2px] bg-cyan-400 transition-all duration-300 ${
                    isActive
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </motion.a>
            );
          })}
        </nav>

        {/* Desktop Button */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="hidden md:block"
        >
          <Link
            href="#featured"
            className="rounded-full bg-cyan-500 px-6 py-3 font-semibold text-black shadow-lg shadow-cyan-500/30 transition hover:bg-cyan-400"
          >
            Explore
          </Link>
        </motion.div>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="text-white md:hidden"
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>

      </div>
            {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              y: -30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -30,
            }}
            transition={{
              duration: 0.3,
            }}
            className="border-t border-white/10 bg-black/80 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-6 px-8 py-8">
              {links.map((link) => {
                const isActive = active === link.title;

                return (
                  <Link
                    key={link.title}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`transition ${
                      isActive
                        ? "text-cyan-400"
                        : "text-gray-300 hover:text-cyan-300"
                    } text-lg font-medium`}
                  >
                    {link.title}
                  </Link>
                );
              })}

              <Link
                href="#featured"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-cyan-500 py-3 text-center font-bold text-black transition hover:bg-cyan-400"
              >
                Explore Cars
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}