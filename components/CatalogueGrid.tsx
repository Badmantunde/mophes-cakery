"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { Product, CategoryId } from "@/types/product";
import { PRODUCTS } from "@/data/products";
import CategoryFilter from "./CategoryFilter";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";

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
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);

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

        {/* Products Grid: 4-col desktop, 3-col tablet, 2-col mobile */}
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={(prod) => setActiveModalProduct(prod)}
                priority={index < 4}
              />
            ))}
          </AnimatePresence>
        </motion.div>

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
