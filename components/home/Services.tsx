"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Community Development & Management",
    description: "Social Media, Management, Social Listening, Newsletter Design & Management, Reports & Analytics",
    image: "bg-gray-800"
  },
  {
    title: "Content Strategy & Campaigns",
    description: "Social Media Strategy, Online Campaigns, User Research, Social Media Ads, Content Plans & Calendars, Influencer Strategy, Website Strategy",
    image: "bg-gray-800"
  },
  {
    title: "Content Creation",
    description: "Videography, Photography, Graphic Design, Articles & captions, Scripting, Live Stream",
    image: "bg-gray-800"
  }
];

export function Services() {
  return (
    <section className="py-32 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-full aspect-[4/5] bg-gray-800 rounded-lg overflow-hidden mb-8 relative">
                {/* Image Placeholder */}
              </div>
              
              <h3 className="text-2xl md:text-3xl font-medium mb-6 max-w-xs leading-tight">
                {service.title}
              </h3>
              
              <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

