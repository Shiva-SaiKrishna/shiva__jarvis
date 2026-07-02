"use client";

import { motion } from "framer-motion";
import { Monitor, Cpu, Keyboard, Mouse } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function GamingHero() {
  return (
    <div className="relative w-full h-[90vh] bg-transparent overflow-hidden flex items-center justify-center">
      {/* Background gradients for text readability */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgba(0,229,255,0.1)] via-[#0A0A0C]/80 to-[#0A0A0C] z-0 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 z-0 pointer-events-none" />

      {/* Decorative RGB lines */}
      <motion.div 
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-alienware-cyan)] to-transparent"
      />
      <motion.div 
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-rog-red)] to-transparent"
      />

      <div className="relative z-10 text-center max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 flex justify-center space-x-6 text-[var(--color-alienware-cyan)]"
        >
          <Monitor size={32} />
          <Cpu size={32} />
          <Keyboard size={32} />
          <Mouse size={32} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold text-white tracking-tight uppercase"
          style={{ fontFamily: "Orbitron, sans-serif", textShadow: "0 0 20px rgba(0, 229, 255, 0.4)" }}
        >
          Build Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-alienware-cyan)] to-[var(--color-neon-purple)]">Ultimate</span> Ecosystem
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto"
        >
          Experience uncompromised performance with our premium, curated gaming setups. Engineered for esports, streaming, and maximum framerates.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row justify-center gap-6"
        >
          <Link
            href="/gaming/build"
            className="px-8 py-4 font-bold uppercase tracking-widest text-white bg-transparent border border-[var(--color-alienware-cyan)] rounded-sm transition-all duration-300 hover:bg-[var(--color-alienware-cyan)] hover:text-black hover:shadow-[0_0_25px_rgba(0,229,255,0.6)]"
          >
            Launch Builder
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
