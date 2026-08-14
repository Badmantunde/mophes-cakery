"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { useCursor } from "@/components/CustomCursor";

interface CategoryCardsProps {
  onSelectCategory?: (categoryId: string) => void;
}

export default function CategoryCards({ onSelectCategory }: CategoryCardsProps) {
  const { setCursorText } = useCursor();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F5F0D8] bg-grain overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-[#241712]/15 pb-6">
          <div>
            <span className="font-jakarta text-xs uppercase tracking-widest text-[#94191D] font-semibold">
              PRODUCT ARCHIVE DEPARTMENTS
            </span>
            <h2 className="font-bebas text-5xl sm:text-6xl lg:text-7xl tracking-tight text-[#241712] mt-1">
              DISCOVER OUR CRAFT
            </h2>
          </div>
          <p className="font-jakarta text-sm text-[#241712]/70 max-w-md mt-4 md:mt-0">
            Browse our core bakery departments. Celebration layer cakes, small chops platters, laminated pastries, and craft beverages baked & brewed fresh to order.
          </p>
        </div>

        {/* Category Cards Grid: 4 columns on large desktop, 2 on tablet, 1 on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
            >
              <Link
                href={`/catalogue?category=${cat.id}`}
                onClick={(e) => {
                  if (onSelectCategory) {
                    e.preventDefault();
                    onSelectCategory(cat.id);
                  }
                }}
                className="group relative flex flex-col justify-between h-[52vh] min-h-[340px] max-h-[420px] sm:h-[520px] sm:max-h-none w-full rounded-xl md:rounded-2xl p-5 sm:p-6 overflow-hidden bg-[#241712] text-[#FFF9E8] border border-[#FFF9E8]/10 shadow-xl transition-all duration-500 hover:shadow-2xl"
                onMouseEnter={() => setCursorText("EXPLORE")}
                onMouseLeave={() => setCursorText("")}
              >
                {/* Background Image with Hover Zoom & Subtle Overlay */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    className="object-cover opacity-65 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700 ease-out"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#241712] via-[#241712]/40 to-transparent" />
                </div>

                {/* Top Content: Category Number & Item Count Pill */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-bebas text-3xl text-[#C9652C] tracking-widest">
                    {cat.number}
                  </span>
                  <span className="bg-[#FFF9E8]/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-jakarta tracking-widest text-[#FFF9E8] border border-[#FFF9E8]/20">
                    {cat.itemCount} ITEMS
                  </span>
                </div>

                {/* Bottom Content: Title, Description, Arrow Indicator */}
                <div className="relative z-10 mt-auto">
                  <span className="block font-jakarta text-[10px] uppercase tracking-widest text-[#DCCDB3] mb-1">
                    {cat.subtitle}
                  </span>

                  <h3 className="font-bebas text-4xl sm:text-5xl tracking-tight text-[#FFF9E8] group-hover:text-[#F5F0D8] group-hover:translate-x-1.5 transition-transform duration-300">
                    {cat.title}
                  </h3>

                  <p className="font-jakarta text-xs text-[#DCCDB3] mt-2 line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>

                  {/* Bottom Action Pill */}
                  <div className="mt-5 flex items-center justify-between border-t border-[#FFF9E8]/20 pt-3">
                    <span className="font-bebas text-base tracking-wider text-[#FFF9E8] group-hover:underline">
                      EXPLORE
                    </span>
                    <div className="p-2 rounded-full bg-[#94191D] text-[#FFF9E8] group-hover:bg-[#FFF9E8] group-hover:text-[#94191D] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
