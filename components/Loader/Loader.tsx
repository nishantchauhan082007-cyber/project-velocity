"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black"
        >
          <div className="text-center">

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-5xl font-black text-transparent md:text-7xl"
            >
              PROJECT VELOCITY
            </motion.h1>

            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.8,
              }}
              className="mx-auto mt-10 h-2 w-56 overflow-hidden rounded-full bg-white/10"
            >
              <motion.div
                animate={{
                  x: [-220, 220],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  ease: "linear",
                }}
                className="h-full w-20 rounded-full bg-cyan-400"
              />
            </motion.div>

            <motion.p
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{
                repeat: Infinity,
                duration: 2,
              }}
              className="mt-8 tracking-[0.4em] text-cyan-300 uppercase"
            >
              Loading Experience...
            </motion.p>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}