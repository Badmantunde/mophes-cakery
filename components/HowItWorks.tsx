"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useCursor } from "@/components/CustomCursor";

export default function HowItWorks() {
  const { setCursorText } = useCursor();

  const steps = [
    {
      num: "01",
      title: "BROWSE CATALOGUE",
      desc: "Explore our permanent digital bakery archive. Filter by cakes, pastries, or dessert boxes without needing an Instagram account.",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=85",
    },
    {
      num: "02",
      title: "CHOOSE YOUR CRAVING",
      desc: "Click any item to view flavor profiles, ingredients, allergen information, size options, and lead times.",
      image:
        "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=85",
    },
    {
      num: "03",
      title: "ORDER DIRECTLY",
      desc: "Hit 'ORDER NOW' to send your exact pre-filled order selection straight to Mophe on WhatsApp for instant confirmation.",
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=85",
    },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FFF9E8] bg-grain border-t border-[#241712]/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="font-jakarta text-xs uppercase tracking-widest text-[#94191D] font-semibold">
            SIMPLE 3-STEP PROCESS
          </span>
          <h2 className="font-bebas text-5xl sm:text-6xl tracking-tight text-[#241712] mt-1">
            HOW TO ORDER
          </h2>
          <p className="font-jakarta text-sm text-[#241712]/70 mt-2">
            No endless DM back-and-forth required. Browse, select, and lock in your order date in minutes.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group bg-[#F5F0D8] rounded-[2rem] p-6 border border-[#241712]/10 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between"
              onMouseEnter={() => setCursorText("STEP")}
              onMouseLeave={() => setCursorText("")}
            >
              <div>
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-3 left-3 bg-[#94191D] text-[#FFF9E8] px-3 py-1 rounded-full font-bebas text-lg shadow-xs">
                    STEP {step.num}
                  </div>
                </div>

                <h3 className="font-bebas text-3xl tracking-wide text-[#241712] group-hover:text-[#94191D] transition-colors">
                  {step.title}
                </h3>

                <p className="font-jakarta text-xs sm:text-sm text-[#241712]/75 mt-2 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#241712]/10 flex items-center justify-between font-bebas text-sm text-[#94191D]">
                <span>FAST & SEAMLESS</span>
                <span className="text-[#C9652C]">★</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
