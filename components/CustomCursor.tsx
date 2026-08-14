"use client";

import { useEffect, useState, createContext, useContext, ReactNode, useSyncExternalStore } from "react";
import { motion } from "framer-motion";

interface CursorContextType {
  cursorText: string;
  setCursorText: (text: string) => void;
  cursorVariant: "default" | "hover" | "product";
  setCursorVariant: (variant: "default" | "hover" | "product") => void;
}

const CursorContext = createContext<CursorContextType>({
  cursorText: "",
  setCursorText: () => {},
  cursorVariant: "default",
  setCursorVariant: () => {},
});

export const useCursor = () => useContext(CursorContext);

function subscribeToPointerChanges(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia("(pointer: coarse)");
  mediaQuery.addEventListener("change", onStoreChange);
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

function getIsTouchDevice() {
  return window.matchMedia("(pointer: coarse)").matches;
}

function getServerIsTouchDevice() {
  return true;
}

export function CursorProvider({ children }: { children: ReactNode }) {
  const [cursorText, setCursorText] = useState("");
  const [cursorVariant, setCursorVariant] = useState<"default" | "hover" | "product">("default");

  return (
    <CursorContext.Provider value={{ cursorText, setCursorText, cursorVariant, setCursorVariant }}>
      {children}
      <CustomCursor />
    </CursorContext.Provider>
  );
}

function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const isTouch = useSyncExternalStore(subscribeToPointerChanges, getIsTouchDevice, getServerIsTouchDevice);
  const { cursorText, cursorVariant } = useCursor();

  useEffect(() => {
    if (isTouch) return;

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", updateMousePosition);
    document.body.addEventListener("mouseleave", handleMouseLeave);
    document.body.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
      document.body.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isTouch]);

  if (isTouch || !isVisible) return null;

  const isExpanded = !!cursorText || cursorVariant !== "default";

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-50 flex items-center justify-center rounded-full bg-[#94191D] text-[#FFF9E8] shadow-lg backdrop-blur-sm"
      animate={{
        x: mousePosition.x - (isExpanded ? 36 : 8),
        y: mousePosition.y - (isExpanded ? 36 : 8),
        width: isExpanded ? 72 : 16,
        height: isExpanded ? 72 : 16,
      }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 28,
        mass: 0.2,
      }}
    >
      {cursorText && (
        <span className="font-bebas text-xs tracking-wider uppercase text-center px-1">
          {cursorText}
        </span>
      )}
    </motion.div>
  );
}
