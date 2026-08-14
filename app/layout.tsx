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
  metadataBase: new URL("https://mophescakery.com"),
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
    "cake maker in Lagos",
    "baker in Lekki",
    "baker in Command",
    "custom cakes Lagos",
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
        url: "/images/heroimage.webp",
        width: 1920,
        height: 1280,
        alt: "Mophe's Cakery Signature Cakes",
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
    image: "/images/heroimage.webp",
    description:
      "Luxury bakery & digital product catalogue offering handcrafted layer cakes, artisan pastries, and dessert boxes.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lagos",
      addressCountry: "NG",
    },
    email: "Emekadorcas11@gmail.com",
    telephone: "+2348078681616",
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
