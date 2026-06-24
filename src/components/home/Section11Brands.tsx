"use client";

import { motion } from "framer-motion";

const brands = [
  "HP",
  "DELL",
  "LENOVO",
  "ASUS",
  "ACER",
  "INTEL",
  "AMD",
  "NVIDIA",
  "CISCO",
  "MICROSOFT"
];

export default function Section11Brands() {
  const duplicatedBrands = [...brands, ...brands, ...brands];

  return (
    <section className="py-16 bg-[#0A0A0A] border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-10 text-center">
        <h3 className="font-source-sans text-gray-500 text-sm uppercase tracking-widest font-bold">
          Trusted Global Partners
        </h3>
      </div>
      
      <div className="relative w-full overflow-hidden flex">
        {/* Left/Right Fade Masks */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-16 md:gap-24 px-8 items-center"
          animate={{ x: ["0%", "-33.333333%"] }}
          transition={{ ease: "linear", duration: 40, repeat: Infinity }}
        >
          {duplicatedBrands.map((brand, index) => (
            <div
              key={index}
              className="flex-shrink-0 font-inter font-black text-2xl md:text-3xl text-gray-700 tracking-tighter opacity-50 hover:opacity-100 hover:text-white transition-all duration-300 cursor-default"
            >
              {brand}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
