"use client";

import { motion } from "framer-motion";
import { AnimatedLines } from "@/components/ui/AnimatedLines";

export function Testimonials() {
  return (
    <section className="py-32 bg-black text-white relative overflow-hidden">
      <AnimatedLines />
      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed mb-12">
            "Working with Ladykaka Photos was an absolute dream. The attention to detail, the way every moment was captured with such artistry and emotion - our wedding photos are more beautiful than we could have imagined. Every time we look at them, we're transported back to that perfect day. Truly exceptional work."
          </p>
          
          <div className="flex flex-col items-center gap-4">
             <div className="w-20 h-20 bg-gray-800 rounded-2xl overflow-hidden relative">
                {/* Image placeholder */}
             </div>
             <div className="text-center">
               <h4 className="text-lg font-medium">Sarah & Michael</h4>
               <p className="text-white/60">Wedding Clients</p>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

