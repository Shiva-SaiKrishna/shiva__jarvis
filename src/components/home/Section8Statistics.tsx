"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const stats = [
  { id: 1, label: "Happy Customers", value: 5000, suffix: "+" },
  { id: 2, label: "Devices Sold", value: 2000, suffix: "+" },
  { id: 3, label: "Satisfaction Rate", value: 98, suffix: "%" },
  { id: 4, label: "Dedicated Support", value: 24, suffix: "/7" },
];

function Counter({ from, to, duration = 2.5 }: { from: number; to: number; duration?: number }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      
      setCount(Math.floor(easeOutQuart * (to - from) + from));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function Section8Statistics() {
  return (
    <section className="relative py-32 overflow-hidden bg-[#0A0A0A]">
      {/* Background with parallax effect or subtle texture */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
          alt="Abstract Dark Technology"
          fill
          className="object-cover opacity-10 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#121212] via-transparent to-[#121212]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center justify-center text-center"
            >
              <div className="font-playfair text-6xl md:text-7xl text-white font-bold mb-4 drop-shadow-2xl">
                <Counter from={0} to={stat.value} />
                <span className="text-[var(--color-gold)]">{stat.suffix}</span>
              </div>
              <div className="font-source-sans text-sm md:text-base text-gray-400 uppercase tracking-widest font-semibold letter-spacing-2">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
