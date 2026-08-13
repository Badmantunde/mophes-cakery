"use client";

import { motion } from "framer-motion";
import { Sparkles, Star } from "lucide-react";

export default function EditorialSection() {
  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#94191D] text-[#FFF9E8] overflow-hidden bg-grain">
      {/* Background Decorative Circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[#FFF9E8]/10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-[#FFF9E8]/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-center">
        {/* Floating Top Chip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-[#FFF9E8]/10 border border-[#FFF9E8]/20 px-5 py-2 rounded-full text-xs font-jakarta tracking-widest uppercase text-[#DCCDB3] mb-8"
        >
          <Sparkles className="w-4 h-4 text-[#C9652C]" />
          <span>OUR PHILOSOPHY OF TASTE</span>
        </motion.div>

        {/* Enormous Editorial Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-bebas text-6xl sm:text-8xl md:text-9xl lg:text-[11rem] leading-[0.85] tracking-tight uppercase max-w-6xl mx-auto select-none"
        >
          SOME THINGS <br />
          <span className="text-[#DCCDB3] italic font-playfair lowercase text-5xl sm:text-7xl lg:text-9xl font-normal">
            should be
          </span>{" "}
          <br />
          SAVOURED SLOWLY.
        </motion.h2>

        {/* Supporting Editorial Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-[#FFF9E8]/20 pt-8"
        >
          <div className="flex items-center gap-3 text-left">
            <div className="p-3 rounded-full bg-[#C9652C] text-[#FFF9E8]">
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div>
              <span className="block font-bebas text-xl">NO PRESERVATIVES</span>
              <span className="font-jakarta text-xs text-[#DCCDB3]">
                100% natural organic ingredients sourced locally.
              </span>
            </div>
          </div>

          <div className="text-right sm:text-right w-full sm:w-auto">
            <span className="font-bebas text-3xl text-[#FFF9E8]">72H LAMINATION</span>
            <span className="block font-jakarta text-xs text-[#DCCDB3]">
              Pure French butter dough process.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
