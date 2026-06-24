"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const blocks = [
  {
    title: "Precision Engineering",
    subtitle: "Built for Performance",
    description: "Every component is meticulously selected and tested to ensure flawless execution under the most demanding workloads. Our systems are the backbone of creative professionals and enterprise data centers alike.",
    image: "/images/precision-engineering.png",
    reverse: false,
  },
  {
    title: "Timeless Aesthetics",
    subtitle: "Elegance in Every Detail",
    description: "Technology shouldn't just be powerful; it should inspire. Our curated selection of premium devices merges industrial design with cutting-edge architecture to create tools you'll love to use.",
    image: "/images/timeless-aesthetics.png",
    reverse: true,
  }
];

export default function Section10Showcase() {
  return (
    <section className="bg-[#121212] overflow-hidden">
      {blocks.map((block, index) => (
        <div key={index} className="relative flex items-center min-h-[600px] lg:min-h-[700px] p-6 lg:p-24 border-b border-[var(--border-subtle)] overflow-hidden">
          
          {/* Full Width Background Image */}
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center opacity-60"
            style={{ backgroundImage: `url('${block.image}')` }}
          />
          <div className="absolute inset-0 z-0 bg-[var(--surface-a)]/60" />

          {/* Content */}
          <div className={`relative z-10 w-full max-w-7xl mx-auto flex ${block.reverse ? 'justify-end' : 'justify-start'}`}>
            <motion.div
              initial={{ opacity: 0, x: block.reverse ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl bg-[var(--surface-card)]/40 backdrop-blur-md p-10 lg:p-12 border border-[var(--border-subtle)] rounded-sm"
            >
              <span className="font-source-sans text-[var(--color-gold)] font-bold tracking-widest text-xs uppercase mb-4 block">
                {block.subtitle}
              </span>
              <h2 className="font-playfair text-4xl md:text-5xl text-white font-bold mb-6">
                {block.title}
              </h2>
              <p className="font-source-sans text-gray-300 text-lg leading-relaxed mb-10">
                {block.description}
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-white font-inter font-bold uppercase tracking-widest text-xs transition-colors hover:text-[var(--color-gold)] pb-2 border-b border-white/20 hover:border-[var(--color-gold)]"
              >
                Discover More <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

        </div>
      ))}
    </section>
  );
}
