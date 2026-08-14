"use client";

import { useEffect, useState } from "react";
import {
  animate,
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
} from "framer-motion";

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const progress = useMotionValue(0);
  const percentLabel = useTransform(progress, (value) =>
    Math.round(value).toString().padStart(3, "0")
  );
  const barScale = useTransform(progress, [0, 100], [0, 1]);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("mophe_loader_seen") === "true";
    } catch {
      seen = false;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      try {
        sessionStorage.setItem("mophe_loader_seen", "true");
      } catch {
        // sessionStorage might be restricted
      }
      setVisible(false);
      document.body.style.overflow = previousOverflow;
    };

    const duration = seen ? 0.65 : 1.45;
    const controls = animate(progress, 100, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onComplete: finish,
    });

    const safety = window.setTimeout(finish, Math.ceil(duration * 1000) + 600);

    return () => {
      controls.stop();
      window.clearTimeout(safety);
      document.body.style.overflow = previousOverflow;
    };
  }, [progress]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#94191D] px-5 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-10 text-[#FFF9E8] bg-grain"
        >
          <div className="flex items-center justify-between text-[10px] sm:text-xs uppercase tracking-[0.22em] font-jakarta text-[#FFF9E8]/80">
            <span>MOPHE&apos;S CAKERY</span>
            <span>LAGOS</span>
          </div>

          <div className="my-auto text-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-jakarta text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#DCCDB3]"
            >
              EST. SEPT 1, 2022
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="font-bebas text-[18vw] sm:text-8xl md:text-9xl tracking-tight leading-[0.82] text-[#FFF9E8] mt-3"
            >
              BAKE TODAY
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-3 font-playfair italic text-sm sm:text-base text-[#DCCDB3]"
            >
              Four years of artisan baking
            </motion.p>
          </div>

          <div className="relative">
            <div className="flex items-end justify-between pb-4">
              <span className="font-jakarta text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#FFF9E8]/70">
                Loading the oven
              </span>
              <div className="flex items-baseline gap-1 font-bebas text-[#FFF9E8] tabular-nums leading-none">
                <motion.span className="text-5xl sm:text-6xl md:text-7xl tracking-tight">
                  {percentLabel}
                </motion.span>
                <span className="text-lg sm:text-2xl text-[#DCCDB3]">%</span>
              </div>
            </div>
            <div className="h-px w-full bg-[#FFF9E8]/20 overflow-hidden">
              <motion.div
                className="h-full origin-left bg-[#FFF9E8]"
                style={{ scaleX: barScale }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
