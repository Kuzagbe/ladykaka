"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { InteractiveLines } from "@/components/ui/InteractiveLines";

const heroImages = [
  "/hero/IMG_2B2C2CB18B99-1.jpeg",
  "/hero/IMG_8D6A44DCD093-1.jpeg",
  "/hero/IMG_8D6A44DCD093-2.jpeg",
  "/hero/IMG_8D6A44DCD093-3.jpeg",
  "/hero/IMG_BA62C8D130CE-1.jpeg",
  "/hero/IMG_C6E26C2B9633-1.jpeg",
  "/hero/IMG_C6E26C2B9633-2.jpeg",
];

const cards = [
  { id: 1, rotate: -15, y: 0, z: 10, image: heroImages[0] },
  { id: 2, rotate: -10, y: -50, z: 20, image: heroImages[1] },
  { id: 3, rotate: -5, y: -80, z: 30, image: heroImages[2] },
  { id: 4, rotate: 0, y: -100, z: 40, image: heroImages[3] },
  { id: 5, rotate: 5, y: -80, z: 30, image: heroImages[4] },
  { id: 6, rotate: 10, y: -50, z: 20, image: heroImages[5] },
  { id: 7, rotate: 15, y: 0, z: 10, image: heroImages[6] },
];

export function Hero() {
  return (
    <section className="relative h-[120vh] w-full flex flex-col items-center pt-32 bg-black text-white overflow-hidden">
      
      {/* Logo & CTA */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 2.2 }} // Wait for preloader
        className="flex flex-col items-center z-50 relative"
      >
        {/* Stylized Logo Text */}
        <div className="mb-12 relative text-center">
           <h1 className="text-8xl md:text-[12rem] font-serif font-bold leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 select-none"
               style={{ 
                 WebkitTextStroke: "1px rgba(255,255,255,0.8)", 
                 color: "transparent"
               }}>
             LADYKAKA
           </h1>
        </div>

        <button className="px-10 py-4 bg-white text-black rounded-full font-bold text-xs tracking-[0.3em] hover:scale-105 transition-transform uppercase cursor-hover">
          View Portfolio
        </button>
      </motion.div>

      {/* Fan of Images */}
      <div 
        className="absolute bottom-0 w-full h-[60vh] flex items-end justify-center"
      >
        <div className="relative w-full max-w-[1400px] h-full flex items-end justify-center">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              // Initial state: all cards at center bottom (y: 800) and no rotation, no margin spread
              initial={{ 
                y: 800, 
                rotate: 0, 
                x: "-50%",
                marginLeft: "0px" 
              }}
              // Animate to: spread out position with rotation and calculated margin
              animate={{ 
                y: card.y, 
                rotate: card.rotate,
                x: `calc(-50% + ${(index - 3)} * var(--spread, 16vw))`
              }}
              transition={{ 
                duration: 1.5, 
                delay: 2.5 + (index * 0.1), // Delay to let them appear stacked first? Or just spread as they rise?
                ease: [0.22, 1, 0.36, 1] 
              }}
              className="absolute bottom-[0px] md:bottom-[40px] w-[300px] md:w-[500px] h-[450px] md:h-[650px] rounded-2xl overflow-hidden shadow-2xl border border-white/10 origin-bottom"
              style={{
                zIndex: card.z,
                left: '50%',
              }}
            >
              <div className="w-full h-full relative group">
                {/* Image */}
                <Image
                  src={card.image}
                  alt={`Hero image ${card.id}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 300px, 500px"
                  priority={card.id <= 3}
                />
                
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                
                {/* Gold Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#D4AF37]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

       {/* Helper for the variable spread */}
       <style jsx global>{`
        :root {
          --spread: 16vw;
        }
        @media (min-width: 768px) {
          :root {
            --spread: 14vw;
          }
        }
      `}</style>

      {/* Interactive Lines */}
      <InteractiveLines />

      {/* Background Gradient Overlay - Reduced height to not obscure cards */}
      <div className="absolute inset-0 pointer-events-none z-40 bg-gradient-to-t from-black via-transparent to-transparent h-32 bottom-0" />
      <div className="absolute inset-0 pointer-events-none z-0" style={{ background: 'radial-gradient(circle at center 30%, rgba(212,175,55,0.05) 0%, rgba(0,0,0,1) 80%)' }} />
    </section>
  );
}
