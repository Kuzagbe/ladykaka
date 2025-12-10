"use client";

import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export function BorderBeam({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      return () => container.removeEventListener("mousemove", handleMouseMove);
    }
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div className="absolute inset-0 rounded-lg border border-white/10" />
      <motion.div
        className="absolute inset-0 rounded-lg"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(212,175,55,0.15), transparent 40%)`,
        }}
      />
      <motion.div
        className="absolute inset-0 rounded-lg border border-[#D4AF37]/20"
        style={{
          maskImage: `radial-gradient(300px circle at ${mousePosition.x}px ${mousePosition.y}px, white, transparent)`,
          WebkitMaskImage: `radial-gradient(300px circle at ${mousePosition.x}px ${mousePosition.y}px, white, transparent)`,
        }}
      />
    </div>
  );
}

