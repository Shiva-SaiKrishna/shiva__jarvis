"use client";

import { motion } from "framer-motion";

const milestones = [
  {
    year: "1998",
    title: "The Foundation",
    description: "Established with a vision to provide uncompromising computing power and precision service to businesses in the region.",
  },
  {
    year: "2005",
    title: "Exponential Growth",
    description: "Expanded our portfolio to include enterprise-grade security and advanced networking infrastructure solutions.",
  },
  {
    year: "2015",
    title: "Regional Expansion",
    description: "Opened new service centers, establishing ourselves as the premier IT hardware partner across Telangana.",
  },
  {
    year: "2024",
    title: "Modern Innovation",
    description: "Embracing the future with next-generation AI workstations, comprehensive AMC services, and luxury digital experiences.",
  },
];

export default function Section6Story() {
  return (
    <section className="py-16 bg-[var(--surface-a)] relative overflow-hidden">
      {/* Horizontal Separators */}
      <div className="absolute top-0 inset-x-0 h-px bg-[var(--line-subtle)]" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-[var(--line-subtle)]" />
      
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="border border-[var(--border-subtle)] rounded-lg p-8 md:p-16 relative overflow-hidden">
          {/* Background Image */}
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center opacity-50"
            style={{ backgroundImage: "url('/images/legacy-bg.png')" }}
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 z-0 bg-[var(--surface-card)]/60" />
          
          {/* Content Wrapper */}
          <div className="relative z-10">
            <div className="text-center mb-16">
            <span className="font-source-sans text-xs uppercase tracking-widest text-[var(--color-gold)] mb-2 block">Company History</span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-playfair text-4xl md:text-5xl text-white font-bold mb-4"
            >
              Our <span className="text-[var(--color-gold)] italic">Legacy</span>
            </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-source-sans text-gray-400 text-lg max-w-2xl mx-auto"
          >
            A timeline of relentless dedication to technological excellence and customer satisfaction.
          </motion.p>
        </div>

        <div className="relative">
          {/* Subtle radial spotlight following the timeline */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-32 bg-[var(--color-gold)]/5 blur-3xl -translate-x-1/2 pointer-events-none" />

          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[var(--border-subtle)] md:-translate-x-1/2" />

          <div className="space-y-12">
            {milestones.map((milestone, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className="relative flex flex-col md:flex-row items-center">
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-[var(--color-gold)] rounded-full -translate-x-[5.5px] md:-translate-x-1/2 ring-4 ring-[var(--surface-card)] z-10" />

                  {/* Content Container */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pr-16 md:text-right' : 'md:pl-16 md:ml-auto'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="bg-[var(--surface-b)] border border-[var(--border-subtle)] p-8 rounded-sm hover:border-[var(--color-gold)] transition-colors duration-500"
                    >
                      <span className="font-inter text-[var(--color-gold)] font-bold tracking-widest text-sm mb-2 block">
                        {milestone.year}
                      </span>
                      <h3 className="font-playfair text-2xl text-white mb-3">
                        {milestone.title}
                      </h3>
                      <p className="font-source-sans text-gray-400 leading-relaxed">
                        {milestone.description}
                      </p>
                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
