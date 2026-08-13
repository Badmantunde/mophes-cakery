"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, Sparkles, Star, ArrowUpRight, Gift } from "lucide-react";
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

    // Subtle scroll parallax for the full-width hero image
    gsap.to(imageRef.current, {
      yPercent: 10,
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
      className="relative pt-32 pb-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-between overflow-hidden bg-[#F5F0D8] bg-grain"
    >
      {/* Subtle Background Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full bg-[#C9652C]/10 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full flex flex-col items-center text-center z-10">
        {/* Centered Eyebrow Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-6"
        >
          <div className="inline-flex items-center gap-2 bg-[#94191D] text-[#FFF9E8] px-4 py-1.5 rounded-full text-xs font-jakarta tracking-widest uppercase shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#C9652C]" />
            <span>LAGOS FINEST ARTISAN BAKERY</span>
          </div>

          <div className="inline-flex items-center gap-1.5 bg-[#C9652C] text-[#FFF9E8] px-3.5 py-1.5 rounded-full text-xs font-jakarta font-semibold tracking-wider uppercase shadow-xs">
            <Gift className="w-3.5 h-3.5" />
            <span>CELEBRATING 4 YEARS ON SEPT 1ST!</span>
          </div>
        </motion.div>

        {/* Centered Giant Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
          className="font-bebas text-6xl sm:text-8xl md:text-9xl lg:text-[10.5rem] leading-[0.88] tracking-tight text-[#94191D] uppercase max-w-5xl select-none"
        >
          SOMETHING WORTH <br />
          <span className="text-[#241712]">CRAVING.</span>
        </motion.h1>

        {/* Centered Description Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-6 font-jakarta text-base sm:text-lg text-[#241712]/80 max-w-2xl mx-auto leading-relaxed"
        >
          Explore our permanent digital bakery catalogue. Handcrafted celebration layer cakes, small chops platters, laminated pastries, and craft beverages baked fresh daily in Victoria Island, Lagos.
        </motion.p>

        {/* Centered CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/catalogue"
            className="group inline-flex items-center gap-3 bg-[#94191D] text-[#FFF9E8] px-9 py-4 rounded-full font-bebas text-xl tracking-wider hover:bg-[#241712] transition-all duration-300 shadow-md hover:shadow-xl"
            onMouseEnter={() => setCursorText("EXPLORE")}
            onMouseLeave={() => setCursorText("")}
          >
            <span>BROWSE CATALOGUE</span>
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border-2 border-[#241712] text-[#241712] px-8 py-3.5 rounded-full font-bebas text-xl tracking-wider hover:bg-[#241712] hover:text-[#FFF9E8] transition-all duration-300"
            onMouseEnter={() => setCursorText("CUSTOM")}
            onMouseLeave={() => setCursorText("")}
          >
            CUSTOM ORDER INQUIRY
          </Link>
        </motion.div>
      </div>

      {/* FULL-WIDTH HERO IMAGE CONTAINER BELOW THE TEXT */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.55 }}
        className="max-w-7xl mx-auto w-full mt-12 sm:mt-16 relative"
      >
        <div
          ref={imageRef}
          className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-[2.5rem] sm:rounded-[3.5rem] overflow-hidden border-4 border-[#FFF9E8] shadow-2xl group"
          onMouseEnter={() => setCursorText("VIEW")}
          onMouseLeave={() => setCursorText("")}
        >
          <Image
            src="/images/cake/PHOTO-2026-08-13-22-48-59.jpg"
            alt="Mophe's Cakery Signature Golden Honeycomb Tower"
            fill
            priority
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#241712]/75 via-transparent to-transparent" />

          {/* Floating Top Pill Overlay */}
          <div className="absolute top-6 left-6 sm:top-8 sm:left-8 bg-[#FFF9E8]/95 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bebas tracking-widest text-[#94191D] border border-[#241712]/10 shadow-sm flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C9652C] animate-pulse" />
            <span>MOPHE'S CAKERY ★ EST. SEPT 1, 2022</span>
          </div>

          {/* Bottom Title on Image */}
          <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 right-6 sm:right-10 text-[#FFF9E8] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="block font-jakarta text-xs uppercase tracking-widest text-[#DCCDB3]">
                4TH ANNIVERSARY CELEBRATION BAKE
              </span>
              <h2 className="font-bebas text-3xl sm:text-5xl tracking-wide text-[#FFF9E8] mt-1">
                GOLDEN HONEYCOMB & ARTISAN PASTRIES
              </h2>
            </div>
            <div className="flex items-center gap-2 bg-[#94191D] text-[#FFF9E8] px-4 py-2 rounded-full font-bebas text-lg shadow-sm w-fit">
              <span>FRESH DAILY</span>
              <Star className="w-4 h-4 fill-current text-[#C9652C]" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Hero Bottom Bar Indicator */}
      <div className="max-w-7xl mx-auto w-full pt-10 mt-8 flex items-center justify-between border-t border-[#241712]/10 text-xs font-jakarta tracking-widest uppercase text-[#241712]/60">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#94191D]" />
          <span>VICTORIA ISLAND, LAGOS</span>
        </div>
        <div className="hidden sm:block">4 YEARS OF ARTISAN BAKING</div>
        <div>EST. SEPT 1, 2022</div>
      </div>
    </section>
  );
}
