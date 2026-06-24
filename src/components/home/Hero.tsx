"use client";

import { ArrowRight, Phone, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

const slides = [
  {
    id: 1,
    tagline: "NO. 1 IN TELANGANA",
    headline: "India's Most",
    headlineAccent: "Trusted",
    headlineSuffix: "Cash Handling Partner",
    description:
      "Premium industrial cash counting machines and mix value counters backed by expert AMC support.",
    image: "/inx-4000.png",
    bg: "from-[#0a0f2c] via-[#0d1a4a] to-[#0050d1]",
    accent: "#4A90E2",
    cta: "Shop Cash Counters",
    link: "/products#cash-counters",
    badge: "5000+ Clients",
  },
  {
    id: 2,
    tagline: "BUSINESS & GAMING",
    headline: "Premium",
    headlineAccent: "Laptops",
    headlineSuffix: "& IT Infrastructure",
    description:
      "Latest models from Dell, HP, and Lenovo. New & genuine hardware with official warranties.",
    image: "/cat_laptops.png",
    bg: "from-[#0d0d0d] via-[#1a1a2e] to-[#16213e]",
    accent: "#00D4FF",
    cta: "Explore Laptops",
    link: "/products#laptops",
    badge: "Official Warranty",
  },
  {
    id: 3,
    tagline: "SECURITY SOLUTIONS",
    headline: "Advanced",
    headlineAccent: "CCTV",
    headlineSuffix: "Surveillance Systems",
    description:
      "Protect your assets with HD security cameras and NVR/DVR systems from CP Plus and Hikvision.",
    image: "/cpplus_dome_camera.png",
    bg: "from-[#0d0505] via-[#1a0a0a] to-[#2d0000]",
    accent: "#FF6B6B",
    cta: "View Security Gear",
    link: "/products#cctv-cameras",
    badge: "HD Night Vision",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrent(index);
      setTimeout(() => setIsAnimating(false), 700);
    },
    [isAnimating]
  );

  const next = useCallback(
    () => goTo(current === slides.length - 1 ? 0 : current + 1),
    [current, goTo]
  );
  const prev = useCallback(
    () => goTo(current === 0 ? slides.length - 1 : current - 1),
    [current, goTo]
  );

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <section className="relative w-full overflow-hidden" style={{ height: "92vh", minHeight: 600 }}>
      {/* — Background layer (cross-fade) — */}
      <AnimatePresence initial={false}>
        <motion.div
          key={`bg-${current}`}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`absolute inset-0 bg-gradient-to-br ${slide.bg}`}
        />
      </AnimatePresence>

      {/* Decorative grain overlay */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none opacity-20"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
          backgroundSize: "128px",
        }}
      />

      {/* Radial glow behind product */}
      <AnimatePresence initial={false}>
        <motion.div
          key={`glow-${current}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.35 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute right-[10%] top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[140px] z-[2] pointer-events-none"
          style={{ backgroundColor: slide.accent }}
        />
      </AnimatePresence>

      {/* Grid lines decoration */}
      <div
        className="absolute inset-0 z-[2] opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* — Main content — */}
      <div className="relative z-10 h-full max-w-[1400px] mx-auto px-6 lg:px-12 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full">

          {/* Left: Text */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${current}`}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col justify-center text-white"
            >
              {/* Tagline pill */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="inline-flex items-center gap-2.5 mb-6 w-fit"
              >
                <div
                  className="px-4 py-1.5 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase border border-white/20"
                  style={{ backgroundColor: "rgba(255,255,255,0.08)", backdropFilter: "blur(8px)" }}
                >
                  ● {slide.tagline}
                </div>
                <div
                  className="px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase"
                  style={{ backgroundColor: slide.accent + "33", color: slide.accent, border: `1px solid ${slide.accent}55` }}
                >
                  {slide.badge}
                </div>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="text-[42px] md:text-[60px] lg:text-[72px] font-black leading-[1.02] tracking-tight mb-6"
              >
                {slide.headline}{" "}
                <span
                  className="relative inline-block"
                  style={{
                    background: `linear-gradient(135deg, ${slide.accent}, white)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {slide.headlineAccent}
                </span>{" "}
                <br className="hidden lg:block" />
                {slide.headlineSuffix}
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="text-base md:text-lg text-white/60 mb-10 max-w-[480px] leading-relaxed font-medium"
              >
                {slide.description}
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <a
                  href={slide.link}
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-sm text-white transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
                  style={{ backgroundColor: slide.accent }}
                >
                  {slide.cta}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="tel:9440502488"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-sm border border-white/20 text-white transition-all duration-300 hover:bg-white/10"
                  style={{ backdropFilter: "blur(8px)" }}
                >
                  <Phone className="w-4 h-4" /> Free Consultation
                </a>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Right: Product Image */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`img-${current}`}
              initial={{ opacity: 0, scale: 0.85, rotate: 4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
              className="relative flex items-center justify-center h-[320px] md:h-[480px] lg:h-[560px]"
            >
              {/* Glassy card behind product */}
              <div
                className="absolute inset-8 rounded-3xl"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(4px)",
                }}
              />
              <Image
                src={slide.image}
                alt={slide.cta}
                fill
                sizes="(max-width: 768px) 80vw, 45vw"
                className="object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)] p-8 z-10"
                priority
              />

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 20, x: -10 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ delay: 0.65 }}
                className="absolute bottom-6 left-2 z-20 px-5 py-3 rounded-2xl flex items-center gap-3"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <div
                  className="w-3 h-3 rounded-full animate-pulse"
                  style={{ backgroundColor: slide.accent }}
                />
                <div>
                  <p className="text-white font-black text-xs tracking-tight">BEST PRICE</p>
                  <p className="text-white/50 font-bold text-[10px] tracking-widest uppercase">Guarantee</p>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* — Bottom controls — */}
      <div className="absolute bottom-8 left-0 right-0 z-20 flex items-center justify-between px-6 lg:px-12 max-w-[1400px] mx-auto">

        {/* Slide progress dots */}
        <div className="flex items-center gap-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goTo(idx)}
              className="relative h-[3px] rounded-full transition-all duration-500 overflow-hidden"
              style={{
                width: idx === current ? 48 : 16,
                backgroundColor: "rgba(255,255,255,0.25)",
              }}
            >
              {idx === current && (
                <motion.div
                  key={`progress-${current}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 5, ease: "linear" }}
                  className="absolute inset-0 origin-left rounded-full"
                  style={{ backgroundColor: slide.accent }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Slide counter */}
        <div className="text-white/40 font-bold text-sm tracking-widest">
          <span className="text-white font-black">0{current + 1}</span> / 0{slides.length}
        </div>

        {/* Arrow controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.15)",
              backdropFilter: "blur(8px)",
              color: "white",
            }}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.15)",
              backdropFilter: "blur(8px)",
              color: "white",
            }}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
