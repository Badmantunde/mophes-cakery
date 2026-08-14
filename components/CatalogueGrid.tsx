"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { Product, CategoryId } from "@/types/product";
import { PRODUCTS } from "@/data/products";
import CategoryFilter from "./CategoryFilter";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";

const PAGE_SIZE = 8;

interface CatalogueGridProps {
  initialCategory?: CategoryId;
  title?: string;
  subtitle?: string;
  showSearch?: boolean;
}

export default function CatalogueGrid({
  initialCategory = "all",
  title = "THE PRODUCT ARCHIVE",
  subtitle = "PERMANENT DIGITAL BAKERY CATALOGUE",
  showSearch = true,
}: CatalogueGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // Filter products by category and search query
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCategory =
        selectedCategory === "all" ? true : p.category === selectedCategory;
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const pagedProducts = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredProducts.slice(start, start + PAGE_SIZE);
  }, [filteredProducts, page]);

  useEffect(() => {
    setPage(1);
  }, [selectedCategory, searchQuery]);

  const goToPage = (next: number) => {
    const clamped = Math.min(Math.max(next, 1), totalPages);
    if (clamped === page) return;
    setPage(clamped);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const rangeStart = filteredProducts.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const rangeEnd = Math.min(page * PAGE_SIZE, filteredProducts.length);

  // Category counts
  const categoryCounts = useMemo(() => {
    return {
      all: PRODUCTS.length,
      cakes: PRODUCTS.filter((p) => p.category === "cakes").length,
      pastries: PRODUCTS.filter((p) => p.category === "pastries").length,
      drinks: PRODUCTS.filter((p) => p.category === "drinks").length,
      more: PRODUCTS.filter((p) => p.category === "more").length,
    };
  }, []);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F0D8] bg-grain min-h-[60vh]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="font-jakarta text-xs uppercase tracking-widest text-[#94191D] font-semibold">
            {subtitle}
          </span>
          <h2 className="font-bebas text-5xl sm:text-6xl lg:text-7xl tracking-tight text-[#241712] mt-1">
            {title}
          </h2>
        </div>

        {/* Filter Pill Tabs */}
        <CategoryFilter
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          counts={categoryCounts}
        />

        {/* Optional Search Bar */}
        {showSearch && (
          <div className="max-w-md mx-auto mb-10 relative">
            <input
              type="text"
              placeholder="Search by flavor, cake, ingredient..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-5 py-3.5 pl-12 rounded-full bg-[#FFF9E8] border border-[#241712]/15 text-[#241712] font-jakarta text-sm focus:outline-none focus:border-[#94191D] focus:ring-2 focus:ring-[#94191D]/20 shadow-xs"
            />
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#241712]/50" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-jakarta text-[#94191D] underline"
              >
                Clear
              </button>
            )}
          </div>
        )}

        {/* Products Grid: 1-col mobile, 2-col small, 3-col tablet, 4-col desktop */}
        <motion.div
          ref={gridRef}
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 scroll-mt-28"
        >
          <AnimatePresence mode="popLayout">
            {pagedProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={(prod) => setActiveModalProduct(prod)}
                priority={index < 4}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length > 0 && totalPages > 1 && (
          <nav
            aria-label="Catalogue pages"
            className="mt-12 pt-8 border-t border-[#241712]/10 flex flex-col items-center gap-5"
          >
            <p className="font-jakarta text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#94191D] font-semibold">
              Showing {String(rangeStart).padStart(2, "0")}–{String(rangeEnd).padStart(2, "0")} of{" "}
              {String(filteredProducts.length).padStart(2, "0")}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goToPage(page - 1)}
                disabled={page === 1}
                className="inline-flex items-center justify-center gap-1 h-11 px-4 rounded-full border border-[#241712]/20 text-[#241712] font-bebas text-base tracking-wider hover:border-[#241712] hover:bg-[#241712] hover:text-[#FFF9E8] transition-colors disabled:opacity-30 disabled:pointer-events-none"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">PREV</span>
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => {
                  const isActive = n === page;
                  return (
                    <button
                      key={n}
                      type="button"
                      onClick={() => goToPage(n)}
                      aria-current={isActive ? "page" : undefined}
                      aria-label={`Page ${n}`}
                      className={`min-w-11 h-11 px-3 rounded-full font-bebas text-lg tracking-wider transition-colors ${
                        isActive
                          ? "bg-[#94191D] text-[#FFF9E8]"
                          : "bg-[#FFF9E8] text-[#241712] border border-[#241712]/10 hover:border-[#94191D] hover:text-[#94191D]"
                      }`}
                    >
                      {String(n).padStart(2, "0")}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => goToPage(page + 1)}
                disabled={page === totalPages}
                className="inline-flex items-center justify-center gap-1 h-11 px-4 rounded-full border border-[#241712]/20 text-[#241712] font-bebas text-base tracking-wider hover:border-[#241712] hover:bg-[#241712] hover:text-[#FFF9E8] transition-colors disabled:opacity-30 disabled:pointer-events-none"
                aria-label="Next page"
              >
                <span className="hidden sm:inline">NEXT</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </nav>
        )}

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20 bg-[#FFF9E8] rounded-xl md:rounded-2xl border border-[#241712]/10 my-8">
            <h3 className="font-bebas text-3xl text-[#94191D]">NO PRODUCTS FOUND</h3>
            <p className="font-jakarta text-sm text-[#241712]/70 mt-1">
              Try adjusting your search filter or category selection.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="mt-4 bg-[#94191D] text-[#FFF9E8] px-6 py-2 rounded-full font-bebas text-lg"
            >
              RESET FILTERS
            </button>
          </div>
        )}
      </div>

      {/* Instagram-Style Product Viewer Modal */}
      <ProductModal
        product={activeModalProduct}
        allProducts={filteredProducts}
        onClose={() => setActiveModalProduct(null)}
        onSelectProduct={(prod) => setActiveModalProduct(prod)}
      />
    </section>
  );
}
