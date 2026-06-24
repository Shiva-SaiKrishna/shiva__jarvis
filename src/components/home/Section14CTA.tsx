"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Section14CTA() {
  return (
    <section className="relative py-32 overflow-hidden bg-[#121212]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{ backgroundImage: "url('/images/cta-bg.png')" }}
        />
        <div className="absolute inset-0 bg-[#0B0F14]/50" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-source-sans text-[var(--color-gold)] font-bold tracking-widest text-xs uppercase mb-6 block"
        >
          Elevate Your Standards
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-playfair text-5xl md:text-6xl text-white font-bold mb-10 leading-tight"
        >
          Ready To Experience <br className="hidden md:block" />
          <span className="text-[var(--color-gold)] italic">Premium Technology?</span>
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <Link
            href="/contact"
            className="w-full sm:w-auto px-10 py-4 bg-[var(--color-gold)] text-[#121212] font-inter font-bold uppercase tracking-widest text-sm transition-all hover:bg-white"
          >
            Contact Us
          </Link>
          <Link
            href="/products"
            className="w-full sm:w-auto px-10 py-4 bg-transparent border border-white/30 text-white font-inter font-bold uppercase tracking-widest text-sm transition-all hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
          >
            Explore Products
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
