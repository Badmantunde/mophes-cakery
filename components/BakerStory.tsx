"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Heart, ShieldCheck, Gift } from "lucide-react";
import { useCursor } from "@/components/CustomCursor";

export default function BakerStory() {
  const { setCursorText } = useCursor();

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F5F0D8] bg-grain overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* LEFT COLUMN: Large Baker Portrait / Kitchen Studio Image (Cols 1-6) */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 relative"
        >
          <div
            className="relative w-full aspect-[4/5] rounded-xl md:rounded-3xl overflow-hidden border-2 md:border-4 border-[#FFF9E8] shadow-2xl group"
            onMouseEnter={() => setCursorText("BAKER")}
            onMouseLeave={() => setCursorText("")}
          >
            <Image
              src="/images/chef.webp"
              alt="Mophe, Founder and Head Baker"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#241712]/60 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 text-[#FFF9E8]">
              <span className="font-bebas text-2xl text-[#C9652C]">MOPHE — FOUNDER & HEAD PASTRY CHEF</span>
              <p className="font-jakarta text-xs text-[#DCCDB3]">Lagos Studio Kitchen • Founded Sept 1, 2022</p>
            </div>
          </div>

          {/* Floating Badge Card Overlapping Image — desktop only so it doesn't cover the founder caption */}
          <div className="hidden lg:block absolute -bottom-6 right-6 bg-[#94191D] text-[#FFF9E8] p-5 rounded-2xl shadow-xl max-w-[230px] border border-[#FFF9E8]/20">
            <Gift className="w-8 h-8 text-[#C9652C] mb-2" />
            <span className="font-bebas text-2xl leading-none block">4 YEARS ON SEPT 1ST</span>
            <span className="font-jakarta text-xs text-[#DCCDB3] block mt-1">
              Celebrating 4 wonderful years of artisan baking & custom cake architecture.
            </span>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Asymmetric Typography & Story (Cols 7-12) */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-6 flex flex-col justify-center"
        >
          <span className="font-jakarta text-xs uppercase tracking-widest text-[#94191D] font-semibold">
            ABOUT THE CRAFTSMAN • EST. SEPT 1, 2022
          </span>

          <h2 className="font-bebas text-6xl sm:text-7xl lg:text-8xl tracking-tight text-[#241712] leading-[0.88] mt-2">
            BAKED BY HAND. <br />
            <span className="text-[#94191D]">MADE WITH HEART.</span>
          </h2>

          <p className="font-jakarta text-base text-[#241712]/80 mt-6 leading-relaxed">
            Founded on September 1st, 2022, Mophe&apos;s Cakery was born from a passionate devotion to uncompromised quality, rich flavors, and unforgettable celebration moments. On September 1st, we proudly celebrate 4 years of baking excellence in Lagos!
          </p>

          <p className="font-jakarta text-sm text-[#241712]/70 mt-4 leading-relaxed">
            We believe every cake must taste as extraordinary down to the last crumb as it looks. We source raw organic cocoa, Grade-A vanilla beans, churned Normandy butter, and local Nigerian spices to craft our signature layer cakes, small chops platters, and craft zobo elixirs.
          </p>

          {/* Key Pillars */}
          <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-[#241712]/15">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-[#FFF9E8] text-[#94191D] shadow-xs">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bebas text-lg text-[#241712]">SMALL BATCH</span>
                <span className="block font-jakarta text-[11px] text-[#241712]/70">Baked fresh to order</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-[#FFF9E8] text-[#94191D] shadow-xs">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bebas text-lg text-[#241712]">PURE INGREDIENTS</span>
                <span className="block font-jakarta text-[11px] text-[#241712]/70">Zero artificial additives</span>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-[#241712] text-[#FFF9E8] px-7 py-3.5 rounded-full font-bebas text-lg tracking-wider hover:bg-[#94191D] transition-colors shadow-sm"
              onMouseEnter={() => setCursorText("STORY")}
              onMouseLeave={() => setCursorText("")}
            >
              <span>READ OUR 4-YEAR JOURNEY</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
