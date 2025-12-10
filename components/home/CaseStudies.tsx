"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { ScrollLines } from "@/components/ui/ScrollLines";

const projects = [
  {
    title: "Portrait Series",
    description: "A collection of intimate portraits exploring human emotion and connection. Each photograph captures a unique moment, revealing the authentic character and story of the subject through natural light and careful composition.",
    image: "/case-studies/IMG_2B2C2CB18B99-1.jpeg",
  },
  {
    title: "Wedding Photography",
    description: "Capturing the magic of wedding celebrations, from the quiet moments of preparation to the joy of the reception. Every detail preserved with artistic vision and emotional depth, creating timeless memories for couples.",
    image: "/case-studies/IMG_8D6A44DCD093-1.jpeg",
  },
  {
    title: "Street Photography",
    description: "Documenting the rhythm of urban life through candid street photography. Capturing fleeting moments, expressions, and the poetry of everyday scenes in cities around the world.",
    image: "/case-studies/IMG_8D6A44DCD093-2.jpeg",
  },
  {
    title: "Fashion Editorial",
    description: "Editorial photography that blends fashion with artistic storytelling. Creating visually striking images that showcase style, mood, and narrative through creative direction and masterful lighting.",
    image: "/case-studies/IMG_8D6A44DCD093-3.jpeg",
  },
];

function CaseStudyCard({ project, index }: { project: typeof projects[0], index: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Parallax scroll effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Smooth zoom effect: Image scales up slightly as user scrolls down
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.35]); 
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.6, 1, 1, 0.6]); // "Blinking" fade in/out effect on scroll
  
  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      style={{ opacity }}
      transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }} // Fluid ease
      className="relative w-full h-[600px] md:h-[840px] rounded-2xl overflow-hidden group border border-white/10"
    >
      {/* Background Image with Parallax Zoom */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div style={{ scale }} className="w-full h-full relative">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
        </motion.div>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500" />
        {/* Gold overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#D4AF37]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
      </div>

      {/* Floating Card */}
      <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 max-w-[352px] bg-white/95 backdrop-blur-md text-black p-6 md:p-8 rounded-lg shadow-2xl z-10 border border-white/20">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl md:text-4xl font-serif font-medium leading-tight">
            {project.title.split(' ').slice(0, 2).join(' ')}<br/>
            {project.title.split(' ').slice(2).join(' ')}
          </h3>
          <div className="w-2.5 h-2.5 bg-[#D4AF37] rounded-full mt-2 shrink-0" />
        </div>
        <p className="text-sm font-sans text-gray-800 leading-relaxed opacity-90">
          {project.description}
        </p>
      </div>
    </motion.div>
  );
}

export function CaseStudies() {
  return (
    <section className="py-24 bg-black text-white relative overflow-hidden">
      <ScrollLines />
      <div className="max-w-[1728px] mx-auto px-6 relative z-10">
        <div className="flex flex-col gap-10">
          {projects.map((project, index) => (
            <CaseStudyCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
