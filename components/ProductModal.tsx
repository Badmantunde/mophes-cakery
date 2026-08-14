"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ExternalLink, ShoppingBag } from "lucide-react";
import { Product } from "@/types/product";
import { modalTransition } from "@/lib/animations";
import { buildWhatsAppLink } from "@/lib/utils";
import { useCursor } from "@/components/CustomCursor";

interface ProductModalProps {
  product: Product | null;
  allProducts: Product[];
  onClose: () => void;
  onSelectProduct: (prod: Product) => void;
}

function ProductModalContent({
  product,
  allProducts,
  onClose,
  onSelectProduct,
}: {
  product: Product;
  allProducts: Product[];
  onClose: () => void;
  onSelectProduct: (prod: Product) => void;
}) {
  const { setCursorText } = useCursor();
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] ?? "");
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const currentIndex = allProducts.findIndex((p) => p.id === product.id);

  const handlePrev = useCallback(() => {
    const prevIndex = (currentIndex - 1 + allProducts.length) % allProducts.length;
    onSelectProduct(allProducts[prevIndex]);
  }, [currentIndex, allProducts, onSelectProduct]);

  const handleNext = useCallback(() => {
    const nextIndex = (currentIndex + 1) % allProducts.length;
    onSelectProduct(allProducts[nextIndex]);
  }, [currentIndex, allProducts, onSelectProduct]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, handleNext, handlePrev]);

  const images = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const whatsappUrl = buildWhatsAppLink(product.name, selectedSize);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#241712]/80 backdrop-blur-md"
      />

      {/* Navigation Arrows on Desktop */}
      <button
        onClick={handlePrev}
        className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-[#FFF9E8] text-[#241712] hover:bg-[#94191D] hover:text-[#FFF9E8] transition-colors shadow-lg"
        aria-label="Previous product"
        onMouseEnter={() => setCursorText("PREV")}
        onMouseLeave={() => setCursorText("")}
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={handleNext}
        className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-[#FFF9E8] text-[#241712] hover:bg-[#94191D] hover:text-[#FFF9E8] transition-colors shadow-lg"
        aria-label="Next product"
        onMouseEnter={() => setCursorText("NEXT")}
        onMouseLeave={() => setCursorText("")}
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Modal Card Content */}
      <motion.div
        variants={modalTransition}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative z-10 w-full max-w-5xl max-h-[90vh] bg-[#F5F0D8] rounded-xl md:rounded-3xl overflow-hidden border border-[#FFF9E8]/30 shadow-2xl flex flex-col lg:flex-row bg-grain no-scrollbar overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-3 rounded-full bg-[#241712] text-[#FFF9E8] hover:bg-[#94191D] transition-colors shadow-md"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* LEFT: Image Gallery / Main Image */}
        <div className="lg:w-1/2 relative min-h-[240px] lg:min-h-[550px] bg-[#241712] flex flex-col justify-between p-3 sm:p-4">
          <div className="relative w-full h-full min-h-[220px] sm:min-h-[300px] lg:min-h-[450px] rounded-lg md:rounded-2xl overflow-hidden">
            <Image
              src={images[activeImageIndex] || product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          {/* Gallery Thumbnails if multiple images */}
          {images.length > 1 && (
            <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                    activeImageIndex === idx ? "border-[#94191D] scale-105" : "border-transparent opacity-60"
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" sizes="64px" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT: Product Specs & Direct Order Actions */}
        <div className="lg:w-1/2 p-5 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-jakarta tracking-widest text-[#94191D] font-semibold uppercase">
              <span>{product.categoryLabel} ★ ITEM #{product.number}</span>
              <span className="bg-[#94191D]/10 text-[#94191D] px-3 py-1 rounded-full text-xs font-bebas">
                MADE TO ORDER
              </span>
            </div>

            <h2 className="font-bebas text-4xl sm:text-5xl tracking-wide text-[#241712] mt-1 leading-none">
              {product.name}
            </h2>

            <p className="font-jakarta text-sm text-[#241712]/80 mt-4 leading-relaxed">
              {product.description}
            </p>

            {/* Size Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mt-6">
                <span className="block font-jakarta text-xs uppercase tracking-widest text-[#94191D] font-semibold mb-2">
                  SELECT SIZE / PORTION
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-jakarta transition-all ${
                        selectedSize === sz
                          ? "bg-[#94191D] text-[#FFF9E8] font-medium"
                          : "bg-[#FFF9E8] text-[#241712] border border-[#241712]/15 hover:border-[#94191D]"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Ingredients / Baker Notes */}
            {product.ingredients && (
              <div className="mt-6 pt-4 border-t border-[#241712]/10">
                <span className="block font-jakarta text-xs uppercase tracking-widest text-[#241712]/60 font-semibold mb-1">
                  KEY INGREDIENTS
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.ingredients.map((ing, i) => (
                    <span
                      key={i}
                      className="text-xs font-jakarta bg-[#FFF9E8] text-[#241712]/80 px-2.5 py-1 rounded-full border border-[#241712]/10"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Actions Footer */}
          <div className="mt-8 pt-6 border-t border-[#241712]/10 space-y-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#94191D] text-[#FFF9E8] py-4 rounded-full font-bebas text-xl tracking-wider hover:bg-[#241712] transition-colors shadow-md"
              onMouseEnter={() => setCursorText("ORDER")}
              onMouseLeave={() => setCursorText("")}
            >
              <ShoppingBag className="w-5 h-5" />
              <span>ORDER VIA WHATSAPP / DIRECT</span>
            </a>

            <div className="flex items-center justify-between">
              <Link
                href={`/catalogue/${product.slug}`}
                className="inline-flex items-center gap-1 font-jakarta text-xs font-semibold text-[#241712] hover:text-[#94191D] underline"
              >
                <span>VIEW FULL PRODUCT PAGE</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>

              <div className="flex items-center gap-2 text-xs font-jakarta text-[#241712]/60 md:hidden">
                <button onClick={handlePrev} className="px-2 py-1 bg-[#FFF9E8] rounded-md border">Prev</button>
                <button onClick={handleNext} className="px-2 py-1 bg-[#FFF9E8] rounded-md border">Next</button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProductModal({
  product,
  allProducts,
  onClose,
  onSelectProduct,
}: ProductModalProps) {
  if (!product) return null;

  return (
    <AnimatePresence>
      <ProductModalContent
        key={product.id}
        product={product}
        allProducts={allProducts}
        onClose={onClose}
        onSelectProduct={onSelectProduct}
      />
    </AnimatePresence>
  );
}
