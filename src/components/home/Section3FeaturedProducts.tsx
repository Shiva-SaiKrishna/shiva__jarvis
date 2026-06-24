"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const products = [
  {
    id: 1,
    title: "Premium Laptops",
    description: "Unleash productivity with our meticulously crafted business and gaming laptops.",
    image: "/hp_elitebook.png", // Using existing placeholder from public dir
    link: "/products?category=Laptops",
  },
  {
    id: 2,
    title: "Enterprise Desktops",
    description: "Power your business with reliable, high-performance workstation solutions.",
    image: "/lenovo_thinkpad.png",
    link: "/products?category=Desktops",
  },
  {
    id: 3,
    title: "Luxury Accessories",
    description: "Elevate your setup with precision-engineered peripherals.",
    image: "/msi_gaming.png",
    link: "/products?category=Accessories",
  },
  {
    id: 4,
    title: "Security & Networking",
    description: "Safeguard your infrastructure with enterprise-grade camera and NVR solutions.",
    image: "/dell_latitude.png",
    link: "/products?category=CCTV",
  },
];

export default function Section3FeaturedProducts() {
  return (
    <section className="py-24 bg-[var(--surface-b)] relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-60"
        style={{ backgroundImage: "url('/images/collections-bg.png')" }}
      />
      <div className="absolute inset-0 z-0 bg-[#0B0F14]/60" />
      
      {/* Enterprise Background Layer */}
      <div className="absolute inset-0 z-0 bg-enterprise-grid opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="font-playfair text-4xl md:text-5xl text-white font-bold mb-4">
              Featured Collections
            </h2>
            <p className="font-source-sans text-gray-400 text-lg">
              Discover our handpicked selection of premium technology, engineered for excellence.
            </p>
          </div>
          <Link
            href="/products"
            className="group hidden md:flex items-center gap-2 text-[var(--color-gold)] font-inter font-bold uppercase tracking-widest text-sm transition-all hover:text-white"
          >
            View All Products
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative h-[400px] sm:h-[500px] overflow-hidden bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--color-gold)] transition-all duration-500 cursor-pointer rounded-sm"
            >
              {/* Image Container with Hover Scale */}
              <div className="absolute inset-0 w-full h-full p-12 transition-transform duration-[800ms] ease-out group-hover:scale-[1.02] flex items-center justify-center">
                <div className="relative w-full h-full max-w-[300px]">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain filter drop-shadow-2xl"
                  />
                </div>
              </div>

              {/* Soft Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#161B22] via-[#161B22]/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

              {/* Content */}
              <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
                <h3 className="font-playfair text-3xl text-white mb-3">
                  {product.title}
                </h3>
                <p className="font-source-sans text-gray-300 mb-6 max-w-sm line-clamp-2">
                  {product.description}
                </p>
                <Link
                  href={product.link}
                  className="inline-flex items-center gap-2 text-white font-inter font-bold uppercase tracking-widest text-xs transition-colors group-hover:text-[var(--color-gold)]"
                >
                  Explore <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
        
        <Link
          href="/products"
          className="group mt-12 md:hidden flex items-center justify-center gap-2 text-[var(--color-gold)] font-inter font-bold uppercase tracking-widest text-sm transition-all"
        >
          View All Products
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
