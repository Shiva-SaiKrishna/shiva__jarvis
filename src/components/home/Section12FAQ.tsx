"use client";

import React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

const faqs = [
  {
    value: "item-1",
    question: "Do you offer enterprise-level AMC (Annual Maintenance Contracts)?",
    answer: "Yes, we provide comprehensive AMC services tailored for businesses of all sizes. Our contracts include proactive monitoring, guaranteed response times, and preventative hardware maintenance to ensure zero downtime."
  },
  {
    value: "item-2",
    question: "Are your products covered under official brand warranties?",
    answer: "Absolutely. As authorized partners for major brands like HP, Dell, Lenovo, and Apple, all our products come with full manufacturer warranties. We also assist with warranty claims directly."
  },
  {
    value: "item-3",
    question: "Can you design custom networking infrastructures?",
    answer: "Yes, our certified engineers specialize in designing, deploying, and securing enterprise networking environments, including server setups, structured cabling, and advanced CCTV integrations."
  },
  {
    value: "item-4",
    question: "Do you provide on-site repair services?",
    answer: "Yes, for our enterprise clients and AMC partners, we provide rapid on-site diagnostics and repair services to minimize operational disruptions."
  }
];

export default function Section12FAQ() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#121212]">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-50"
        style={{ backgroundImage: "url('/images/faq-bg.png')" }}
      />
      <div className="absolute inset-0 z-0 bg-[#0B0F14]/60" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-playfair text-4xl md:text-5xl text-white font-bold mb-4"
          >
            Frequently Asked <span className="text-[var(--color-gold)] italic">Questions</span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <Accordion.Root type="single" collapsible className="space-y-4">
            {faqs.map((faq) => (
              <Accordion.Item
                key={faq.value}
                value={faq.value}
                className="bg-[var(--surface-card)]/60 backdrop-blur-md border border-[var(--border-subtle)] rounded-sm overflow-hidden"
              >
                <Accordion.Header className="flex">
                  <Accordion.Trigger className="group flex-1 flex items-center justify-between p-6 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-gold)]">
                    <span className="font-playfair text-xl text-white group-hover:text-[var(--color-gold)] transition-colors duration-300">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className="w-5 h-5 text-gray-500 group-hover:text-[var(--color-gold)] transition-transform duration-300 ease-[cubic-bezier(0.87,_0,_0.13,_1)] group-data-[state=open]:rotate-180"
                    />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden text-gray-300 font-source-sans text-base bg-black/40 border-t border-[var(--border-subtle)] data-[state=open]:animate-slideDown data-[state=closed]:animate-slideUp">
                  <div className="p-6 leading-relaxed">
                    {faq.answer}
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </motion.div>
      </div>
    </section>
  );
}
