"use client";

import { motion } from "framer-motion";
import { AnimatedLines } from "@/components/ui/AnimatedLines";

const stats = [
  { label: "Photos Captured", value: "+5000" },
  { label: "Projects Completed", value: "+200" },
  { label: "Happy Clients", value: "+100" },
];

export function About() {
  return (
    <section id="about" className="py-32 bg-black text-white relative overflow-hidden">
      <AnimatedLines />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-32">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl lg:text-8xl font-light mb-12 text-center"
          >
            Capturing moments through <br />
            <span className="font-normal">photography</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className="text-6xl md:text-7xl font-light mb-4">{stat.value}</div>
                <div className="text-xl font-medium mb-4">{stat.label}</div>
                <p className="text-sm text-gray-400 max-w-xs mx-auto">
                  {index === 0 && "Every frame tells a story. From intimate portraits to grand events, each photograph captures a unique moment in time."}
                  {index === 1 && "Specializing in portrait, event, and documentary photography, bringing visions to life through the art of light and composition."}
                  {index === 2 && "Dedicated to creating timeless images that preserve memories and celebrate the beauty in everyday moments."}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Commitment Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-black border border-white/10 rounded-3xl p-12 md:p-24 relative overflow-hidden"
        >
          <div className="max-w-4xl mx-auto">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif font-light mb-8 leading-tight text-center"
            >
              Every photograph tells a story,<br />
              <span className="font-normal text-[#D4AF37]">every moment deserves to be captured.</span>
            </motion.h3>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-lg md:text-xl text-gray-400 leading-relaxed mb-12 text-center max-w-3xl mx-auto font-sans"
            >
              As a photographer, I specialize in capturing authentic moments and emotions. Whether it's a wedding, portrait session, or commercial project, I approach each shoot with an artistic eye and attention to detail, creating images that resonate and endure.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex justify-center"
            >
              <button className="px-10 py-5 bg-white text-black rounded-full font-bold uppercase text-sm tracking-[0.2em] hover:bg-[#D4AF37] hover:text-black transition-all duration-300 cursor-hover">
                Book a Session
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
