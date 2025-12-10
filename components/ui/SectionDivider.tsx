"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function SectionDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <div ref={ref} className="relative w-full h-32 overflow-hidden">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1200 200"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M 0,100 Q 300,50 600,100 T 1200,100"
          stroke="#D4AF37"
          strokeWidth="2"
          fill="none"
          strokeOpacity={0.3}
          style={{
            pathLength,
            opacity,
          }}
        />
        <motion.path
          d="M 0,100 Q 300,150 600,100 T 1200,100"
          stroke="#D4AF37"
          strokeWidth="1"
          fill="none"
          strokeOpacity={0.2}
          style={{
            pathLength,
            opacity,
          }}
        />
      </svg>
      
      {/* Animated gradient line */}
      <motion.div
        style={{ opacity }}
        className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent"
      />
    </div>
  );
}

