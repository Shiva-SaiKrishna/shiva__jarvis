"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    company: "Tech Mahindra",
    content: "Srinivasa Computers provided our enterprise with top-tier workstations. Their AMC service is flawless and their response time is unparalleled.",
    rating: 5,
  },
  {
    name: "Anita Desai",
    company: "Creative Studios",
    content: "The premium laptops we purchased completely transformed our creative workflow. The gold standard in customer service and hardware reliability.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    company: "Global Logistics",
    content: "We overhauled our entire networking infrastructure with their expertise. Exceptional quality, transparent pricing, and robust security solutions.",
    rating: 5,
  },
  {
    name: "Priya Reddy",
    company: "Architectural Firm",
    content: "Our rendering times were cut in half thanks to the custom workstations they built for us. A truly professional and luxurious purchasing experience.",
    rating: 5,
  },
];

export default function Section9Testimonials() {
  // Duplicate array to create a seamless infinite loop
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section className="py-24 bg-[#121212] border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-playfair text-4xl md:text-5xl text-white font-bold mb-4"
        >
          Client <span className="text-[var(--color-gold)] italic">Testimonials</span>
        </motion.h2>
      </div>

      <div className="relative w-full overflow-hidden flex">
        {/* Left/Right Fade Masks */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#121212] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#121212] to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-8 px-4"
          animate={{ x: ["0%", "-33.333333%"] }}
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
        >
          {duplicatedTestimonials.map((testimonial, index) => (
            <div
              key={index}
              className="w-[350px] md:w-[450px] flex-shrink-0 p-8 md:p-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-sm"
            >
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[var(--color-gold)] text-[var(--color-gold)]" />
                ))}
              </div>
              <p className="font-source-sans text-gray-300 text-lg leading-relaxed mb-8 italic">
                &quot;{testimonial.content}&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#1A1A1A] border border-[var(--color-gold)] flex items-center justify-center">
                  <span className="font-playfair text-[var(--color-gold)] text-xl font-bold">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="font-inter text-white font-bold text-sm tracking-wide">{testimonial.name}</h4>
                  <span className="font-source-sans text-gray-400 text-xs uppercase tracking-widest">{testimonial.company}</span>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
