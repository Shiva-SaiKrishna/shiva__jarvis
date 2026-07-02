"use client";

import Image from "next/image";
import { Quote } from "lucide-react";
import ScrollReveal from "@/shared/components/ui/ScrollReveal";

export default function Section2Story() {
  return (
    <section className="py-24 lg:py-32 bg-[#0B0B0C] relative overflow-hidden">
      {/* Background Subtle Lines */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '100px 100px' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left: Large Professional Image */}
          <ScrollReveal direction="left">
            <div className="relative w-full h-[500px] lg:h-[700px] rounded-sm overflow-hidden border border-[#23262D]">
              <div className="absolute inset-0 bg-[#C8A96B]/10 z-10 mix-blend-overlay" />
              <Image
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1600"
                alt="Enterprise IT Infrastructure"
                fill
                className="object-cover"
              />
              {/* Floating Accent Box */}
              <div className="absolute bottom-8 left-8 right-8 bg-[#16181D]/90 backdrop-blur-md border border-[#23262D] p-6 z-20 rounded-sm">
                <Quote className="w-8 h-8 text-[var(--color-gold)] mb-4 opacity-50" />
                <p className="font-playfair text-white text-lg md:text-xl italic leading-relaxed">
                  &quot;Every great company begins with a vision. Ours began with a commitment to provide dependable technology solutions that people can trust.&quot;
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Detailed Company Story */}
          <ScrollReveal direction="up" delay={0.2}>
            <div className="flex flex-col gap-8">
              <div>
                <span className="font-inter text-[10px] font-bold text-[var(--color-gold)] uppercase tracking-widest mb-3 block">
                  OUR ORIGIN
                </span>
                <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white leading-tight">
                  A Journey Rooted in <br className="hidden md:block" />
                  <span className="italic text-[#A1A1AA]">Excellence</span>
                </h2>
              </div>

              <div className="space-y-6 font-source-sans text-[#A1A1AA] text-lg leading-relaxed">
                <p>
                  Founded with a clear vision to bridge the gap between complex technology and practical business needs, Srinivasa Computers began as a small, dedicated service center in Nizamabad. What started as a passionate endeavor to repair and optimize individual computers quickly transformed into a mission to support entire enterprises.
                </p>
                <p>
                  In the early days, we recognized a critical problem: businesses were struggling with fragmented IT support, unreliable hardware, and a lack of genuine, localized expertise. We set out to become the definitive answer to that problem—a single, unwavering partner for end-to-end IT infrastructure.
                </p>
                <p>
                  Over the decades, our growth journey has been defined by our relentless pursuit of quality. Today, we partner with global industry giants like HP, Dell, Lenovo, and Microsoft to deploy sophisticated networking solutions, advanced surveillance systems, and high-performance computing clusters. 
                </p>
                <p>
                  From a modest repair shop to a regional technology powerhouse, our footprint now spans across hundreds of successful enterprise deployments, all built on the same foundational promise: absolute reliability.
                </p>
              </div>
              
              {/* Signature or CEO Name */}
              <div className="mt-4 pt-8 border-t border-[#23262D]">
                <p className="font-playfair text-white text-xl font-bold">Srinivasa Team</p>
                <p className="font-inter text-xs text-[#A1A1AA] uppercase tracking-widest mt-1">Founders & Leadership</p>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
