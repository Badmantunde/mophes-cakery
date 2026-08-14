"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import heroImage from "@/public/images/heroimage.webp";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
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
      className="relative min-h-[100svh] flex flex-col overflow-hidden"
    >
      <div className="relative z-10 flex-none pt-24 sm:pt-28 pb-4 sm:pb-6 px-4 sm:px-6 lg:px-8 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-jakarta text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#94191D] font-semibold"
        >
          Lagos artisan bakery · Est. Sept 1, 2022
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease: [0.215, 0.61, 0.355, 1] }}
          className="font-bebas text-[2.75rem] sm:text-6xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tight text-[#241712] uppercase mt-3 sm:mt-4 select-none"
        >
          Something worth
          <br />
          <span className="text-[#94191D]">craving.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="mt-4 font-jakarta text-sm sm:text-base text-[#241712]/75 max-w-xl mx-auto leading-relaxed"
        >
          Handcrafted celebration cakes, small chops, and craft beverages baked fresh to order in Lagos.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.38 }}
          className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto"
        >
          <Link
            href="/catalogue"
            className="group inline-flex items-center justify-center gap-2 bg-[#94191D] text-[#FFF9E8] px-7 py-3 rounded-full font-bebas text-lg tracking-wider hover:bg-[#241712] transition-colors"
            onMouseEnter={() => setCursorText("EXPLORE")}
            onMouseLeave={() => setCursorText("")}
          >
            <span>BROWSE CATALOGUE</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-7 py-3 rounded-full border border-[#241712]/20 text-[#241712] font-bebas text-lg tracking-wider hover:border-[#241712] hover:bg-[#241712] hover:text-[#FFF9E8] transition-colors"
            onMouseEnter={() => setCursorText("CUSTOM")}
            onMouseLeave={() => setCursorText("")}
          >
            CUSTOM ORDER
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35 }}
        className="relative flex-1 min-h-[46vh] w-full overflow-hidden"
      >
        <div ref={imageRef} className="absolute inset-x-0 top-0 h-[108%] w-full md:-top-[8%] md:h-[118%] lg:-top-[12%] lg:h-[124%]">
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
    </section>
  );
}
