"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";

interface MarqueeProps {
  items?: string[];
  speed?: number;
  bgColor?: string;
  textColor?: string;
}

export default function Marquee({
  items = [
    "BAKE TODAY",
    "FRESH EVERY DAY",
    "MADE WITH LOVE",
    "ARTISAN CAKES",
    "VIENNOISERIE",
    "SWEET THINGS",
    "CUSTOM ORDERS",
  ],
  speed = 40,
  bgColor = "bg-[#94191D]",
  textColor = "text-[#FFF9E8]",
}: MarqueeProps) {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (!marqueeRef.current) return;

    const el = marqueeRef.current;
    const width = el.scrollWidth / 2;

    tweenRef.current = gsap.to(el, {
      x: `-=${width}`,
      ease: "none",
      duration: speed,
      repeat: -1,
    });

    return () => {
      tweenRef.current?.kill();
    };
  }, [speed]);

  const handleMouseEnter = () => {
    if (tweenRef.current) gsap.to(tweenRef.current, { timeScale: 0.3, duration: 0.5 });
  };

  const handleMouseLeave = () => {
    if (tweenRef.current) gsap.to(tweenRef.current, { timeScale: 1, duration: 0.5 });
  };

  // Create doubled list for seamless infinite marquee loop
  const marqueeItems = [...items, ...items, ...items, ...items];

  return (
    <section
      className={`relative w-full overflow-hidden py-4 border-y border-[#FFF9E8]/10 select-none ${bgColor} bg-grain`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div ref={marqueeRef} className="flex whitespace-nowrap gap-8 items-center w-max">
        {marqueeItems.map((text, i) => (
          <div key={i} className="flex items-center gap-8">
            <span className={`font-bebas text-2xl sm:text-3xl md:text-4xl tracking-widest uppercase ${textColor}`}>
              {text}
            </span>
            <span className="text-[#C9652C] font-bebas text-2xl sm:text-3xl">★</span>
          </div>
        ))}
      </div>
    </section>
  );
}
