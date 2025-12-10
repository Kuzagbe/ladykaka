"use client";

import { motion } from "framer-motion";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import { useState } from "react";

const allProjects = [
  {
    category: "Portrait",
    title: "Urban Portraits",
    src: "/portfolio/portrait/IMG_2B2C2CB18B99-1.jpeg",
    content: (
      <div className="bg-[#F5F5F7] dark:bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4">
        <p className="text-neutral-600 dark:text-neutral-400 text-base md:text-2xl font-sans max-w-3xl mx-auto">
          <span className="font-bold text-neutral-700 dark:text-neutral-200">
            Urban Stories.
          </span>{" "}
          A collection of intimate portraits capturing the essence of city life, exploring the connection between people and their urban environment through natural light and authentic moments.
        </p>
      </div>
    ),
  },
  {
    category: "Events",
    title: "Wedding Celebration",
    src: "/portfolio/events/IMG_2B2C2CB18B99-1.jpeg",
    content: (
      <div className="bg-[#F5F5F7] dark:bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4">
        <p className="text-neutral-600 dark:text-neutral-400 text-base md:text-2xl font-sans max-w-3xl mx-auto">
          <span className="font-bold text-neutral-700 dark:text-neutral-200">
            Timeless Moments.
          </span>{" "}
          Capturing the joy, emotion, and celebration of a wedding day. Every detail, from the first look to the last dance, preserved in beautiful, candid photographs.
        </p>
      </div>
    ),
  },
  {
    category: "Documentary",
    title: "Street Life",
    src: "/portfolio/documentary/IMG_2B2C2CB18B99-1.jpeg",
    content: (
      <div className="bg-[#F5F5F7] dark:bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4">
        <p className="text-neutral-600 dark:text-neutral-400 text-base md:text-2xl font-sans max-w-3xl mx-auto">
          <span className="font-bold text-neutral-700 dark:text-neutral-200">
            Real Stories.
          </span>{" "}
          A documentary series exploring the vibrant street culture and daily life in urban environments, capturing authentic moments and the human experience.
        </p>
      </div>
    ),
  },
  {
    category: "Fashion",
    title: "Editorial Series",
    src: "/portfolio/fashion/IMG_2B2C2CB18B99-1.jpeg",
    content: (
      <div className="bg-[#F5F5F7] dark:bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4">
        <p className="text-neutral-600 dark:text-neutral-400 text-base md:text-2xl font-sans max-w-3xl mx-auto">
          <span className="font-bold text-neutral-700 dark:text-neutral-200">
            Style & Elegance.
          </span>{" "}
          A fashion editorial series showcasing contemporary style through creative composition, dramatic lighting, and artistic vision.
        </p>
      </div>
    ),
  },
  {
    category: "Nature",
    title: "Landscape Dreams",
    src: "/portfolio/nature/IMG_2B2C2CB18B99-1.jpeg",
    content: (
      <div className="bg-[#F5F5F7] dark:bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4">
        <p className="text-neutral-600 dark:text-neutral-400 text-base md:text-2xl font-sans max-w-3xl mx-auto">
          <span className="font-bold text-neutral-700 dark:text-neutral-200">
            Natural Beauty.
          </span>{" "}
          Landscape photography capturing the breathtaking beauty of nature, from mountain peaks to serene coastlines, in golden hour light.
        </p>
      </div>
    ),
  },
  {
    category: "Portrait",
    title: "Black & White",
    src: "/portfolio/portrait/IMG_8D6A44DCD093-1.jpeg",
    content: (
      <div className="bg-[#F5F5F7] dark:bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4">
        <p className="text-neutral-600 dark:text-neutral-400 text-base md:text-2xl font-sans max-w-3xl mx-auto">
          <span className="font-bold text-neutral-700 dark:text-neutral-200">
            Monochrome Elegance.
          </span>{" "}
          A timeless black and white portrait series exploring the depth and emotion that can be expressed without color, focusing on form, light, and shadow.
        </p>
      </div>
    ),
  },
];

const categories = ["All", "Portrait", "Events", "Documentary", "Fashion", "Nature"];

export function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All" 
    ? allProjects 
    : allProjects.filter(project => project.category === selectedCategory);

  const cards = filteredProjects.map((card, index) => (
    <Card key={card.src} card={card} index={index} />
  ));

  return (
    <main className="bg-white dark:bg-black min-h-screen">
      {/* Hero Section with Text Hover Effect */}
      <div className="h-[40rem] flex items-center justify-center bg-black">
        <TextHoverEffect text="WORK" />
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="text-xl text-neutral-600 dark:text-neutral-400 font-sans mb-12 text-center">
            A curated selection of photography projects across different genres and styles.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full text-sm font-medium tracking-wider uppercase transition-all cursor-hover ${
                  selectedCategory === category
                    ? "bg-black dark:bg-white text-white dark:text-black"
                    : "bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        <Carousel items={cards} />
      </div>
    </main>
  );
}

