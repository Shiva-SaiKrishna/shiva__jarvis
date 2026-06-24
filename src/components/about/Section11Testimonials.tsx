"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Vikram Reddy",
    designation: "CTO, TechNova Solutions",
    review: "Srinivasa Computers transformed our entire server infrastructure with zero downtime. Their attention to detail and post-installation support is unmatched in the region.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
  },
  {
    name: "Meera Krishnan",
    designation: "Operations Head, FinServe India",
    review: "We rely heavily on their AMC services. Their proactive monitoring means issues are resolved before we even notice them. Highly recommended.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
  },
  {
    name: "Arjun Patel",
    designation: "Director, Global Logistics",
    review: "The biometric and surveillance systems they deployed across our warehouses have been flawless. True professionals from consultation to execution.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
  },
  {
    name: "Sunita Rao",
    designation: "Principal, Oakridge Academy",
    review: "They completely revamped our campus networking and computer labs. The hardware is top-notch and the pricing was extremely competitive.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
  },
];

export default function Section11Testimonials() {
  return (
    <section className="py-24 lg:py-32 bg-[#0B0B0C] overflow-hidden border-t border-[#23262D]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16">
        <span className="font-inter text-[10px] font-bold text-[var(--color-gold)] uppercase tracking-widest mb-3 block">
          CLIENT ENDORSEMENTS
        </span>
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white leading-tight">
          Trusted by <span className="italic text-[#A1A1AA]">Industry Leaders</span>
        </h2>
      </div>

      <div className="relative flex overflow-x-hidden group">
        <div className="animate-marquee flex gap-6 whitespace-nowrap group-hover:[animation-play-state:paused]">
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <div 
              key={index} 
              className="w-[400px] md:w-[450px] flex-shrink-0 bg-[#16181D] border border-[#23262D] rounded-sm p-8 whitespace-normal"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[var(--color-gold)] text-[var(--color-gold)]" />
                ))}
              </div>
              <p className="font-source-sans text-[#A1A1AA] text-lg italic leading-relaxed mb-8">
                &quot;{testimonial.review}&quot;
              </p>
              <div className="flex items-center gap-4 border-t border-[#23262D] pt-6">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={48}
                  height={48}
                  className="rounded-full object-cover"
                />
                <div>
                  <h4 className="font-playfair font-bold text-white text-lg">{testimonial.name}</h4>
                  <p className="font-inter text-xs text-[var(--color-gold)] uppercase tracking-widest">{testimonial.designation}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* CSS for marquee */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}} />
    </section>
  );
}
