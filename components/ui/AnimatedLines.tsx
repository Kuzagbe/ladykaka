"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function AnimatedLines() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Horizontal Lines */}
      <motion.div
        style={{ opacity }}
        className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent"
      />
      <motion.div
        style={{ opacity }}
        className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
      <motion.div
        style={{ opacity }}
        className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent"
      />

      {/* Vertical Lines */}
      <motion.div
        style={{ opacity }}
        className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-white/10 to-transparent"
      />
      <motion.div
        style={{ opacity }}
        className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-[#D4AF37]/20 to-transparent"
      />
      <motion.div
        style={{ opacity }}
        className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-white/10 to-transparent"
      />

      {/* Animated SVG Path */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <motion.path
          d="M 0,50 Q 25,20 50,50 T 100,50"
          stroke="#D4AF37"
          strokeWidth="0.5"
          fill="none"
          strokeOpacity={0.3}
          style={{
            pathLength,
            opacity,
          }}
        />
      </svg>
    </div>
  );
}

