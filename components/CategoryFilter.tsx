"use client";

import { motion } from "framer-motion";
import { CategoryId } from "@/types/product";
import { useCursor } from "@/components/CustomCursor";

interface CategoryFilterProps {
  selectedCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  counts?: Record<CategoryId, number>;
}

export default function CategoryFilter({
  selectedCategory,
  onSelectCategory,
  counts,
}: CategoryFilterProps) {
  const { setCursorText } = useCursor();

  const filterOptions: { id: CategoryId; label: string }[] = [
    { id: "all", label: "ALL PRODUCTS" },
    { id: "cakes", label: "CAKES" },
    { id: "pastries", label: "PASTRIES & SMALL CHOPS" },
    { id: "drinks", label: "DRINKS & MOCKTAILS" },
    { id: "more", label: "MORE" },
  ];

  return (
    <div className="flex items-center gap-2 sm:gap-3 my-6 sm:my-8 -mx-4 px-4 overflow-x-auto no-scrollbar sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center">
      {filterOptions.map((opt) => {
        const isActive = selectedCategory === opt.id;
        const count = counts ? counts[opt.id] : null;

        return (
          <button
            key={opt.id}
            onClick={() => onSelectCategory(opt.id)}
            className={`relative shrink-0 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-bebas text-base sm:text-xl tracking-wider transition-all duration-300 ${
              isActive
                ? "text-[#FFF9E8]"
                : "text-[#241712] hover:text-[#94191D] bg-[#FFF9E8]/70 border border-[#241712]/10"
            }`}
            onMouseEnter={() => setCursorText("FILTER")}
            onMouseLeave={() => setCursorText("")}
          >
            {isActive && (
              <motion.div
                layoutId="activeFilterChip"
                className="absolute inset-0 bg-[#94191D] rounded-full z-0"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              {opt.label}
              {count !== null && count !== undefined && (
                <span
                  className={`text-xs font-jakarta px-2 py-0.5 rounded-full ${
                    isActive
                      ? "bg-[#FFF9E8]/20 text-[#FFF9E8]"
                      : "bg-[#241712]/10 text-[#241712]"
                  }`}
                >
                  {count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
