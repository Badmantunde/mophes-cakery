"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function getInitialLoadingState() {
  if (typeof window === "undefined") return true;
  try {
    return sessionStorage.getItem("mophe_loader_seen") !== "true";
  } catch {
    return true;
  }
}

export default function Loader() {
  const [loading, setLoading] = useState(getInitialLoadingState);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!loading) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLoading(false);
            try {
              sessionStorage.setItem("mophe_loader_seen", "true");
            } catch {
              // sessionStorage might be restricted in some browsers
            }
          }, 200);
          return 100;
        }
        return prev + 35;
      });
    }, 80);

    // Safety fallback: guaranteed unmount after 1000ms
    const safetyTimer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => {
      clearInterval(interval);
      clearTimeout(safetyTimer);
    };
  }, [loading]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4 } }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#94191D] p-8 text-[#FFF9E8] bg-grain pointer-events-auto"
        >
          {/* Top Metadata */}
          <div className="flex items-center justify-between text-xs uppercase tracking-widest font-jakarta opacity-90">
            <span>MOPHE&apos;S CAKERY</span>
            <span className="bg-[#FFF9E8]/20 px-3 py-1 rounded-full border border-[#FFF9E8]/30">
              🎂 4 YEARS ON SEPT 1ST
            </span>
          </div>

          {/* Center Brand Title */}
          <div className="my-auto text-center">
            <motion.h1
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="font-bebas text-6xl sm:text-8xl md:text-9xl tracking-tight leading-none text-[#FFF9E8]"
            >
              BAKE TODAY
            </motion.h1>
            <p className="mt-2 font-playfair italic text-sm sm:text-base text-[#DCCDB3]">
              EST. SEPT 1, 2022 • Celebrating 4 Years of Artisan Baking
            </p>
          </div>

          {/* Bottom Progress Counter */}
          <div className="flex items-end justify-between border-t border-[#FFF9E8]/20 pt-4">
            <span className="font-jakarta text-xs uppercase tracking-widest opacity-70">
              FRESH EVERY DAY
            </span>
            <div className="font-bebas text-4xl md:text-5xl tracking-widest text-[#FFF9E8]">
              {Math.min(progress, 100)}%
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
