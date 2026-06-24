"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const milestones = [
  {
    year: "2005",
    title: "Company Founded",
    description: "Srinivasa Computers opened its doors as a dedicated hardware repair and retail center in Nizamabad, setting the foundation for reliable IT service.",
  },
  {
    year: "2010",
    title: "First Major Achievement",
    description: "Secured our first major enterprise contract, proving our capability to deploy and manage large-scale corporate infrastructure.",
  },
  {
    year: "2015",
    title: "Expansion Phase",
    description: "Expanded our offerings to include advanced networking solutions and state-of-the-art surveillance systems for local businesses.",
  },
  {
    year: "2018",
    title: "Regional Growth",
    description: "Became an authorized partner for global brands like HP and Dell, allowing us to deliver premium products at scale.",
  },
  {
    year: "2021",
    title: "Digital Transformation",
    description: "Launched our comprehensive AMC services division, shifting focus from reactive repairs to proactive IT management.",
  },
  {
    year: "2024",
    title: "Current Success",
    description: "Operating as the region's most trusted technology integrator, serving thousands of satisfied enterprise and retail clients.",
  },
];

export default function Section5Timeline() {
  const lineRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!lineRef.current || !containerRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(
      lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        transformOrigin: "top center",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          end: "bottom center",
          scrub: true,
        },
      }
    );
  }, []);

  return (
    <section className="py-24 lg:py-32 bg-[#111214] border-t border-[#23262D]">
      <div className="max-w-5xl mx-auto px-6 lg:px-8" ref={containerRef}>

        <div className="text-center mb-24">
          <span className="font-inter text-[10px] font-bold text-[var(--color-gold)] uppercase tracking-widest mb-3 block">
            OUR HISTORY
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
            The Timeline of Growth
          </h2>
        </div>

        <div className="relative">
          {/* Center Line Background */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[#23262D] -translate-x-1/2" />

          {/* Animated Center Line */}
          <div
            ref={lineRef}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[var(--color-gold)] -translate-x-1/2"
          />

          <div className="space-y-16">
            {milestones.map((milestone, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className="relative flex flex-col md:flex-row items-center justify-between w-full">

                  {/* Left Content (Empty on odd) */}
                  <div className={`w-full md:w-[45%] flex ${isEven ? 'md:justify-end text-left md:text-right' : 'md:hidden'}`}>
                    {isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="pl-12 md:pl-0 pr-0 md:pr-12 w-full"
                      >
                        <span className="font-inter font-bold text-4xl text-[var(--color-gold)] block mb-2">{milestone.year}</span>
                        <h3 className="font-playfair text-2xl font-bold text-white mb-3">{milestone.title}</h3>
                        <p className="font-source-sans text-[#A1A1AA] leading-relaxed">{milestone.description}</p>
                      </motion.div>
                    )}
                  </div>

                  {/* Center Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-[#111214] border-2 border-[var(--color-gold)] -translate-x-1/2 z-10 shadow-[0_0_15px_rgba(200,169,107,0.5)]" />

                  {/* Right Content (Empty on even) */}
                  <div className={`w-full md:w-[45%] flex ${!isEven ? 'justify-start text-left' : 'md:hidden'}`}>
                    {(!isEven || true) && ( // On mobile, we always render the content here if it wasn't rendered on the left
                      <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className={`pl-12 md:pl-12 w-full ${isEven ? 'block md:hidden' : ''}`}
                      >
                        <span className="font-inter font-bold text-4xl text-[var(--color-gold)] block mb-2">{milestone.year}</span>
                        <h3 className="font-playfair text-2xl font-bold text-white mb-3">{milestone.title}</h3>
                        <p className="font-source-sans text-[#A1A1AA] leading-relaxed">{milestone.description}</p>
                      </motion.div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
