"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const benefits = [
  "Premium Quality Architecture",
  "Dedicated Expert Support",
  "Express Delivery & Installation",
  "100% Genuine Authorized Products",
  "Transparent & Affordable Pricing",
];

export default function Section4WhyChooseUs() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#0A0A0A]">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-60"
        style={{ backgroundImage: "url('/images/excellence-bg.png')" }}
      />
      <div className="absolute inset-0 z-0 bg-[#0B0F14]/60" />

      {/* Subtle geometric background pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'radial-gradient(var(--line-subtle) 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left: Large Image with Spotlight */}
          <div className="w-full lg:w-1/2 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[var(--color-gold)]/10 blur-[100px] rounded-full pointer-events-none" />
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full relative h-[500px] lg:h-[700px] rounded-sm overflow-hidden border border-[var(--border-subtle)]"
            >
              <Image
              src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              alt="Premium Workspace"
              fill
              className="object-cover"
            />
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--surface-a)]/80 to-transparent" />
            </motion.div>
          </div>

          {/* Right: Benefits */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="font-source-sans text-xs uppercase tracking-widest text-[var(--color-gold)] mb-2 block">Our Commitment</span>
              <h2 className="font-playfair text-4xl md:text-5xl text-white font-bold mb-6">
                The Standard of <br />
                <span className="text-[var(--color-gold)] italic">Excellence</span>
              </h2>
              <p className="font-source-sans text-gray-400 text-lg mb-12 max-w-lg">
                We believe that technology should be as reliable as it is beautiful. Our commitment to quality ensures you receive nothing but the best in class.
              </p>
            </motion.div>

            <ul className="space-y-6">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-4 group"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--surface-card)] border border-[var(--color-gold)]/30 flex items-center justify-center group-hover:bg-[var(--color-gold)] transition-colors duration-300">
                    <CheckCircle2 className="w-4 h-4 text-[var(--color-gold)] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <span className="font-inter text-gray-200 text-base md:text-lg font-medium group-hover:text-white transition-colors duration-300">
                    {benefit}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
          
        </div>
      </div>
    </section>
  );
}
