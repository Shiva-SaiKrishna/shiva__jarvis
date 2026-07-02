import React from "react";

import Section1Hero from "@/components/about/Section1Hero";
import Section2Story from "@/components/about/Section2Story";
import Section3MissionVision from "@/components/about/Section3MissionVision";
import Section4CoreValues from "@/components/about/Section4CoreValues";
import Section5Timeline from "@/components/about/Section5Timeline";
import Section6Services from "@/components/about/Section6Services";
import Section7WhyChooseUs from "@/components/about/Section7WhyChooseUs";
import Section8Stats from "@/components/about/Section8Stats";
import Section9Team from "@/components/about/Section9Team";
import Section10Partners from "@/components/about/Section10Partners";
import Section11Testimonials from "@/components/about/Section11Testimonials";
import Section12Gallery from "@/components/about/Section12Gallery";
import Section13Community from "@/components/about/Section13Community";
import Section14FAQ from "@/components/about/Section14FAQ";
import Section15Contact from "@/components/about/Section15Contact";
import Section16CTA from "@/components/about/Section16CTA";

export const metadata = {
  title: "About Us | Srinivasa Computers",
  description: "Technology Built on Trust, Innovation, and Excellence. Discover the story, mission, and enterprise capabilities of Srinivasa Computers.",
  openGraph: {
    title: "About Us | Srinivasa Computers",
    description: "Technology Built on Trust, Innovation, and Excellence. Discover the story, mission, and enterprise capabilities of Srinivasa Computers.",
    url: "https://srinivasa-computers.com/about",
    images: [{ url: "/images/store-front.jpg", width: 1200, height: 630, alt: "Srinivasa Computers Storefront" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Srinivasa Computers",
    description: "Technology Built on Trust, Innovation, and Excellence. Discover the story, mission, and enterprise capabilities of Srinivasa Computers.",
    images: ["/images/store-front.jpg"],
  }
};

export default function AboutPage() {
  return (
    <div className="bg-[#0B0B0C] min-h-screen text-white font-sans selection:bg-[var(--color-gold)] selection:text-[#0B0B0C]">
      <Section1Hero />
      <Section2Story />
      <Section3MissionVision />
      <Section4CoreValues />
      <Section5Timeline />
      <Section6Services />
      <Section7WhyChooseUs />
      <Section8Stats />
      <Section9Team />
      <Section10Partners />
      <Section11Testimonials />
      <Section12Gallery />
      <Section13Community />
      <Section14FAQ />
      <Section15Contact />
      <Section16CTA />
    </div>
  );
}
