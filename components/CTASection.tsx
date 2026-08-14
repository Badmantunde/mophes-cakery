"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { useCursor } from "@/components/CustomCursor";

export default function CTASection() {
  const { setCursorText } = useCursor();

  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#94191D] text-[#FFF9E8] overflow-hidden bg-grain">
      {/* Floating Pastry Accents in background */}
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="hidden lg:block absolute top-12 left-12 w-48 h-48 rounded-full overflow-hidden border-2 border-[#FFF9E8]/20 shadow-2xl opacity-80 pointer-events-none"
      >
        <Image
          src="/images/62a4f0f5-8bec-4008-811e-3239c90a0b7c.webp"
          alt=""
          fill
          sizes="200px"
          className="object-cover"
        />
      </motion.div>

      <motion.div
        animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="hidden lg:block absolute bottom-12 right-12 w-56 h-56 rounded-full overflow-hidden border-2 border-[#FFF9E8]/20 shadow-2xl opacity-80 pointer-events-none"
      >
        <Image
          src="/images/103acc50-d646-487b-8a51-1ba6c207f52e.webp"
          alt=""
          fill
          sizes="220px"
          className="object-cover"
        />
      </motion.div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <span className="font-jakarta text-xs uppercase tracking-widest text-[#DCCDB3] font-semibold">
          READY FOR A CELEBRATION?
        </span>

        <h2 className="font-bebas text-6xl sm:text-8xl lg:text-9xl tracking-tight leading-[0.88] uppercase mt-2 text-[#FFF9E8]">
          YOUR NEXT <br />
          <span className="text-[#DCCDB3] italic font-playfair lowercase text-5xl sm:text-7xl font-normal">
            craving
          </span>{" "}
          <br />
          STARTS HERE.
        </h2>

        <p className="font-jakarta text-base text-[#DCCDB3] mt-6 max-w-xl mx-auto leading-relaxed">
          Order signature layer cakes, croissants, or custom dessert boxes directly from Mophe. We require 24–48 hours notice for custom layer bakes.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-[#FFF9E8] text-[#94191D] px-9 py-4 rounded-full font-bebas text-xl tracking-wider hover:bg-[#241712] hover:text-[#FFF9E8] transition-all duration-300 shadow-xl"
            onMouseEnter={() => setCursorText("ORDER")}
            onMouseLeave={() => setCursorText("")}
          >
            <ShoppingBag className="w-5 h-5" />
            <span>ORDER NOW</span>
          </Link>

          <Link
            href="/catalogue"
            className="inline-flex items-center gap-2 border-2 border-[#FFF9E8] text-[#FFF9E8] px-8 py-4 rounded-full font-bebas text-xl tracking-wider hover:bg-[#FFF9E8] hover:text-[#94191D] transition-all duration-300"
            onMouseEnter={() => setCursorText("BROWSE")}
            onMouseLeave={() => setCursorText("")}
          >
            <span>VIEW FULL CATALOGUE</span>
            <ArrowUpRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
