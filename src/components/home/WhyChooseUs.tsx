"use client";

import { ShieldCheck, Cog, Truck, Headphones } from "lucide-react";

const features = [
  {
    title: "Genuine Products",
    desc: "100% authentic brands with manufacturer warranty on every product.",
    icon: ShieldCheck,
  },
  {
    title: "Expert AMC Service",
    desc: "Annual maintenance contracts to keep your machines running at peak performance.",
    icon: Cog,
  },
  {
    title: "Fast Delivery",
    desc: "Same-day delivery and installation available across Nizamabad district.",
    icon: Truck,
  },
  {
    title: "24/7 Support",
    desc: "Dedicated technical support team always ready to help you.",
    icon: Headphones,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <p className="text-[11px] font-bold text-[var(--color-blue-500)] uppercase tracking-[0.2em] mb-4">
            Why Us
          </p>
          <h2 className="mb-4">
            Why Choose Srinivasa Computers?
          </h2>
          <p className="text-[var(--color-gray-800)] max-w-2xl mx-auto">
            Partner with Nizamabad&apos;s leading IT hardware and cash management supplier.
          </p>
        </div>

        <div className="grid-12 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f) => (
            <div
              key={f.title}
              className="card p-8 group hover:border-[var(--color-blue-500)] transition-all duration-300"
            >
              <div className="text-[var(--color-blue-500)] mb-6 group-hover:scale-110 transition-transform bg-[var(--color-blue-50)] w-16 h-16 rounded-full flex items-center justify-center">
                <f.icon className="w-8 h-8" />
              </div>
              <h3 className="mb-3">
                {f.title}
              </h3>
              <p className="text-[var(--color-gray-800)] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
