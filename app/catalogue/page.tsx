"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import CategoryCards from "@/components/CategoryCards";
import CatalogueGrid from "@/components/CatalogueGrid";
import Marquee from "@/components/Marquee";
import CTASection from "@/components/CTASection";
import { CategoryId } from "@/types/product";

function CatalogueContent() {
  const searchParams = useSearchParams();
  const rawCat = searchParams.get("category");
  const categoryParam: CategoryId =
    rawCat === "cakes" || rawCat === "pastries" || rawCat === "drinks" || rawCat === "more"
      ? rawCat
      : "all";

  return (
    <div className="pt-24 min-h-screen bg-[#F5F0D8] bg-grain">
      {/* Editorial Page Header */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12 text-center border-b border-[#241712]/15">
        <span className="font-jakarta text-xs uppercase tracking-widest text-[#94191D] font-semibold">
          PERMANENT DIGITAL PRODUCT CATALOGUE
        </span>
        <h1 className="font-bebas text-6xl sm:text-8xl lg:text-9xl tracking-tight text-[#241712] mt-1">
          OUR FULL ARCHIVE
        </h1>
        <p className="font-jakarta text-sm sm:text-base text-[#241712]/75 max-w-xl mx-auto mt-4 leading-relaxed">
          Browse our complete selection of handcrafted celebration cakes, laminated French pastries, and specialty bakery creations.
        </p>
      </div>

      {/* Hero Category Cards */}
      <CategoryCards />

      <Marquee
        items={[
          "PERMANENT ARCHIVE",
          "SEARCH & FILTER",
          "100% ARTISAN",
          "ORDER DIRECT VIA WHATSAPP",
          "BAKED FRESH DAILY",
        ]}
        bgColor="bg-[#241712]"
        textColor="text-[#FFF9E8]"
      />

      {/* Complete Product Grid & Modal Viewer */}
      <CatalogueGrid
        initialCategory={categoryParam}
        title="BROWSE ALL PRODUCTS"
        subtitle="FILTER BY CATEGORY OR SEARCH BY INGREDIENT"
        showSearch={true}
      />

      <CTASection />
    </div>
  );
}

export default function CataloguePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-32 text-center font-bebas text-4xl text-[#94191D]">
          LOADING CATALOGUE...
        </div>
      }
    >
      <CatalogueContent />
    </Suspense>
  );
}
