"use client";

import { motion } from "framer-motion";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import Image from "next/image";

const stats = [
  { label: "Photos Captured", value: "+5000" },
  { label: "Projects Completed", value: "+200" },
  { label: "Happy Clients", value: "+100" },
];

export function AboutPage() {
  return (
    <main className="bg-black text-white min-h-screen">
      {/* Hero Section with Text Hover Effect */}
      <div className="h-[40rem] flex items-center justify-center bg-black">
        <TextHoverEffect text="ABOUT" />
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-16">
        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-32 text-center"
        >
          <p className="text-2xl md:text-3xl text-gray-400 font-sans max-w-3xl mx-auto leading-relaxed">
            Capturing moments through photography, one frame at a time.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="mb-32">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-serif font-light mb-12"
          >
            Every photograph tells a story,<br />
            <span className="font-normal">every moment deserves to be captured.</span>
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <p className="text-lg text-gray-400 font-sans leading-relaxed mb-6">
                As a photographer, I specialize in capturing authentic moments and emotions. Whether it's a wedding, portrait session, or commercial project, I approach each shoot with an artistic eye and attention to detail, creating images that resonate and endure.
              </p>
              <p className="text-lg text-gray-400 font-sans leading-relaxed">
                My work spans multiple genres including portrait photography, event coverage, documentary storytelling, and fashion editorial. Each project is an opportunity to tell a unique story through the lens, preserving memories and celebrating the beauty in everyday moments.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden"
            >
              <Image
                src="/about/IMG_2B2C2CB18B99-1.jpeg"
                alt="Ladykaka"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/20 to-transparent" />
            </motion.div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="text-6xl md:text-7xl font-serif font-light mb-4 text-[#D4AF37]">
                {stat.value}
              </div>
              <div className="text-xl font-medium mb-4">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Philosophy Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gray-900 rounded-3xl p-12 md:p-24 mb-32"
        >
          <h3 className="text-4xl md:text-5xl font-serif font-medium mb-8">
            My Approach
          </h3>
          <p className="text-lg text-gray-400 font-sans leading-relaxed max-w-3xl">
            Photography is more than just taking pictures—it's about seeing the world differently, finding beauty in the ordinary, and preserving moments that matter. I believe in building genuine connections with my subjects, creating a comfortable environment where authentic emotions can shine through. Every session is a collaboration, and every image is a piece of art that tells your unique story.
          </p>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-3xl md:text-4xl font-serif font-light mb-8">
            Ready to create something beautiful together?
          </h3>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-10 py-4 bg-white text-black rounded-full font-bold text-sm tracking-wider uppercase hover:bg-gray-200 transition-colors cursor-hover"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </main>
  );
}

