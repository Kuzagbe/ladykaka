"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedLines } from "@/components/ui/AnimatedLines";

export function Contact() {
  return (
    <section id="contact" className="relative py-32 bg-black text-white overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-[#0a0a0a]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.05),transparent_70%)]" />
      
      <AnimatedLines />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-block">
              <span className="text-sm uppercase tracking-[0.3em] text-[#D4AF37] font-medium font-sans">
                Let's Work Together
              </span>
            </div>
            
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-light leading-tight">
              Ready to create beautiful,<br />
              <span className="font-normal text-[#D4AF37]">timeless photographs?</span>
            </h2>
            
            <p className="text-xl text-gray-400 font-sans leading-relaxed max-w-lg">
              Whether you're planning a wedding, need professional portraits, or have a commercial project in mind, let's discuss how we can bring your vision to life.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center px-10 py-5 bg-white text-black rounded-full font-bold text-sm tracking-[0.2em] uppercase hover:bg-[#D4AF37] hover:text-black transition-all duration-300 cursor-hover"
              >
                Book a Session
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                href="/work"
                className="group inline-flex items-center justify-center px-10 py-5 border-2 border-white/20 text-white rounded-full font-bold text-sm tracking-[0.2em] uppercase hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all duration-300 cursor-hover"
              >
                View Portfolio
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* Right Side - Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[500px] lg:h-[600px]"
          >
            {/* Decorative Grid Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="h-full w-full" style={{
                backgroundImage: `
                  linear-gradient(rgba(212,175,55,0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(212,175,55,0.1) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px'
              }} />
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-20 right-20 w-32 h-32 border border-[#D4AF37]/30 rounded-full"
            />
            <motion.div
              animate={{
                y: [0, 20, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute bottom-32 left-16 w-24 h-24 border border-[#D4AF37]/20 rounded-full"
            />
            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-[#D4AF37]/10 rounded-full"
            />

            {/* Center Content */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#D4AF37]/20 to-transparent border border-[#D4AF37]/30 flex items-center justify-center">
                  <span className="text-4xl">📸</span>
                </div>
                <p className="text-sm uppercase tracking-[0.3em] text-gray-500 font-sans">
                  Let's Create Something Beautiful
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Accent Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-24 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
        />
      </div>
    </section>
  );
}
