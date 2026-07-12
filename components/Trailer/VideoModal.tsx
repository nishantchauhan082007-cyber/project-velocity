"use client";

import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { useEffect } from "react";

interface Props {
  open: boolean;
  setOpen: (value: boolean) => void;
}

export default function VideoModal({ open, setOpen }: Props) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 backdrop-blur-md px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Close Button */}
          <button
            onClick={() => setOpen(false)}
            className="absolute right-6 top-6 rounded-full bg-white/10 p-3 transition hover:bg-white/20"
          >
            <X className="text-white" size={28} />
          </button>

          {/* Video */}
          <motion.div
            initial={{
              scale: 0.8,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            exit={{
              scale: 0.8,
              opacity: 0,
            }}
            transition={{
              duration: 0.35,
            }}
            className="w-full max-w-6xl overflow-hidden rounded-3xl border border-white/10 shadow-2xl"
          >
            <div className="relative aspect-video">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/viW44cUFX88?autoplay=1"
                title="Project Velocity Trailer"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}