"use client";

import { Target, Eye } from "lucide-react";
import Image from "next/image";
import ScrollReveal from "@/shared/components/ui/ScrollReveal";

export default function Section3MissionVision() {
  return (
    <section className="relative py-24 bg-[#111214] border-y border-[#23262D] overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000"
          alt="Global Technology Background"
          fill
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-[#111214]/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Mission Card */}
          <ScrollReveal direction="up" delay={0.1}>
            <div className="group relative bg-[#16181D] border border-[#23262D] rounded-sm p-12 overflow-hidden transition-all duration-500 hover:border-[var(--color-gold)] h-full flex flex-col justify-between">
              {/* Subtle background glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-gold)]/5 blur-[100px] rounded-full group-hover:bg-[var(--color-gold)]/10 transition-colors duration-700 pointer-events-none" />
              
              <div>
                <Target className="w-10 h-10 text-[var(--color-gold)] mb-8" />
                <h3 className="font-playfair text-3xl font-bold text-white mb-6">Our Mission</h3>
                <p className="font-source-sans text-[#A1A1AA] text-lg leading-relaxed">
                  To provide unparalleled technological infrastructure and proactive maintenance services that allow our clients to focus entirely on their core business growth without IT interruptions.
                </p>
              </div>
              <div className="mt-12 pt-8 border-t border-[#23262D]">
                <p className="font-inter text-xs text-white uppercase tracking-widest font-bold">
                  Empowering operational excellence.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Vision Card */}
          <ScrollReveal direction="up" delay={0.3}>
            <div className="group relative bg-[#16181D] border border-[#23262D] rounded-sm p-12 overflow-hidden transition-all duration-500 hover:border-[var(--color-gold)] h-full flex flex-col justify-between">
              {/* Subtle background glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-gold)]/5 blur-[100px] rounded-full group-hover:bg-[var(--color-gold)]/10 transition-colors duration-700 pointer-events-none" />
              
              <div>
                <Eye className="w-10 h-10 text-[var(--color-gold)] mb-8" />
                <h3 className="font-playfair text-3xl font-bold text-white mb-6">Our Vision</h3>
                <p className="font-source-sans text-[#A1A1AA] text-lg leading-relaxed">
                  To be the most trusted technology integration partner in the region, universally recognized for our uncompromising quality, profound technical expertise, and enduring customer relationships.
                </p>
              </div>
              <div className="mt-12 pt-8 border-t border-[#23262D]">
                <p className="font-inter text-xs text-white uppercase tracking-widest font-bold">
                  Setting the gold standard in IT.
                </p>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
