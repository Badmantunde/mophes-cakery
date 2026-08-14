import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ARTICLES, getArticleBySlug, getRelatedArticles } from "@/data/articles";
import ArticleBody from "@/components/ArticleBody";
import CTASection from "@/components/CTASection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return { title: "Guide Not Found | Mophe's Cakery" };
  }

  return {
    title: article.metaTitle,
    description: article.description,
    keywords: [
      article.keyword,
      "Mophe's Cakery",
      "Lagos bakery",
      "custom cakes Lagos",
    ],
    openGraph: {
      title: article.metaTitle,
      description: article.description,
      type: "article",
      url: `https://mophescakery.com/journal/${article.slug}`,
      publishedTime: article.date,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
    alternates: {
      canonical: `https://mophescakery.com/journal/${article.slug}`,
    },
  };
}

export default async function JournalArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) notFound();

  const related = getRelatedArticles(article.slug);
  const formattedDate = new Date(article.date).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      image: `https://mophescakery.com${article.image}`,
      datePublished: article.date,
      dateModified: article.date,
      author: {
        "@type": "Organization",
        name: "Mophe's Cakery",
        url: "https://mophescakery.com",
      },
      publisher: {
        "@type": "Organization",
        name: "Mophe's Cakery",
        logo: {
          "@type": "ImageObject",
          url: "https://mophescakery.com/images/heroimage.webp",
        },
      },
      mainEntityOfPage: `https://mophescakery.com/journal/${article.slug}`,
      keywords: article.keyword,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: article.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://mophescakery.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Journal",
          item: "https://mophescakery.com/journal",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: article.title,
          item: `https://mophescakery.com/journal/${article.slug}`,
        },
      ],
    },
  ];

  return (
    <article className="pt-24 min-h-screen bg-[#F5F0D8] bg-grain">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-6">
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 font-jakarta text-xs uppercase tracking-widest text-[#94191D] font-semibold hover:text-[#241712]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          All guides
        </Link>
        <span className="block font-jakarta text-[10px] uppercase tracking-widest text-[#241712]/50 mt-6">
          {article.category} · {formattedDate} · {article.readTime} read
        </span>
        <h1 className="font-bebas text-4xl sm:text-6xl tracking-tight text-[#241712] mt-3 leading-[0.95]">
          {article.title}
        </h1>
        <p className="font-jakarta text-base sm:text-lg text-[#241712]/75 mt-4 leading-relaxed">
          {article.excerpt}
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="relative aspect-[16/9] rounded-xl md:rounded-2xl overflow-hidden border border-[#241712]/10 shadow-lg">
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <ArticleBody blocks={article.body} />

        <div className="mt-12 p-6 sm:p-8 rounded-xl bg-[#241712] text-[#FFF9E8]">
          <span className="font-jakarta text-[10px] uppercase tracking-widest text-[#C9652C] font-semibold">
            ORDER FROM LAGOS
          </span>
          <h2 className="font-bebas text-3xl sm:text-4xl tracking-wide mt-2">
            Ready to brief the baker?
          </h2>
          <p className="font-jakarta text-sm text-[#DCCDB3] mt-2 leading-relaxed">
            Browse the catalogue, pick a size, and send Mophe a WhatsApp order — or use the custom form if you need a fully bespoke cake.
          </p>
          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <Link
              href="/catalogue"
              className="inline-flex items-center justify-center gap-2 bg-[#94191D] text-[#FFF9E8] px-6 py-3 rounded-full font-bebas text-lg tracking-wider hover:bg-[#FFF9E8] hover:text-[#94191D] transition-colors"
            >
              BROWSE CATALOGUE
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-[#FFF9E8]/30 px-6 py-3 rounded-full font-bebas text-lg tracking-wider hover:bg-[#FFF9E8] hover:text-[#241712] transition-colors"
            >
              CUSTOM ORDER
            </Link>
          </div>
        </div>

        <section className="mt-14">
          <h2 className="font-bebas text-3xl text-[#241712]">FREQUENT QUESTIONS</h2>
          <div className="mt-6 space-y-5">
            {article.faqs.map((faq) => (
              <div key={faq.q} className="border-t border-[#241712]/10 pt-4">
                <h3 className="font-bebas text-xl text-[#94191D]">{faq.q}</h3>
                <p className="font-jakarta text-sm text-[#241712]/75 mt-1.5 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {related.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <h2 className="font-bebas text-3xl text-[#241712] mb-6">KEEP READING</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/journal/${item.slug}`}
                className="group bg-[#FFF9E8] rounded-xl overflow-hidden border border-[#241712]/10 hover:shadow-lg transition-shadow"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bebas text-xl text-[#241712] leading-tight group-hover:text-[#94191D] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <CTASection />
    </article>
  );
}
