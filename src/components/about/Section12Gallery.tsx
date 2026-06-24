"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800",
    alt: "Corporate Team Meeting",
    className: "col-span-1 md:col-span-2 row-span-2 h-[400px]",
  },
  {
    src: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800",
    alt: "Network Server Rack",
    className: "col-span-1 row-span-1 h-[190px]",
  },
  {
    src: "https://images.unsplash.com/photo-1581092921461-7031e4bf0e5d?auto=format&fit=crop&q=80&w=800",
    alt: "Hardware Repair Technician",
    className: "col-span-1 row-span-1 h-[190px]",
  },
  {
    src: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800",
    alt: "Modern Office Space",
    className: "col-span-1 md:col-span-2 row-span-1 h-[300px]",
  },
  {
    src: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    alt: "Cybersecurity Setup",
    className: "col-span-1 md:col-span-1 row-span-1 h-[300px]",
  },
  {
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
    alt: "Client Consultation",
    className: "col-span-1 md:col-span-1 row-span-1 h-[300px]",
  },
];

export default function Section12Gallery() {
  return (
    <section className="py-24 lg:py-32 bg-[#111214]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="font-inter text-[10px] font-bold text-[var(--color-gold)] uppercase tracking-widest mb-3 block">
            INSIDE SRINIVASA
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
            Life at the <span className="italic text-[#A1A1AA]">Forefront of Tech</span>
          </h2>
          <div className="w-16 h-1 bg-[var(--color-gold)] mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-auto">
          {gallery.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className={`relative overflow-hidden rounded-sm group cursor-pointer ${image.className}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#0B0B0C]/20 group-hover:bg-transparent transition-colors duration-500" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
