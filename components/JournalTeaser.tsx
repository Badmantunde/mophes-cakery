import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ARTICLES } from "@/data/articles";

export default function JournalTeaser() {
  const featured = ARTICLES.slice(0, 3);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#FFF9E8] bg-grain border-t border-[#241712]/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 border-b border-[#241712]/15 pb-6 gap-4">
          <div>
            <span className="font-jakarta text-xs uppercase tracking-widest text-[#94191D] font-semibold">
              FROM THE OVEN NOTES
            </span>
            <h2 className="font-bebas text-5xl sm:text-6xl tracking-tight text-[#241712] mt-1">
              LAGOS BAKING GUIDES
            </h2>
          </div>
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 font-bebas text-lg tracking-wider text-[#94191D] hover:text-[#241712]"
          >
            READ THE JOURNAL
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((article) => (
            <Link
              key={article.slug}
              href={`/journal/${article.slug}`}
              className="group bg-[#F5F0D8] rounded-xl md:rounded-2xl overflow-hidden border border-[#241712]/10 hover:shadow-xl transition-shadow"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5">
                <span className="font-jakarta text-[10px] uppercase tracking-widest text-[#94191D] font-semibold">
                  {article.category} · {article.readTime}
                </span>
                <h3 className="font-bebas text-2xl tracking-wide text-[#241712] mt-2 leading-tight group-hover:text-[#94191D] transition-colors">
                  {article.title}
                </h3>
                <p className="font-jakarta text-xs text-[#241712]/70 mt-2 line-clamp-2 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
