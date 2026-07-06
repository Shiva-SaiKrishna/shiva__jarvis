"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calculator, Laptop, Monitor, Cctv, Headphones, Printer } from "lucide-react";

const categories = [
  { id: "currency-counters", name: "Currency Counters", urlParam: "Currency Counters", icon: Calculator, description: "Precision enterprise cash counting.", bgImage: "/cat_cash.png", color: "from-emerald-500/20 to-emerald-900/5", overlay: "bg-black/60 group-hover:bg-black/40" },
  { id: "laptops", name: "Laptops", urlParam: "Laptops", icon: Laptop, description: "Elegance meets enterprise mobility.", bgImage: "/cat_laptops.png", color: "from-blue-500/20 to-blue-900/5", overlay: "bg-black/60 group-hover:bg-black/40" },
  { id: "pcs", name: "PCs", urlParam: "PCs", icon: Monitor, description: "Raw power for intensive tasks.", bgImage: "/images/bg-pcs.png", color: "from-purple-500/20 to-purple-900/5", overlay: "bg-black/60 group-hover:bg-black/40" },
  { id: "cctv", name: "CCTV", urlParam: "CCTV", icon: Cctv, description: "Seamless, secure surveillance.", bgImage: "/cat_cctv.png", color: "from-red-500/20 to-red-900/5", overlay: "bg-black/60 group-hover:bg-black/40" },
  { id: "printers", name: "Printers", urlParam: "Printers", icon: Printer, description: "High-volume printing solutions.", bgImage: "/hp_laserjet_m126nw.png", color: "from-gray-400/20 to-gray-800/5", overlay: "bg-black/60 group-hover:bg-black/40" },
  { id: "accessories", name: "Accessories", urlParam: "Accessories", icon: Headphones, description: "Enhance your digital experience.", bgImage: "/cat_ups.png", color: "from-amber-500/20 to-amber-900/5", overlay: "bg-black/60 group-hover:bg-black/40" },
];

export default function Section5Categories() {
  return (
    <section className="py-24 relative overflow-hidden bg-[var(--surface-b)] border-y border-[var(--border-subtle)]">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-60"
        style={{ backgroundImage: "url('/images/categories-bg.png')" }}
      />
      <div className="absolute inset-0 z-0 bg-[#0B0F14]/60" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="font-source-sans text-xs uppercase tracking-widest text-[var(--color-gold)] mb-2 block">Enterprise Catalog</span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-playfair text-4xl md:text-5xl text-white font-bold mb-4"
          >
            Curated <span className="text-[var(--color-gold)] italic">Categories</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-source-sans text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Navigate our specialized collections designed to meet the highest standards of technological demands.
          </motion.p>
        </div>

        <div className="border border-[var(--border-subtle)] relative overflow-hidden rounded-sm p-8 md:p-12 bg-[var(--surface-card)]/40 backdrop-blur-md">

          {/* Subtle Corner Accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[var(--color-gold)] opacity-50 z-10" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[var(--color-gold)] opacity-50 z-10" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[var(--color-gold)] opacity-50 z-10" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[var(--color-gold)] opacity-50 z-10" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={`/products?category=${encodeURIComponent(category.urlParam)}`}
                  className="group block relative p-8 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-xl hover:border-[var(--color-gold)] transition-all duration-500 overflow-hidden h-[280px]"
                >
                  {/* Real Background Image */}
                  <div
                    className={`absolute inset-0 z-0 bg-cover bg-center transition-transform duration-700 scale-100 group-hover:scale-110`}
                    style={{ backgroundImage: `url('${category.bgImage}')` }}
                  />
                  {/* Dark overlay so text stays readable — brightness controlled per category */}
                  <div className={`absolute inset-0 z-0 ${category.overlay} transition-colors duration-500`} />

                  {/* Glowing background gradient */}
                  <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${category.color} rounded-full blur-3xl opacity-30 group-hover:opacity-60 transition-opacity duration-700 -mr-10 -mt-10 z-10 pointer-events-none`} />

                  {/* Massive Background Vector Icon */}
                  <div className="absolute -bottom-12 -right-12 z-10 pointer-events-none">
                    <Icon className="w-64 h-64 text-white/5 group-hover:text-[var(--color-gold)]/10 group-hover:scale-110 group-hover:-rotate-12 transition-all duration-700" />
                  </div>
                  
                  {/* Subtle glass effect highlight on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
                  
                  <div className="relative z-20 h-full flex flex-col justify-between max-w-[65%]">
                    <div>
                      <div className="w-12 h-12 bg-[var(--surface-b)]/50 backdrop-blur-md border border-[var(--border-subtle)] rounded-lg flex items-center justify-center mb-6 group-hover:bg-[var(--color-gold)] group-hover:border-[var(--color-gold)] transition-colors duration-500 shadow-lg">
                        <Icon className="w-5 h-5 text-gray-300 group-hover:text-white transition-colors duration-500" />
                      </div>
                      <h3 className="font-playfair text-2xl text-white mb-2 group-hover:text-[var(--color-gold)] transition-colors duration-500 drop-shadow-md">
                        {category.name}
                      </h3>
                      <p className="font-source-sans text-gray-400 text-sm drop-shadow-md leading-relaxed">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
