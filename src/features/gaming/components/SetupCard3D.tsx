"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { GamingSetup } from "../types/gaming.schema";
import { Monitor, Cpu, Star } from "lucide-react";

interface SetupCard3DProps {
  setup: GamingSetup;
}

export default function SetupCard3D({ setup }: SetupCard3DProps) {
  // Use first image or fallback
  const heroImage = setup.images?.[0] || "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&q=80";

  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="glass-panel group relative overflow-hidden h-full flex flex-col hover:border-[rgba(0,229,255,0.5)] hover:shadow-[0_10px_30px_-10px_rgba(0,229,255,0.3)] transition-all duration-300"
    >
      {/* Animated RGB Border on Hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--color-alienware-cyan)] to-[var(--color-neon-purple)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg -z-10" style={{ padding: '1px' }}>
        <div className="w-full h-full bg-black/40 backdrop-blur-md rounded-lg" />
      </div>

      <div className="relative h-64 overflow-hidden rounded-t-lg bg-[#050505]">
        <Image
          src={heroImage}
          alt={setup.name}
          fill
          unoptimized
          className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
        />
        {setup.isFeatured && (
          <div className="absolute top-4 right-4 bg-[var(--color-alienware-cyan)] text-black text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-sm shadow-[0_0_10px_rgba(0,229,255,0.5)]">
            Featured
          </div>
        )}
        <div className="absolute bottom-4 left-4 flex gap-2">
          <div className="bg-black/60 backdrop-blur-md border border-white/10 text-white text-xs px-2 py-1 flex items-center gap-1 rounded-sm">
            <Cpu size={12} className="text-[var(--color-alienware-cyan)]" />
            <span>Score: {setup.performanceScore}/100</span>
          </div>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow z-10 relative bg-gradient-to-b from-transparent to-black/40">
        <h3 className="text-xl font-bold text-white mb-2 font-source-sans tracking-wide">
          {setup.name}
        </h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {setup.description}
        </p>

        <div className="mt-auto pt-4 border-t border-white/10 flex items-end justify-between">
          <div>
            <span className="text-xs text-gray-500 uppercase tracking-widest block mb-1">Starting at</span>
            <span className="text-2xl font-bold text-white font-orbitron">
              ₹{setup.basePrice.toLocaleString("en-IN")}
            </span>
          </div>
          <Link
            href={`/gaming/${setup.slug}`}
            className="px-4 py-2 bg-white/5 border border-white/20 text-white text-sm font-semibold uppercase tracking-wider hover:bg-[var(--color-alienware-cyan)] hover:text-black hover:border-[var(--color-alienware-cyan)] transition-colors duration-300 rounded-sm"
          >
            View Build
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
