"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import heroImage from "@/public/images/heroimage.webp";
import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight, Gift } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCursor } from "@/components/CustomCursor";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const { setCursorText } = useCursor();

  useEffect(() => {
    if (!imageRef.current || !containerRef.current) return;

    gsap.to(imageRef.current, {
      yPercent: 6,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative pt-24 sm:pt-32 flex flex-col overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-5 sm:mb-6"
        >
          <div className="inline-flex items-center gap-2 bg-[#94191D] text-[#FFF9E8] px-3 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-jakarta tracking-widest uppercase shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#C9652C]" />
            <span>LAGOS FINEST ARTISAN BAKERY</span>
          </div>

          <div className="inline-flex items-center gap-1.5 bg-[#C9652C] text-[#FFF9E8] px-3 sm:px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-jakarta font-semibold tracking-wider uppercase shadow-xs">
            <Gift className="w-3.5 h-3.5" />
            <span>4 YEARS ON SEPT 1ST</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
          className="font-bebas text-[3.35rem] sm:text-8xl md:text-9xl lg:text-[10.5rem] leading-[0.86] tracking-tight text-[#94191D] uppercase max-w-5xl select-none"
        >
          SOMETHING WORTH <br />
          <span className="text-[#241712]">CRAVING.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-5 sm:mt-6 font-jakarta text-sm sm:text-lg text-[#241712]/80 max-w-2xl mx-auto leading-relaxed"
        >
          Explore our permanent digital bakery catalogue. Handcrafted celebration layer cakes, small chops platters, laminated pastries, and craft beverages baked fresh daily in Lagos.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-7 sm:mt-8 flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center justify-center gap-3 sm:gap-4"
        >
          <Link
            href="/catalogue"
            className="group inline-flex items-center justify-center gap-3 bg-[#94191D] text-[#FFF9E8] px-7 sm:px-9 py-3.5 sm:py-4 rounded-full font-bebas text-lg sm:text-xl tracking-wider hover:bg-[#241712] transition-all duration-300 shadow-md hover:shadow-xl"
            onMouseEnter={() => setCursorText("EXPLORE")}
            onMouseLeave={() => setCursorText("")}
          >
            <span>BROWSE CATALOGUE</span>
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 border-2 border-[#241712] text-[#241712] px-7 sm:px-8 py-3.5 rounded-full font-bebas text-lg sm:text-xl tracking-wider hover:bg-[#241712] hover:text-[#FFF9E8] transition-all duration-300"
            onMouseEnter={() => setCursorText("CUSTOM")}
            onMouseLeave={() => setCursorText("")}
          >
            CUSTOM ORDER INQUIRY
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.55 }}
        className="relative w-full mt-10 sm:mt-16 overflow-hidden aspect-[4/3] sm:aspect-[3/2]"
      >
        <div
          ref={imageRef}
          className="absolute inset-x-0 top-0 h-[108%] w-full"
        >
          <Image
            src={heroImage}
            alt="Illustrated celebration cakes from Mophe's Cakery"
            fill
            priority
            placeholder="blur"
            className="object-cover object-top"
            sizes="100vw"
          />
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-5 sm:py-8 flex items-center justify-between border-t border-[#241712]/10 text-[10px] sm:text-xs font-jakarta tracking-widest uppercase text-[#241712]/60">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#94191D]" />
          <span>LAGOS</span>
        </div>
        <div className="hidden sm:block">4 YEARS OF ARTISAN BAKING</div>
        <div>EST. SEPT 1, 2022</div>
      </div>
    </section>
  );
}
