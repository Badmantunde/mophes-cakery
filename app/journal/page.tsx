import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ARTICLES } from "@/data/articles";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Lagos Baking Journal | Cake Maker, Lekki & Command Guides | Mophe's Cakery",
  description:
    "Educational guides from Mophe's Cakery: how to choose a cake maker in Lagos, order from a baker in Lekki or Command, plan wedding cakes, and brief small chops on WhatsApp.",
  keywords: [
    "cake maker in Lagos",
    "baker in Lekki",
    "baker in Command",
    "baker in Ipaja",
    "custom cakes Lagos",
    "wedding cake Lagos",
    "small chops Lagos",
    "Mophe's Cakery",
  ],
  openGraph: {
    title: "Lagos Baking Journal | Mophe's Cakery",
    description:
      "Practical guides for ordering custom cakes and small chops in Lagos, Lekki, Command and beyond.",
    url: "https://mophescakery.com/journal",
    type: "website",
  },
};

export default function JournalPage() {
  return (
    <div className="pt-24 min-h-screen bg-[#F5F0D8] bg-grain">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12 text-center border-b border-[#241712]/15">
        <span className="font-jakarta text-xs uppercase tracking-widest text-[#94191D] font-semibold">
          OVEN NOTES · LAGOS
        </span>
        <h1 className="font-bebas text-6xl sm:text-8xl lg:text-9xl tracking-tight text-[#241712] mt-1">
          THE JOURNAL
        </h1>
        <p className="font-jakarta text-sm sm:text-base text-[#241712]/75 max-w-2xl mx-auto mt-4 leading-relaxed">
          Straight talk from the kitchen: how to brief a cake maker in Lagos, order from a baker in Lekki or Command, and feed a party without living in someone&apos;s DMs.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 gap-8">
        {ARTICLES.map((article, index) => (
          <Link
            key={article.slug}
            href={`/journal/${article.slug}`}
            className={`group bg-[#FFF9E8] rounded-xl md:rounded-2xl overflow-hidden border border-[#241712]/10 hover:shadow-xl transition-shadow ${
              index === 0 ? "md:col-span-2 md:grid md:grid-cols-2 md:items-stretch" : ""
            }`}
          >
            <div
              className={`relative overflow-hidden ${
                index === 0 ? "aspect-[16/10] md:aspect-auto md:min-h-[340px]" : "aspect-[16/10]"
              }`}
            >
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes={index === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 50vw"}
                priority={index === 0}
              />
            </div>
            <div className="p-6 sm:p-8 flex flex-col justify-center">
              <span className="font-jakarta text-[10px] uppercase tracking-widest text-[#94191D] font-semibold">
                {article.category} · {article.readTime} READ
              </span>
              <h2 className="font-bebas text-3xl sm:text-4xl tracking-wide text-[#241712] mt-2 leading-tight group-hover:text-[#94191D] transition-colors">
                {article.title}
              </h2>
              <p className="font-jakarta text-sm text-[#241712]/75 mt-3 leading-relaxed">
                {article.excerpt}
              </p>
              <span className="inline-flex items-center gap-1 mt-5 font-bebas text-lg tracking-wider text-[#94191D]">
                READ GUIDE
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <CTASection />
    </div>
  );
}
