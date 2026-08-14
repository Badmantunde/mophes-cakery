import Image from "next/image";
import { Metadata } from "next";
import { Sparkles, Gift } from "lucide-react";
import Marquee from "@/components/Marquee";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About the Baker | Mophe's Cakery",
  description:
    "Learn about Mophe's journey, kitchen values, organic sourcing philosophy, and 4th Anniversary on September 1st.",
};

export default function AboutPage() {
  const milestones = [
    { year: "SEPT 1, 2022", title: "THE FOUNDING", desc: "Mophe's Cakery launched on September 1st, crafting custom layer cakes from a passionate Lagos kitchen." },
    { year: "2023", title: "STUDIO EXPANSION", desc: "Expanded our Lagos kitchen, adding savory meat pies, samosas, and small chops catering." },
    { year: "2024–2025", title: "DRINKS & MOCKTAILS", desc: "Introduced our signature hibiscus zobo elixirs, craft mocktails, and fresh botanical iced teas." },
    { year: "SEPT 1, 2026", title: "4TH ANNIVERSARY", desc: "Celebrating 4 wonderful years of artisan baking excellence with our permanent digital product catalogue!" },
  ];

  return (
    <div className="pt-28 bg-[#F5F0D8] bg-grain min-h-screen">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center border-b border-[#241712]/15">
        <div className="inline-flex items-center gap-2 bg-[#C9652C] text-[#FFF9E8] px-4 py-1.5 rounded-full text-xs font-jakarta font-semibold tracking-widest uppercase mb-4 shadow-xs">
          <Gift className="w-4 h-4" />
          <span>CELEBRATING 4 YEARS ON SEPTEMBER 1ST!</span>
        </div>
        <h1 className="font-bebas text-6xl sm:text-8xl lg:text-9xl tracking-tight text-[#241712]">
          BEHIND THE OVEN
        </h1>
        <p className="font-jakarta text-base text-[#241712]/75 max-w-2xl mx-auto mt-4 leading-relaxed">
          Crafting unforgettable celebration moments through organic ingredients, precise pastry technique, and passionate devotion to flavor since September 1st, 2022.
        </p>
      </div>

      {/* Hero Narrative Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#94191D] text-[#FFF9E8] px-4 py-1.5 rounded-full text-xs font-jakarta tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C9652C]" />
            <span>FOUNDED SEPT 1, 2022 IN LAGOS</span>
          </div>

          <h2 className="font-bebas text-5xl sm:text-7xl tracking-tight text-[#241712] leading-[0.9]">
            A PASSION FOR <br />
            <span className="text-[#94191D]">UNCOMPROMISED QUALITY.</span>
          </h2>

          <p className="font-jakarta text-base text-[#241712]/80 leading-relaxed">
            On September 1st, Mophe&apos;s Cakery celebrates 4 years of baking devotion. We don&apos;t take shortcuts with pre-made mix compounds or artificial flavorings. Every layer cake sponge is baked from scratch with unbleached flour, farm-fresh eggs, and Madagascar vanilla.
          </p>

          <p className="font-jakarta text-sm text-[#241712]/70 leading-relaxed">
            Our savory small chops and French viennoiserie undergo meticulous preparation, ensuring shatteringly crisp pastry shells, rich fillings, and authentic Nigerian spices in every bite.
          </p>

          <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-6 border-t border-[#241712]/15 text-center">
            <div className="p-2.5 sm:p-4 rounded-xl bg-[#FFF9E8] border border-[#241712]/10">
              <span className="font-bebas text-xl sm:text-3xl text-[#94191D] block">4 YEARS</span>
              <span className="font-jakarta text-[9px] sm:text-xs text-[#241712]/70">SEPT 1ST</span>
            </div>
            <div className="p-2.5 sm:p-4 rounded-xl bg-[#FFF9E8] border border-[#241712]/10">
              <span className="font-bebas text-xl sm:text-3xl text-[#94191D] block">100%</span>
              <span className="font-jakarta text-[9px] sm:text-xs text-[#241712]/70">NATURAL</span>
            </div>
            <div className="p-2.5 sm:p-4 rounded-xl bg-[#FFF9E8] border border-[#241712]/10">
              <span className="font-bebas text-xl sm:text-3xl text-[#94191D] block">10K+</span>
              <span className="font-jakarta text-[9px] sm:text-xs text-[#241712]/70">CELEBRATIONS</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 relative">
          <div className="relative aspect-[4/5] rounded-xl md:rounded-3xl overflow-hidden border-2 md:border-4 border-[#FFF9E8] shadow-2xl">
            <Image
              src="/images/chef2.webp"
              alt="Head Pastry Chef Mophe in kitchen studio"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <Marquee
        items={[
          "FOUNDED SEPT 1, 2022",
          "CELEBRATING 4 YEARS",
          "CELEBRATION CAKES",
          "SAVORY SMALL CHOPS",
          "CRAFT ZOBO ELIXIRS",
        ]}
      />

      {/* Craftsmanship Timeline */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="font-jakarta text-xs uppercase tracking-widest text-[#94191D] font-semibold">
            OUR 4-YEAR JOURNEY
          </span>
          <h2 className="font-bebas text-5xl sm:text-6xl tracking-tight text-[#241712] mt-1">
            MILESTONES & GROWTH
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {milestones.map((m) => (
            <div
              key={m.year}
              className="bg-[#FFF9E8] rounded-xl md:rounded-2xl p-6 border border-[#241712]/10 shadow-xs flex flex-col justify-between"
            >
              <div>
                <span className="font-bebas text-3xl text-[#94191D]">{m.year}</span>
                <h3 className="font-bebas text-2xl text-[#241712] mt-2">{m.title}</h3>
                <p className="font-jakarta text-xs text-[#241712]/75 mt-2 leading-relaxed">
                  {m.desc}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#241712]/10 flex items-center justify-between font-bebas text-sm text-[#C9652C]">
                <span>CHAPTER</span>
                <span>★</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CTASection />
    </div>
  );
}
