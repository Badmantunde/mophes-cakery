import type { Metadata } from "next";
import { Bebas_Neue, Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

import SmoothScroll from "@/components/SmoothScroll";
import { CursorProvider } from "@/components/CustomCursor";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Mophe's Cakery | Luxury Bakery & Digital Product Catalogue",
  description:
    "Explore the official digital catalogue for Mophe's Cakery. Handcrafted celebration cakes, 72-hour laminated pastries, and artisan dessert boxes baked fresh daily in Lagos.",
  keywords: [
    "bakery",
    "custom cakes",
    "pastry catalogue",
    "croissants",
    "red velvet cake",
    "Lagos bakery",
    "Mophe Cakery",
  ],
  openGraph: {
    title: "Mophe's Cakery | Luxury Bakery & Digital Product Catalogue",
    description:
      "Permanent digital product catalogue and luxury bakery brand. Handcrafted layer cakes and artisan pastries.",
    url: "https://mophescakery.com",
    siteName: "Mophe's Cakery",
    images: [
      {
        url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=85",
        width: 1200,
        height: 630,
        alt: "Mophe's Cakery Signature Cake",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: "Mophe's Cakery",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=85",
    description:
      "Luxury bakery & digital product catalogue offering handcrafted layer cakes, artisan pastries, and dessert boxes.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Victoria Island",
      addressRegion: "Lagos",
      addressCountry: "NG",
    },
    openingHours: "Tu-Su 08:00-18:00",
    priceRange: "$$",
  };

  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${plusJakartaSans.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F5F0D8] text-[#241712]">
        <SmoothScroll>
          <CursorProvider>
            <Loader />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </CursorProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
