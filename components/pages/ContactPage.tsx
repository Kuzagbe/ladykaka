"use client";

import { motion } from "framer-motion";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import { useState } from "react";
import { Mail, Phone, MapPin, Instagram, Linkedin, Facebook } from "lucide-react";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  return (
    <main className="bg-black text-white min-h-screen">
      {/* Hero Section with Text Hover Effect */}
      <div className="h-[40rem] flex items-center justify-center bg-black">
        <TextHoverEffect text="CONTACT" />
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-16">
        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24 text-center"
        >
          <p className="text-2xl md:text-3xl text-gray-400 font-sans max-w-3xl mx-auto leading-relaxed">
            Let's capture your story together. Get in touch to discuss your photography needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-light mb-8">
              Send a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm uppercase tracking-wider mb-2 text-gray-400">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-6 py-4 bg-neutral-900 border border-white/10 rounded-lg focus:outline-none focus:border-[#D4AF37] transition-colors text-white"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm uppercase tracking-wider mb-2 text-gray-400">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-6 py-4 bg-neutral-900 border border-white/10 rounded-lg focus:outline-none focus:border-[#D4AF37] transition-colors text-white"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm uppercase tracking-wider mb-2 text-gray-400">
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  className="w-full px-6 py-4 bg-neutral-900 border border-white/10 rounded-lg focus:outline-none focus:border-[#D4AF37] transition-colors text-white resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full px-8 py-4 bg-white text-black rounded-full font-bold uppercase text-sm tracking-wider hover:bg-gray-200 transition-colors cursor-hover"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-light mb-8">
                Get in Touch
              </h2>
              <p className="text-lg text-gray-400 font-sans leading-relaxed mb-8">
                Whether you're planning a wedding, need professional portraits, or have a commercial project in mind, I'd love to hear from you. Let's discuss how we can bring your vision to life.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-[#D4AF37] mt-1 shrink-0" />
                <div>
                  <p className="text-sm uppercase tracking-wider text-gray-400 mb-1">Email</p>
                  <a href="mailto:info@ladykakaphotos.com" className="text-lg hover:text-[#D4AF37] transition-colors">
                    info@ladykakaphotos.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-[#D4AF37] mt-1 shrink-0" />
                <div>
                  <p className="text-sm uppercase tracking-wider text-gray-400 mb-1">Phone</p>
                  <a href="tel:+250791676168" className="text-lg hover:text-[#D4AF37] transition-colors">
                    +250 791 676 168
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-[#D4AF37] mt-1 shrink-0" />
                <div>
                  <p className="text-sm uppercase tracking-wider text-gray-400 mb-1">Location</p>
                  <p className="text-lg">KG 17 Avenue, Kigali Rwanda</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-sm uppercase tracking-wider text-gray-400 mb-4">Follow</p>
              <div className="flex gap-6">
                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:border-[#D4AF37] transition-colors cursor-hover"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:border-[#D4AF37] transition-colors cursor-hover"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:border-[#D4AF37] transition-colors cursor-hover"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

