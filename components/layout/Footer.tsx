"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, Linkedin, Facebook, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-24">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Link href="/" className="text-4xl font-serif font-bold tracking-tighter mb-6 block">
                LADYKAKA<span className="text-[#D4AF37]">PHOTOS</span>
              </Link>
              <p className="text-gray-400 max-w-md mb-8 font-sans leading-relaxed">
                Capturing moments through photography, one frame at a time. Specializing in portraits, events, and documentary photography.
              </p>
              
              {/* Social Links */}
              <div className="flex gap-4">
                <Link 
                  href="#" 
                  className="group w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:border-[#D4AF37] transition-all duration-300 cursor-hover"
                  aria-label="Instagram"
                >
                  <Instagram size={20} className="group-hover:scale-110 transition-transform" />
                </Link>
                <Link 
                  href="#" 
                  className="group w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:border-[#D4AF37] transition-all duration-300 cursor-hover"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} className="group-hover:scale-110 transition-transform" />
                </Link>
                <Link 
                  href="#" 
                  className="group w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:border-[#D4AF37] transition-all duration-300 cursor-hover"
                  aria-label="Facebook"
                >
                  <Facebook size={20} className="group-hover:scale-110 transition-transform" />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-sm uppercase tracking-[0.2em] font-medium mb-8 text-[#D4AF37]">Navigation</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/work" className="group flex items-center text-gray-400 hover:text-white transition-colors font-sans">
                  Work
                  <ArrowUpRight size={16} className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/about" className="group flex items-center text-gray-400 hover:text-white transition-colors font-sans">
                  About
                  <ArrowUpRight size={16} className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/contact" className="group flex items-center text-gray-400 hover:text-white transition-colors font-sans">
                  Contact
                  <ArrowUpRight size={16} className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-sm uppercase tracking-[0.2em] font-medium mb-8 text-[#D4AF37]">Contact</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-[#D4AF37] mt-1 shrink-0" />
                <a href="mailto:info@kakaphotos.com" className="text-gray-400 hover:text-white transition-colors font-sans">
                  info@ladykakaphotos.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-[#D4AF37] mt-1 shrink-0" />
                <a href="tel:+250791676168" className="text-gray-400 hover:text-white transition-colors font-sans">
                  +250 791 676 168
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#D4AF37] mt-1 shrink-0" />
                <span className="text-gray-400 font-sans">
                  KG 17 Avenue,<br />
                  Kigali Rwanda
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-12" />

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <p className="text-sm text-gray-500 font-sans">
            © {new Date().getFullYear()} Ladykaka Photos. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm">
            <Link href="#" className="text-gray-500 hover:text-[#D4AF37] transition-colors font-sans">
              Privacy Policy
            </Link>
            <Link href="#" className="text-gray-500 hover:text-[#D4AF37] transition-colors font-sans">
              Terms of Service
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
