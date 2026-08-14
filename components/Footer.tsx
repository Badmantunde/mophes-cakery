"use client";

import Link from "next/link";
import { ArrowUpRight, Heart, MapPin, Clock, Phone, Gift, Mail } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import { useCursor } from "@/components/CustomCursor";
import { WHATSAPP_NUMBER, WHATSAPP_DISPLAY, CONTACT_EMAIL } from "@/lib/utils";

export default function Footer() {
  const { setCursorText } = useCursor();

  return (
    <footer className="bg-[#241712] text-[#FFF9E8] pt-20 pb-8 px-4 sm:px-6 lg:px-8 border-t border-[#FFF9E8]/10 bg-grain overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#FFF9E8]/15">
          {/* Brand Info (Cols 1-5) */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-block">
                <span className="font-bebas text-4xl sm:text-5xl tracking-wide text-[#FFF9E8]">
                  MOPHE&apos;S CAKERY
                </span>
              </Link>

              <div className="mt-2 inline-flex items-center gap-2 bg-[#94191D] text-[#FFF9E8] px-3.5 py-1 rounded-full text-xs font-jakarta font-semibold tracking-wider uppercase">
                <Gift className="w-3.5 h-3.5 text-[#C9652C]" />
                <span>EST. SEPT 1, 2022 • 4 YEARS THIS SEPT 1ST</span>
              </div>

              <p className="font-jakarta text-sm text-[#DCCDB3] mt-4 max-w-sm leading-relaxed">
                A permanent digital bakery catalogue & luxury pastry brand. Sculpting celebration layer cakes, small chops platters, and craft zobo elixirs in Lagos.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-[#FFF9E8]/20 text-[#FFF9E8] hover:bg-[#94191D] hover:border-[#94191D] transition-colors"
                aria-label="Instagram"
                onMouseEnter={() => setCursorText("IG")}
                onMouseLeave={() => setCursorText("")}
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-[#FFF9E8]/20 text-[#FFF9E8] hover:bg-[#94191D] hover:border-[#94191D] transition-colors"
                aria-label="WhatsApp Order"
                onMouseEnter={() => setCursorText("ORDER")}
                onMouseLeave={() => setCursorText("")}
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links (Cols 6-8) */}
          <div className="md:col-span-3">
            <span className="block font-jakarta text-xs uppercase tracking-widest text-[#C9652C] font-semibold mb-4">
              NAVIGATION
            </span>
            <ul className="space-y-3 font-bebas text-2xl tracking-wider text-[#FFF9E8]">
              {["HOME", "CATALOGUE", "JOURNAL", "ABOUT", "CONTACT"].map((name) => {
                const href = name === "HOME" ? "/" : `/${name.toLowerCase()}`;
                return (
                  <li key={name}>
                    <Link
                      href={href}
                      className="hover:text-[#C9652C] transition-colors inline-flex items-center gap-1 group"
                    >
                      <span>{name}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#C9652C]" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Location & Hours (Cols 9-12) */}
          <div className="md:col-span-4 space-y-6">
            <span className="block font-jakarta text-xs uppercase tracking-widest text-[#C9652C] font-semibold">
              LOCATION & PICKUP HOURS
            </span>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#C9652C] shrink-0 mt-0.5" />
              <div className="font-jakarta text-sm text-[#DCCDB3]">
                <span className="font-semibold text-[#FFF9E8] block">Studio Kitchen</span>
                Lagos
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#C9652C] shrink-0 mt-0.5" />
              <div className="font-jakarta text-sm text-[#DCCDB3]">
                <span className="font-semibold text-[#FFF9E8] block">WhatsApp</span>
                {WHATSAPP_DISPLAY}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#C9652C] shrink-0 mt-0.5" />
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-jakarta text-sm text-[#DCCDB3] hover:text-[#FFF9E8] transition-colors"
              >
                <span className="font-semibold text-[#FFF9E8] block">Email</span>
                {CONTACT_EMAIL}
              </a>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#C9652C] shrink-0 mt-0.5" />
              <div className="font-jakarta text-sm text-[#DCCDB3]">
                <span className="font-semibold text-[#FFF9E8] block">Bake & Pickup Schedule</span>
                Tuesday – Sunday: 8:00 AM – 6:00 PM
                <br />
                Monday: Closed for Studio Prep
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Metadata & Copyright */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between font-jakarta text-xs text-[#DCCDB3]/70 gap-4">
          <div>© {new Date().getFullYear()} Mophe&apos;s Cakery. Founded Sept 1, 2022. All Rights Reserved.</div>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 fill-[#94191D] text-[#94191D]" />
            <span>for Pastry Lovers</span>
          </div>
        </div>

        {/* Giant Bottom Typography Artwork */}
        <div className="pt-8 text-center select-none pointer-events-none border-t border-[#FFF9E8]/10">
          <h2 className="font-bebas text-[18vw] leading-none tracking-tighter text-[#FFF9E8]/10 uppercase">
            BAKE TODAY
          </h2>
        </div>
      </div>
    </footer>
  );
}
