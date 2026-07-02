"use client";

import Image from "next/image";
import ScrollReveal from "@/shared/components/ui/ScrollReveal";

const partners = [
  "HP",
  "Dell",
  "Lenovo",
  "ASUS",
  "Intel",
  "Microsoft",
  "AMD",
  "Cisco"
];

export default function Section10Partners() {
  return (
    <section className="py-24 bg-[#111214] border-t border-[#23262D]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl font-bold text-white mb-4">
              Certified Infrastructure Partners
            </h2>
            <p className="font-source-sans text-[#A1A1AA] max-w-2xl mx-auto">
              We collaborate with global technology leaders to deliver uncompromising hardware quality and certified architectural integrations.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.2}>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-70">
            {partners.map((partner, index) => (
              <div 
                key={index} 
                className="font-inter font-black text-2xl md:text-3xl text-gray-500 tracking-tighter opacity-60 hover:opacity-100 hover:text-white transition-all duration-300 cursor-default"
              >
                {partner}
              </div>
            ))}
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
