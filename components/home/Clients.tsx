"use client";

import { motion } from "framer-motion";
import { AnimatedLines } from "@/components/ui/AnimatedLines";
import Image from "next/image";

// Placeholder for client logos - in a real app these would be SVGs or images
const clients = Array(10).fill(null);

export function Clients() {
  return (
    <section className="py-20 bg-black text-white overflow-hidden relative">
      <AnimatedLines />
      <div className="text-center mb-12 relative z-10">
        <h2 className="text-4xl font-medium">Our Clients</h2>
      </div>
      
      <div className="relative w-full overflow-hidden">
        <div className="flex w-[200%] animate-scroll">
          <div className="flex w-1/2 justify-around items-center gap-8 px-4">
             {clients.map((_, i) => (
               <div key={`client-1-${i}`} className="h-12 w-32 bg-white/10 rounded flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity">
                 {/* Replace with actual logo */}
                 <span className="text-xs">Client {i + 1}</span>
               </div>
             ))}
          </div>
          <div className="flex w-1/2 justify-around items-center gap-8 px-4">
             {clients.map((_, i) => (
               <div key={`client-2-${i}`} className="h-12 w-32 bg-white/10 rounded flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity">
                 {/* Replace with actual logo */}
                 <span className="text-xs">Client {i + 1}</span>
               </div>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
}

