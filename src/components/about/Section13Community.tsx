"use client";

import Image from "next/image";
import { GraduationCap, HeartHandshake, Laptop } from "lucide-react";
import ScrollReveal from "@/shared/components/ui/ScrollReveal";

const impacts = [
  {
    icon: GraduationCap,
    title: "Educational Sponsorships",
    description: "Donating high-performance workstations to local engineering colleges to support next-generation tech talent.",
  },
  {
    icon: Laptop,
    title: "E-Waste Recycling",
    description: "Spearheading safe and environmentally friendly corporate e-waste disposal programs in the Nizamabad district.",
  },
  {
    icon: HeartHandshake,
    title: "Digital Literacy Drives",
    description: "Conducting free workshops for small business owners on the importance of cybersecurity and digital infrastructure.",
  },
];

export default function Section13Community() {
  return (
    <section className="py-24 lg:py-32 bg-[#0B0B0C] border-t border-[#23262D]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left: Text Content */}
          <div className="flex flex-col">
            <ScrollReveal direction="up">
              <span className="font-inter text-[10px] font-bold text-[var(--color-gold)] uppercase tracking-widest mb-3 block">
                CORPORATE SOCIAL RESPONSIBILITY
              </span>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Empowering Our <br />
                <span className="italic text-[#A1A1AA]">Community</span>
              </h2>
              <p className="font-source-sans text-[#A1A1AA] text-lg leading-relaxed mb-10">
                Technology is only as powerful as the people it serves. We believe in leveraging our resources and expertise to bridge the digital divide and foster sustainable, technology-driven growth in our local communities.
              </p>
            </ScrollReveal>

            <div className="space-y-8">
              {impacts.map((impact, index) => {
                const Icon = impact.icon;
                return (
                  <ScrollReveal key={index} direction="up" delay={index * 0.1}>
                    <div className="flex items-start gap-6">
                      <div className="w-12 h-12 rounded-full bg-[#16181D] border border-[#23262D] flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-[var(--color-gold)]" />
                      </div>
                      <div>
                        <h4 className="font-playfair font-bold text-white text-xl mb-2">{impact.title}</h4>
                        <p className="font-source-sans text-[#A1A1AA] text-sm leading-relaxed">{impact.description}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          {/* Right: Image Collage */}
          <ScrollReveal direction="left" delay={0.2}>
            <div className="relative w-full h-[500px] lg:h-[600px]">
              {/* Main Image */}
              <div className="absolute top-0 right-0 w-[80%] h-[70%] rounded-sm overflow-hidden border border-[#23262D] z-10">
                <Image
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800"
                  alt="Community Tech Education"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Secondary Image */}
              <div className="absolute bottom-0 left-0 w-[60%] h-[50%] rounded-sm overflow-hidden border-4 border-[#0B0B0C] z-20 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=600"
                  alt="Team volunteering"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Decorative block */}
              <div className="absolute top-[10%] left-[5%] w-24 h-24 bg-[var(--color-gold)]/10 blur-[40px] z-0 rounded-full" />
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
