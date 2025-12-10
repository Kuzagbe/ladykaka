"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const processes = [
  {
    number: "01.",
    title: "Storytelling",
    description: "Helping our clients articulate their audience's frustrations and position their brand messages as solutions.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2000&auto=format&fit=crop",
  },
  {
    number: "02.",
    title: "User Experience",
    description: "Leveraging cutting-edge technology to deliver superior quality in all forms of content, whether visual or graphic, to increase user engagement.",
    image: "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?q=80&w=2000&auto=format&fit=crop",
  },
  {
    number: "03.",
    title: "Branding Compliance",
    description: "Following our clients' creative guidelines, ensuring all content—from visual design to communication tone.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop",
  },
];

function ProcessCard({ process, index }: { process: typeof processes[0], index: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.7, 1, 1, 0.7]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      style={{ opacity }}
      transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative w-full min-h-[600px] md:min-h-[720px] p-4 rounded-2xl overflow-hidden group cursor-hover"
    >
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden rounded-2xl">
        <motion.div style={{ scale }} className="w-full h-full relative">
          <Image
            src={process.image}
            alt={process.title}
            fill
            className="object-cover"
          />
        </motion.div>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
        {/* Gold overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#D4AF37]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex flex-col justify-between p-6 md:p-8 max-w-[807px]">
        {/* Number */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-5xl font-serif font-medium text-white mb-auto"
        >
          {process.number}
        </motion.div>

        {/* Title and Description */}
        <div className="space-y-4">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-3xl md:text-5xl font-serif font-medium text-white leading-tight"
          >
            {process.title}
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-sm md:text-base font-sans text-white/90 leading-relaxed max-w-2xl"
          >
            {process.description}
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}

export function Process() {
  return (
    <section className="py-32 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-serif font-light mb-24"
        >
          Our process
        </motion.h2>

        <div className="flex flex-col gap-24 md:gap-[360px]">
          {processes.map((process, index) => (
            <ProcessCard key={process.number} process={process} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
