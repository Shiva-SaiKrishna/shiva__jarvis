"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { id: 1, label: "Years of Experience", value: 25, suffix: "+" },
  { id: 2, label: "Customers Served", value: 5000, suffix: "+" },
  { id: 3, label: "Projects Delivered", value: 1200, suffix: "+" },
  { id: 4, label: "Support Available", value: 24, suffix: "/7" },
];

function Counter({ from, to, duration = 2 }: { from: number; to: number; duration?: number }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(easeProgress * (to - from) + from));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function Section2TrustBar() {
  return (
    <section className="bg-[#1A1A1A] border-y border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-white/10">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col items-center justify-center text-center ${index === 0 || index === 2 ? 'border-none md:border-solid' : 'border-none'}`}
            >
              <div className="font-playfair text-4xl md:text-5xl lg:text-6xl text-[var(--color-gold)] mb-2">
                <Counter from={0} to={stat.value} />
                {stat.suffix}
              </div>
              <div className="font-source-sans text-sm md:text-base text-gray-400 uppercase tracking-widest font-semibold">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
