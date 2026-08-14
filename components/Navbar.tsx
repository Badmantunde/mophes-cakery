"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X, ShoppingBag } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import { useCursor } from "@/components/CustomCursor";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { setCursorText } = useCursor();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const navLinks = [
    { label: "CATALOGUE", href: "/catalogue" },
    { label: "JOURNAL", href: "/journal" },
    { label: "ABOUT", href: "/about" },
    { label: "CONTACT", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#F5F0D8]/90 backdrop-blur-md py-3 sm:py-4 shadow-sm border-b border-[#241712]/10"
            : "bg-transparent py-4 sm:py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* LEFT: Logo Wordmark */}
          <Link
            href="/"
            className="group flex items-center gap-2"
            onMouseEnter={() => setCursorText("HOME")}
            onMouseLeave={() => setCursorText("")}
          >
            <span className="font-bebas text-2xl sm:text-3xl tracking-wider text-[#94191D] group-hover:text-[#241712] transition-colors">
              MOPHE&apos;S CAKERY
            </span>
            <span className="hidden sm:inline-block w-2 h-2 rounded-full bg-[#C9652C]"></span>
          </Link>

          {/* CENTER: Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 bg-[#FFF9E8]/80 backdrop-blur-sm px-6 py-2.5 rounded-full border border-[#241712]/10 shadow-xs">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(`${link.href}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-bebas text-lg tracking-wider transition-colors relative py-1 ${
                    isActive
                      ? "text-[#94191D]"
                      : "text-[#241712] hover:text-[#94191D]"
                  }`}
                  onMouseEnter={() => setCursorText("GO")}
                  onMouseLeave={() => setCursorText("")}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#94191D] rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: Actions (Instagram + Direct WhatsApp Order Button) */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full border border-[#241712]/15 text-[#241712] hover:bg-[#94191D] hover:text-[#FFF9E8] hover:border-[#94191D] transition-all duration-300"
              aria-label="Instagram Page"
              onMouseEnter={() => setCursorText("IG")}
              onMouseLeave={() => setCursorText("")}
            >
              <InstagramIcon className="w-4 h-4" />
            </a>

            <Link
              href="/contact"
              className="flex items-center gap-2 bg-[#94191D] text-[#FFF9E8] px-5 py-2.5 rounded-full font-bebas text-lg tracking-wider hover:bg-[#241712] transition-colors shadow-sm"
              onMouseEnter={() => setCursorText("ORDER")}
              onMouseLeave={() => setCursorText("")}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>ORDER NOW</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2.5 rounded-full bg-[#94191D] text-[#FFF9E8] shadow-sm flex items-center justify-center"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* FULL-SCREEN EDITORIAL MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 90% 10%)" }}
            animate={{
              opacity: 1,
              clipPath: "circle(150% at 90% 10%)",
              transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
            }}
            exit={{
              clipPath: "circle(0% at 90% 10%)",
              transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] },
            }}
            className="fixed inset-0 z-50 bg-[#94191D] text-[#FFF9E8] flex flex-col justify-between p-8 bg-grain"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <span className="font-bebas text-2xl tracking-wider text-[#FFF9E8]">
                MOPHE&apos;S CAKERY
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-3 rounded-full border border-[#FFF9E8]/30 text-[#FFF9E8] hover:bg-[#FFF9E8] hover:text-[#94191D] transition-colors"
                aria-label="Close Mobile Menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Staggered Editorial Navigation Items */}
            <div className="my-auto space-y-6">
              <span className="block font-jakarta text-xs uppercase tracking-widest text-[#DCCDB3]">
                NAVIGATION
              </span>

              <motion.div className="flex flex-col space-y-4">
                {[
                  { label: "HOME", href: "/" },
                  { label: "CATALOGUE", href: "/catalogue" },
                  { label: "JOURNAL", href: "/journal" },
                  { label: "ABOUT THE BAKER", href: "/about" },
                  { label: "CUSTOM ORDERS", href: "/contact" },
                ].map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ x: -40, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.15 + index * 0.1, duration: 0.4 }}
                  >
                    <Link
                      href={item.href}
                      onClick={closeMobileMenu}
                      className="font-bebas text-5xl sm:text-6xl tracking-tight text-[#FFF9E8] hover:text-[#DCCDB3] flex items-center justify-between border-b border-[#FFF9E8]/10 pb-2"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-8 h-8 text-[#DCCDB3]" />
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Decorative Background Accent & Footer */}
            <div>
              <div className="font-bebas text-7xl opacity-10 leading-none select-none pointer-events-none">
                BAKE TODAY
              </div>
              <div className="flex items-center justify-between border-t border-[#FFF9E8]/20 pt-4 text-xs font-jakarta tracking-wider text-[#DCCDB3]">
                <span>LAGOS & BEYOND</span>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 underline"
                >
                  <InstagramIcon className="w-4 h-4" /> @MOPHESCAKERY
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
