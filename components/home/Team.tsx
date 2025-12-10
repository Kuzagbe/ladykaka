"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import {
  DraggableCardBody,
  DraggableCardContainer,
} from "@/components/ui/draggable-card";
import { ScrollLines } from "@/components/ui/ScrollLines";

const items = [
  {
    title: "Photo 1",
    image: "/team/IMG_45B5D7961232-1.jpeg",
    className: "absolute top-10 left-[20%] rotate-[-5deg]",
  },
  {
    title: "Photo 2",
    image: "/team/IMG_4FEBBD9A1E45-1.jpeg",
    className: "absolute top-40 left-[25%] rotate-[-7deg]",
  },
  {
    title: "Photo 3",
    image: "/team/IMG_4FEBBD9A1E45-2.jpeg",
    className: "absolute top-5 left-[40%] rotate-[8deg]",
  },
  {
    title: "Photo 4",
    image: "/team/IMG_D6B15347112A-1.jpeg",
    className: "absolute top-32 left-[55%] rotate-[10deg]",
  },
  {
    title: "Photo 5",
    image: "/team/IMG_D6B15347112A-2.jpeg",
    className: "absolute top-20 right-[35%] rotate-[2deg]",
  },
  {
    title: "Photo 6",
    image: "/team/IMG_D7C1E0B113F6-1.jpeg",
    className: "absolute top-24 left-[45%] rotate-[-7deg]",
  },
  {
    title: "Photo 7",
    image: "/team/IMG_D7C1E0B113F6-2.jpeg",
    className: "absolute top-8 left-[30%] rotate-[4deg]",
  },
  {
    title: "Photo 8",
    image: "/team/IMG_D6B15347112A-3.jpeg",
    className: "absolute top-50 left-[15%] rotate-[-3deg]",
  },
  {
    title: "Photo 9",
    image: "/team/IMG_D6B15347112A-4.jpeg",
    className: "absolute top-60 right-[25%] rotate-[6deg]",
  },
  {
    title: "Photo 10",
    image: "/team/IMG_45B5D7961232-1 2.jpeg",
    className: "absolute top-35 right-[15%] rotate-[-8deg]",
  },
];

function TeamCard() {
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
      className="relative w-full min-h-[600px] md:min-h-[840px] rounded-2xl overflow-hidden bg-black border border-white/10"
    >
      {/* Draggable Cards Container */}
      <DraggableCardContainer className="relative w-full h-full min-h-[600px] md:min-h-[840px] flex items-center justify-center overflow-clip">
        <p className="absolute top-1/2 mx-auto max-w-sm -translate-y-3/4 text-center text-2xl md:text-4xl font-serif font-black text-neutral-400 z-0">
          Capturing moments, one frame at a time.
        </p>
        {items.map((item, index) => (
          <DraggableCardBody key={index} className={item.className}>
            <Image
              src={item.image}
              alt={item.title}
              width={320}
              height={320}
              className="pointer-events-none relative z-10 h-80 w-80 object-cover rounded-md"
            />
            <h3 className="mt-4 text-center text-2xl font-serif font-bold text-neutral-700 dark:text-neutral-300">
              {item.title}
            </h3>
          </DraggableCardBody>
        ))}
      </DraggableCardContainer>
    </motion.div>
  );
}

export function Team() {
  return (
    <section className="py-24 bg-black text-white relative overflow-hidden">
      <ScrollLines />
      <div className="max-w-[1728px] mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-serif font-light mb-12"
        >
          Meet Ladykaka
        </motion.h2>
        
        <TeamCard />
      </div>
    </section>
  );
}
