"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          initial={{ clipPath: "inset(0 0 0 0)" }}
          exit={{ 
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.8, ease: [0.87, 0, 0.13, 1] } 
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black text-white"
        >
          <div className="flex flex-col items-center">
            {/* Logo Scale */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="mb-8"
            >
              <h1 className="text-6xl md:text-8xl font-serif font-bold tracking-tighter">
                LADYKAKA
              </h1>
            </motion.div>

            {/* Masked Tagline */}
            <div className="overflow-hidden mb-12 h-8">
              <motion.p
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                className="text-[#D4AF37] uppercase tracking-[0.3em] text-sm font-medium"
              >
                Photography Portfolio
              </motion.p>
            </div>

            {/* Progress Line */}
            <div className="w-64 h-[1px] bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="h-full bg-[#D4AF37]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

