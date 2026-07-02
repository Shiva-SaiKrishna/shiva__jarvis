"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import ScrollReveal from "@/shared/components/ui/ScrollReveal";

const benefits = [
  "100% Genuine Corporate Hardware",
  "Expert In-House Certified Technicians",
  "Rapid Response Time Guarantee",
  "Transparent & Competitive Pricing",
  "Unwavering Warranty Assistance",
  "Dedicated Account Managers",
  "Proactive System Monitoring",
];

export default function Section7WhyChooseUs() {
  return (
    <section className="py-24 lg:py-32 bg-[#111214] border-t border-[#23262D] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left: Premium Image */}
          <ScrollReveal direction="right">
            <div className="relative w-full h-[500px] lg:h-[650px] rounded-sm overflow-hidden border border-[#23262D]">
              <Image
                src="https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=1600"
                alt="Server Room Infrastructure"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111214] via-transparent to-transparent opacity-80" />
            </div>
          </ScrollReveal>

          {/* Right: Benefits List */}
          <div className="flex flex-col">
            <ScrollReveal direction="up">
              <span className="font-inter text-[10px] font-bold text-[var(--color-gold)] uppercase tracking-widest mb-3 block">
                THE COMPETITIVE ADVANTAGE
              </span>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Why Enterprises <br />
                <span className="italic text-[#A1A1AA]">Choose Us</span>
              </h2>
              <p className="font-source-sans text-[#A1A1AA] text-lg leading-relaxed mb-10">
                In a landscape filled with unpredictable IT vendors, we provide absolute certainty. We don&apos;t just sell boxes; we architect solutions that guarantee operational continuity.
              </p>
            </ScrollReveal>

            <div className="flex flex-col gap-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-4 bg-[#16181D] border border-[#23262D] p-4 rounded-sm"
                >
                  <div className="w-8 h-8 rounded-full bg-[var(--color-gold)]/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-[var(--color-gold)]" />
                  </div>
                  <span className="font-inter text-white font-medium">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
