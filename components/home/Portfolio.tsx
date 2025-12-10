"use client";

import React from "react";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";

const projects = [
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
];

export function Portfolio() {
  const cards = projects.map((card, index) => (
    <Card key={card.src} card={card} index={index} />
  ));

  return (
    <section id="work" className="w-full h-full py-24 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto pl-4 md:pl-6">
        <h2 className="text-4xl md:text-6xl font-serif font-bold text-neutral-800 dark:text-neutral-200 mb-4">
          The Collection
        </h2>
        <p className="text-neutral-500 dark:text-neutral-400 text-lg font-sans tracking-wide mb-12">
          Selected works & stories told.
        </p>
      </div>
      <Carousel items={cards} />
    </section>
  );
}
