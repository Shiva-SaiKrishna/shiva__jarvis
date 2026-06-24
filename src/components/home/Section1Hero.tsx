"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Section1Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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
      className="relative w-full h-screen min-h-[800px] flex flex-col justify-center overflow-hidden bg-[var(--surface-a)] pt-24 md:pt-32"
    >
      {/* Parallax Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-[130%] -top-[15%] z-0"
      >
        <Image
          src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=2000"
          alt="Premium Computer Technology Background"
          fill
          priority
          className="object-cover opacity-60 mix-blend-luminosity"
        />
        {/* Dark luxury overlay -> Enterprise overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F14] via-[#0B0F14]/80 to-transparent z-10" />
      </div>

      {/* Enterprise Ambient Lighting */}
      <div 
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: 'radial-gradient(circle at 30% 50%, rgba(0,150,214,0.08), transparent 70%)'
        }}
      />

      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-8 mt-48 md:mt-56 flex flex-col md:flex-row items-center justify-between">
        {/* Left Content */}
        <div className="w-full md:w-1/2 flex flex-col items-start gap-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight tracking-tight"
          >
            Where Innovation <br />
            <span className="text-[var(--color-gold)] italic">Meets Elegance</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="font-source-sans text-lg md:text-xl text-gray-300 max-w-lg leading-relaxed"
          >
            Premium technology solutions crafted with precision, performance, and timeless design.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-6 mt-4"
          >
            <Link
              href="/products"
              className="group relative px-8 py-4 bg-[var(--color-gold)] text-white font-inter font-bold uppercase tracking-widest text-sm overflow-hidden transition-all hover:bg-white hover:text-[var(--color-gold)]"
            >
              Explore Collection
            </Link>
            <Link
              href="/about"
              className="px-8 py-4 bg-transparent border border-gray-600 text-white font-inter font-bold uppercase tracking-widest text-sm transition-all hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
            >
              Learn More
            </Link>
          </motion.div>
        </div>

        {/* Right Floating Product Showcase (Optional/Subtle) */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
          className="hidden md:flex w-full md:w-1/2 justify-end"
        >
          {/* Subtle floating glass box to represent premium product showcase without 3D bloat */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-80 h-[28rem] rounded-sm border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl p-6 flex flex-col justify-between"
          >
            <div className="flex justify-between items-start">
              <span className="font-source-sans text-xs uppercase tracking-widest text-gray-400">Signature Series</span>
              <div className="w-2 h-2 rounded-full bg-[var(--color-gold)]" />
            </div>
            
            <div className="relative w-full h-48 mt-4 pointer-events-none">
               {/* Laptop */}
               <motion.div 
                 animate={{ y: [0, -8, 0] }}
                 transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                 className="absolute inset-0 w-full h-full pb-6"
               >
                 <Image
                   src="/hp_elitebook.png"
                   alt="Premium Laptop"
                   fill
                   className="object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.4)]"
                   priority
                 />
               </motion.div>
            </div>

            <div className="mt-8">
              <h3 className="font-playfair text-2xl text-white">X-Elite Pro</h3>
              <p className="font-source-sans text-sm text-gray-400 mt-2">Forged from aerospace-grade aluminum.</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
