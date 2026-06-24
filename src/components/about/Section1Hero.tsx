"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ArrowRight, ChevronRight, Users, ShieldCheck } from "lucide-react";

export default function Section1Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!containerRef.current || !bgRef.current) return;

    gsap.to(bgRef.current, {
      y: "30%",
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen min-h-[800px] flex flex-col justify-center overflow-hidden bg-[#0B0B0C]"
    >
      {/* Parallax Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-[130%] -top-[15%] z-0"
      >
        <Image
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=2000"
          alt="Premium Enterprise IT Background"
          fill
          priority
          className="object-cover opacity-50 mix-blend-luminosity grayscale"
        />
        {/* Dark luxury overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0C] via-[#0B0B0C]/90 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-transparent to-[#0B0B0C]/50 z-10" />
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-8 mt-24 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left Content */}
        <div className="w-full md:w-[60%] flex flex-col items-start gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2 border border-white/10 bg-white/5 backdrop-blur-md px-4 py-1.5 rounded-full"
          >
            <div className="w-2 h-2 rounded-full bg-[var(--color-gold)] animate-pulse" />
            <span className="font-inter text-[10px] font-bold text-white uppercase tracking-widest">ABOUT OUR COMPANY</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight"
          >
            Technology Built on <br />
            <span className="text-[var(--color-gold)] italic">Trust, Innovation,</span> <br />
            and Excellence
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="font-source-sans text-lg md:text-xl text-[#A1A1AA] max-w-xl leading-relaxed"
          >
            We are the architects of modern business infrastructure. Delivering enterprise-grade hardware, comprehensive support, and visionary networking solutions that drive growth and operational perfection.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-6 mt-6"
          >
            <Link
              href="/contact"
              className="group relative px-8 py-4 bg-[var(--color-gold)] text-[#0B0B0C] font-inter font-bold uppercase tracking-widest text-sm overflow-hidden transition-all hover:bg-white flex items-center gap-3 rounded-sm"
            >
              Contact Us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/products"
              className="px-8 py-4 bg-transparent border border-[#23262D] text-white font-inter font-bold uppercase tracking-widest text-sm transition-all hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] rounded-sm flex items-center gap-3"
            >
              Explore Products
            </Link>
          </motion.div>
        </div>

        {/* Right Floating Card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
          className="hidden md:flex w-full md:w-[40%] justify-end"
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-full max-w-sm rounded-sm border border-[#23262D] bg-[#16181D]/80 backdrop-blur-xl shadow-2xl p-8 flex flex-col gap-8"
          >
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-full bg-[var(--color-gold)]/10 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-[var(--color-gold)]" />
              </div>
              <div className="flex flex-col items-end">
                <span className="font-inter font-bold text-3xl text-white">15+</span>
                <span className="font-source-sans text-xs text-[#A1A1AA] uppercase tracking-widest">Years Active</span>
              </div>
            </div>

            <div className="h-px w-full bg-[#23262D]" />

            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col items-end">
                <span className="font-inter font-bold text-3xl text-white">5K+</span>
                <span className="font-source-sans text-xs text-[#A1A1AA] uppercase tracking-widest">Enterprise Clients</span>
              </div>
            </div>
            
            <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-[var(--color-gold)]/20 blur-[60px] rounded-full pointer-events-none" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
