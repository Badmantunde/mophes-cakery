"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Heart, MessageCircle } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import { useCursor } from "@/components/CustomCursor";

export default function InstagramSection() {
  const { setCursorText } = useCursor();

  const posts = [
    {
      image: "https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=600&q=85",
      likes: "1.2k",
      comments: "84",
    },
    {
      image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=600&q=85",
      likes: "2.4k",
      comments: "142",
    },
    {
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=85",
      likes: "980",
      comments: "56",
    },
    {
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=85",
      likes: "3.1k",
      comments: "210",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F5F0D8] bg-grain overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 border-b border-[#241712]/15 pb-6">
          <div>
            <span className="font-jakarta text-xs uppercase tracking-widest text-[#94191D] font-semibold">
              SOCIAL FEED & BEHIND THE SCENES
            </span>
            <h2 className="font-bebas text-5xl sm:text-6xl tracking-tight text-[#241712] mt-1">
              FOLLOW THE BAKER
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 sm:mt-0 inline-flex items-center gap-2 bg-[#94191D] text-[#FFF9E8] px-6 py-3 rounded-full font-bebas text-lg tracking-wider hover:bg-[#241712] transition-colors shadow-sm w-fit"
            onMouseEnter={() => setCursorText("IG")}
            onMouseLeave={() => setCursorText("")}
          >
            <InstagramIcon className="w-5 h-5" />
            <span>@MOPHESCAKERY ON INSTAGRAM</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* 4 Instagram Style Posts Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {posts.map((post, idx) => (
            <motion.a
              key={idx}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-[#241712] shadow-sm"
              onMouseEnter={() => setCursorText("IG")}
              onMouseLeave={() => setCursorText("")}
            >
              <Image
                src={post.image}
                alt="Instagram post preview"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-60"
                sizes="(max-width: 768px) 50vw, 25vw"
              />

              {/* Hover Stats Overlay */}
              <div className="absolute inset-0 bg-[#94191D]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 text-[#FFF9E8] font-jakarta font-semibold">
                <div className="flex items-center gap-1.5">
                  <Heart className="w-5 h-5 fill-current" />
                  <span>{post.likes}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>{post.comments}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
