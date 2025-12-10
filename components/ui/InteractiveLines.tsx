"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function InteractiveLines() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const relativeX = e.clientX - rect.left;
        const relativeY = e.clientY - rect.top;
        
        // Only update if mouse is within container bounds
        if (relativeX >= 0 && relativeX <= rect.width && relativeY >= 0 && relativeY <= rect.height) {
          mouseX.set(relativeX);
          mouseY.set(relativeY);
          setMousePosition({
            x: relativeX,
            y: relativeY,
          });
        }
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Horizontal line following cursor */}
      <motion.div
        style={{
          x: 0,
          y: y,
          width: "100%",
        }}
        className="absolute h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent"
      />

      {/* Vertical line following cursor */}
      <motion.div
        style={{
          x: x,
          y: 0,
          height: "100%",
        }}
        className="absolute w-px bg-gradient-to-b from-transparent via-[#D4AF37]/40 to-transparent"
      />

      {/* Spotlight effect at cursor */}
      <motion.div
        style={{
          x: x,
          y: y,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className="absolute w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-3xl"
      />
    </div>
  );
}

