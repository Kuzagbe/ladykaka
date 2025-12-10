"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function ScrollLines() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const line1X = useTransform(scrollYProgress, [0, 1], ["-100%", "100%"]);
  const line2X = useTransform(scrollYProgress, [0, 1], ["100%", "-100%"]);
  const line3Y = useTransform(scrollYProgress, [0, 1], ["-100%", "100%"]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Horizontal scrolling lines */}
      <motion.div
        style={{ x: line1X }}
        className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent"
      />
      <motion.div
        style={{ x: line2X }}
        className="absolute top-2/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />

      {/* Vertical scrolling line */}
      <motion.div
        style={{ y: line3Y }}
        className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-[#D4AF37]/30 to-transparent"
      />
    </div>
  );
}

