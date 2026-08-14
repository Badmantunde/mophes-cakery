"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Product } from "@/types/product";
import { useCursor } from "@/components/CustomCursor";

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  priority?: boolean;
}

export default function ProductCard({
  product,
  onSelect,
  priority = false,
}: ProductCardProps) {
  const { setCursorText } = useCursor();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      onClick={() => onSelect(product)}
      className="group cursor-pointer flex flex-col h-full bg-[#FFF9E8] rounded-xl md:rounded-2xl p-2 sm:p-3 border border-[#241712]/10 shadow-xs hover:shadow-xl transition-all duration-500 overflow-hidden"
      onMouseEnter={() => setCursorText("VIEW")}
      onMouseLeave={() => setCursorText("")}
    >
      {/* Product Image Container — Uniform Aspect Ratio 4:5 across all cards */}
      <div className="relative w-full aspect-[4/5] rounded-lg md:rounded-xl overflow-hidden bg-[#241712]/5">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          quality={75}
        />

        {/* Top Badges overlay */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
          <span className="font-bebas text-sm text-[#FFF9E8] bg-[#94191D] px-2.5 py-1 rounded-full shadow-xs">
            {product.number}
          </span>
          {product.featured && (
            <span className="flex items-center gap-1 bg-[#C9652C] text-[#FFF9E8] text-[10px] font-jakarta font-semibold px-2 py-1 rounded-full uppercase tracking-wider shadow-xs">
              <Sparkles className="w-3 h-3" />
              <span className="hidden sm:inline">FEATURED</span>
            </span>
          )}
        </div>

        {/* Hover Action Circle */}
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2 transition-all duration-300 z-10">
          <div className="p-3 rounded-full bg-[#94191D] text-[#FFF9E8] shadow-md">
            <ArrowUpRight className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Product Details Content */}
      <div className="p-3 flex flex-col justify-between flex-1 mt-1">
        <div>
          <div className="flex items-center justify-between text-xs font-jakarta text-[#94191D] uppercase tracking-widest font-semibold">
            <span>{product.categoryLabel}</span>
            <span className="hidden sm:inline-block text-[10px] bg-[#94191D]/10 text-[#94191D] px-2 py-0.5 rounded-md font-jakarta font-medium">
              VIEW DETAILS
            </span>
          </div>

          <h3 className="font-bebas text-2xl sm:text-3xl tracking-wide text-[#241712] group-hover:text-[#94191D] transition-colors leading-none mt-1">
            {product.name}
          </h3>

          <p className="font-jakarta text-xs text-[#241712]/70 mt-1.5 line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        {/* Tags */}
        <div className="mt-3 flex flex-wrap gap-1 pt-2 border-t border-[#241712]/10">
          {product.tags.slice(0, 2).map((tag, i) => (
            <span
              key={i}
              className="text-[10px] font-jakarta bg-[#F5F0D8] text-[#241712]/80 px-2 py-0.5 rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
