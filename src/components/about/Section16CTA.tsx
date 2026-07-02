"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/shared/components/ui/ScrollReveal";

export default function Section16CTA() {
  return (
    <section className="relative py-32 overflow-hidden border-t border-[#23262D]">
      {/* Background Image & Blur */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Image
          src="https://images.unsplash.com/photo-1614064641913-6b71a3061283?auto=format&fit=crop&q=80&w=2000"
          alt="Technology Background"
          fill
          className="object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-[#0B0B0C]/60" />
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10 text-center">
        <ScrollReveal direction="up">
          <h2 className="font-playfair text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Let&apos;s Build Something <br className="hidden md:block" />
            <span className="italic text-[var(--color-gold)]">Great Together</span>
          </h2>
          <p className="font-source-sans text-[#A1A1AA] text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto">
            Partner with Srinivasa Computers to secure, scale, and optimize your IT infrastructure. Our enterprise specialists are ready to architect your success.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              href="/contact"
              className="group relative px-8 py-4 bg-[var(--color-gold)] text-[#0B0B0C] font-inter font-bold uppercase tracking-widest text-sm overflow-hidden transition-all hover:bg-white flex items-center gap-3 rounded-sm w-full sm:w-auto justify-center"
            >
              Get a Quote <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 bg-transparent border border-[#23262D] text-white font-inter font-bold uppercase tracking-widest text-sm transition-all hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] rounded-sm flex items-center gap-3 w-full sm:w-auto justify-center bg-[#111214]/50 backdrop-blur-md"
            >
              Contact Support
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
