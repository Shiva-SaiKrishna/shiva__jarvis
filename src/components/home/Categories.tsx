"use client";

import {
  IndianRupee,
  Laptop,
  Monitor,
  Printer,
  Camera,
  Network
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const categories = [
  { name: "Laptops", icon: Laptop, href: "/products#laptops" },
  { name: "Desktops", icon: Monitor, href: "/products#desktops" },
  { name: "Printers", icon: Printer, href: "/products#printers" },
  { name: "Money Counters", icon: IndianRupee, href: "/products#cash-counters" },
  { name: "CCTV", icon: Camera, href: "/products#cctv-cameras" },
  { name: "Networking", icon: Network, href: "/products#networking" },
];

export default function Categories() {
  return (
    <section className="py-8 bg-white">
      <div className="container">
        <div className="text-center mb-8">
          <h2 className="mb-2">Product Categories</h2>
          <p style={{ color: 'var(--color-gray-800)' }}>Explore our enterprise-grade IT and security solutions.</p>
        </div>
        <div className="grid-12 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="card flex flex-col items-center justify-center p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer text-center"
            >
              <Link href={cat.href} className="flex flex-col items-center gap-4 w-full h-full">
                <div className="text-[var(--color-blue-500)] group-hover:scale-110 transition-transform p-4 bg-[var(--color-blue-50)] rounded-full">
                  <cat.icon className="w-8 h-8" />
                </div>
                <span className="font-bold text-[var(--color-gray-900)] group-hover:text-[var(--color-blue-500)] transition-colors">
                  {cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
