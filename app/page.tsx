import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import CategoryCards from "@/components/CategoryCards";
import CatalogueGrid from "@/components/CatalogueGrid";
import EditorialSection from "@/components/EditorialSection";
import BakerStory from "@/components/BakerStory";
import HowItWorks from "@/components/HowItWorks";
import InstagramSection from "@/components/InstagramSection";
import JournalTeaser from "@/components/JournalTeaser";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee
        items={[
          "BAKE TODAY",
          "FRESH EVERY DAY",
          "MADE WITH LOVE",
          "ARTISAN CAKES",
          "VIENNOISERIE",
          "SWEET THINGS",
          "CUSTOM ORDERS",
        ]}
      />
      <CategoryCards />
      <CatalogueGrid
        title="THE FEATURED ARCHIVE"
        subtitle="EXPLORE TODAY'S FRESH BAKES"
      />
      <EditorialSection />
      <BakerStory />
      <HowItWorks />
      <JournalTeaser />
      <InstagramSection />
      <CTASection />
    </>
  );
}
