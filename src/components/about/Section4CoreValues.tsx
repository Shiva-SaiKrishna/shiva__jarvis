"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Heart, Award, CheckCircle2, TrendingUp } from "lucide-react";

const values = [
  {
    title: "Integrity",
    description: "Unwavering honesty and transparency in every transaction and consultation.",
    icon: Shield,
  },
  {
    title: "Innovation",
    description: "Constantly adapting to deploy the latest, most efficient technologies available.",
    icon: Zap,
  },
  {
    title: "Customer First",
    description: "Your business success and operational uptime dictate our priorities.",
    icon: Heart,
  },
  {
    title: "Quality",
    description: "Partnering exclusively with globally recognized, premium hardware brands.",
    icon: Award,
  },
  {
    title: "Reliability",
    description: "Delivering consistent, fail-safe IT solutions that you can depend on 24/7.",
    icon: CheckCircle2,
  },
  {
    title: "Continuous Growth",
    description: "Evolving our skills to stay ahead of the rapid curve of digital transformation.",
    icon: TrendingUp,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Section4CoreValues() {
  return (
    <section className="py-24 lg:py-32 bg-[#0B0B0C]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center mb-20">
          <span className="font-inter text-[10px] font-bold text-[var(--color-gold)] uppercase tracking-widest mb-3 block">
            THE PILLARS OF OUR SUCCESS
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
            Core Values
          </h2>
          <div className="w-16 h-1 bg-[var(--color-gold)] mx-auto" />
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative bg-[#111214] border border-[#23262D] rounded-sm p-8 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 hover:border-[var(--color-gold)] hover:shadow-2xl hover:shadow-[var(--color-gold)]/5"
              >
                <div className="w-12 h-12 rounded-sm bg-[#16181D] border border-[#23262D] flex items-center justify-center mb-6 group-hover:border-[var(--color-gold)]/50 transition-colors">
                  <Icon className="w-5 h-5 text-[#A1A1AA] group-hover:text-[var(--color-gold)] transition-colors" />
                </div>
                <h3 className="font-playfair text-2xl font-bold text-white mb-3 group-hover:text-[var(--color-gold)] transition-colors">
                  {value.title}
                </h3>
                <p className="font-source-sans text-[#A1A1AA] leading-relaxed">
                  {value.description}
                </p>
                
                {/* Accent line */}
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-[var(--color-gold)] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
