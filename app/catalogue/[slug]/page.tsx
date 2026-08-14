import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, ShoppingBag, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { buildWhatsAppLink } from "@/lib/utils";
interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const product = PRODUCTS.find((p) => p.slug === resolvedParams.slug);

  if (!product) {
    return {
      title: "Product Not Found | Mophe's Cakery",
    };
  }

  return {
    title: `${product.name} | Mophe's Cakery Catalogue`,
    description: product.description,
    openGraph: {
      title: `${product.name} | Mophe's Cakery`,
      description: product.shortDescription,
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const product = PRODUCTS.find((p) => p.slug === resolvedParams.slug);

  if (!product) {
    notFound();
  }

  // Related products from same category or featured
  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).slice(0, 3);

  const defaultWhatsappUrl = buildWhatsAppLink(
    product.name,
    product.sizes?.[0] || ""
  );

  return (
    <div className="pt-28 pb-20 bg-[#F5F0D8] bg-grain min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back to Catalogue */}
        <Link
          href="/catalogue"
          className="inline-flex items-center gap-2 font-bebas text-lg tracking-wider text-[#94191D] hover:text-[#241712] mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO FULL CATALOGUE</span>
        </Link>

        {/* Main Product Layout (LEFT: Large Photography Gallery, RIGHT: Specs & Order) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT: Product Photography (Cols 1-7) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative w-full aspect-[4/5] rounded-xl md:rounded-3xl overflow-hidden border-2 md:border-4 border-[#FFF9E8] shadow-2xl bg-[#241712]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
              <div className="absolute top-6 left-6 bg-[#94191D] text-[#FFF9E8] font-bebas text-xl px-4 py-1.5 rounded-full shadow-md">
                ITEM #{product.number}
              </div>
            </div>

            {/* Gallery thumbnails if available */}
            {product.gallery && product.gallery.length > 1 && (
              <div className="grid grid-cols-3 gap-4">
                {product.gallery.map((imgUrl, i) => (
                  <div
                    key={i}
                    className="relative aspect-square rounded-lg md:rounded-2xl overflow-hidden border-2 border-[#FFF9E8] shadow-md"
                  >
                    <Image src={imgUrl} alt="" fill className="object-cover" sizes="(max-width: 1024px) 30vw, 18vw" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Product Details & Direct Order CTA (Cols 8-12) */}
          <div className="lg:col-span-5 bg-[#FFF9E8] rounded-xl md:rounded-3xl p-6 sm:p-10 border border-[#241712]/10 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-jakarta tracking-widest text-[#94191D] font-semibold uppercase">
                <span>{product.categoryLabel} ★ ITEM #{product.number}</span>
                <span className="bg-[#94191D]/10 text-[#94191D] px-3 py-1 rounded-full text-xs font-bebas">
                  FRESH TO ORDER
                </span>
              </div>

              <h1 className="font-bebas text-5xl sm:text-6xl tracking-wide text-[#241712] mt-2 leading-[0.9]">
                {product.name}
              </h1>

              <p className="font-jakarta text-base text-[#241712]/80 mt-6 leading-relaxed">
                {product.description}
              </p>

              {/* Sizes / Options */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mt-8">
                  <span className="block font-jakarta text-xs uppercase tracking-widest text-[#94191D] font-semibold mb-3">
                    AVAILABLE SIZES & PORTIONS
                  </span>
                  <div className="space-y-2">
                    {product.sizes.map((sz, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F5F0D8] border border-[#241712]/10 text-sm font-jakarta"
                      >
                        <span className="font-medium text-[#241712]">{sz}</span>
                        <Check className="w-4 h-4 text-[#94191D]" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Ingredients */}
              {product.ingredients && (
                <div className="mt-8 pt-6 border-t border-[#241712]/10">
                  <span className="block font-jakarta text-xs uppercase tracking-widest text-[#241712]/60 font-semibold mb-2">
                    ARTISAN INGREDIENTS
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.ingredients.map((ing, i) => (
                      <span
                        key={i}
                        className="text-xs font-jakarta bg-[#F5F0D8] text-[#241712] px-3 py-1 rounded-full border border-[#241712]/10"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Baker Lead Time Note */}
              {product.leadTime && (
                <div className="mt-6 p-4 rounded-2xl bg-[#94191D]/5 border border-[#94191D]/15 flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-[#94191D] shrink-0" />
                  <p className="font-jakarta text-xs text-[#94191D] font-semibold">
                    {product.leadTime}. {product.bakerNote}
                  </p>
                </div>
              )}
            </div>

            {/* Direct Order Button */}
            <div className="mt-10 pt-6 border-t border-[#241712]/10 space-y-3">
              <a
                href={defaultWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-[#94191D] text-[#FFF9E8] py-4 rounded-full font-bebas text-2xl tracking-wider hover:bg-[#241712] transition-colors shadow-md"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>ORDER THIS ITEM</span>
                <ArrowUpRight className="w-5 h-5" />
              </a>
              <p className="text-center font-jakarta text-xs text-[#241712]/60">
                Launches pre-filled WhatsApp message directly to the baker.
              </p>
            </div>
          </div>
        </div>

        {/* RELATED PRODUCTS / MORE TO CRAVE */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 pt-16 border-t border-[#241712]/15">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="font-jakarta text-xs uppercase tracking-widest text-[#94191D] font-semibold">
                  HANDPICKED PAIRINGS
                </span>
                <h2 className="font-bebas text-4xl sm:text-5xl tracking-tight text-[#241712] mt-1">
                  MORE TO CRAVE
                </h2>
              </div>
              <Link
                href="/catalogue"
                className="font-bebas text-xl text-[#94191D] hover:underline"
              >
                VIEW ALL →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <Link key={rel.id} href={`/catalogue/${rel.slug}`}>
                  <div className="group bg-[#FFF9E8] rounded-xl md:rounded-2xl p-3 sm:p-4 border border-[#241712]/10 shadow-xs hover:shadow-lg transition-all duration-300">
                    <div className="relative aspect-[4/5] rounded-lg md:rounded-xl overflow-hidden mb-3">
                      <Image
                        src={rel.image}
                        alt={rel.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, 33vw"
                      />
                    </div>
                    <span className="font-jakarta text-xs text-[#94191D] font-semibold">{rel.categoryLabel}</span>
                    <h3 className="font-bebas text-2xl text-[#241712] group-hover:text-[#94191D] transition-colors leading-none mt-1">
                      {rel.name}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
