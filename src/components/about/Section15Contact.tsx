"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";
import ScrollReveal from "@/shared/components/ui/ScrollReveal";

const contactInfo = [
  {
    icon: MapPin,
    title: "Corporate Headquarters",
    content: "Shop No. 12, Tech Plaza, Station Road, Nizamabad, Telangana 503001",
  },
  {
    icon: Phone,
    title: "Direct Support Hotline",
    content: "+91 98765 43210\n+91 98765 43211",
  },
  {
    icon: Mail,
    title: "Enterprise Inquiries",
    content: "enterprise@srinivasacomputers.com\nsupport@srinivasacomputers.com",
  },
  {
    icon: Clock,
    title: "Operating Hours",
    content: "Monday - Saturday: 9:00 AM - 8:00 PM\nSunday: Priority AMC Support Only",
  },
];

export default function Section15Contact() {
  return (
    <section className="py-24 lg:py-32 bg-[#0B0B0C] relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left: Contact Info */}
          <div className="flex flex-col">
            <ScrollReveal direction="up">
              <span className="font-inter text-[10px] font-bold text-[var(--color-gold)] uppercase tracking-widest mb-3 block">
                GET IN TOUCH
              </span>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Connect With Our <br />
                <span className="italic text-[#A1A1AA]">Experts</span>
              </h2>
              <p className="font-source-sans text-[#A1A1AA] text-lg leading-relaxed mb-12">
                Whether you need a complete infrastructure overhaul or urgent hardware support, our certified engineers are ready to assist you.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <ScrollReveal key={index} direction="up" delay={index * 0.1}>
                    <div className="bg-[#111214] border border-[#23262D] rounded-sm p-6 hover:border-[var(--color-gold)] transition-colors h-full">
                      <Icon className="w-6 h-6 text-[var(--color-gold)] mb-4" />
                      <h4 className="font-playfair font-bold text-white text-lg mb-2">{info.title}</h4>
                      <p className="font-source-sans text-[#A1A1AA] whitespace-pre-line text-sm">
                        {info.content}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          {/* Right: Map Placeholder / Visual */}
          <ScrollReveal direction="left" delay={0.2}>
            <div className="w-full h-[400px] lg:h-[600px] rounded-sm overflow-hidden border border-[#23262D] relative bg-[#16181D]">
              {/* Google Maps iframe */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d121477.85966683884!2d78.026857!3d18.6756854!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcc0f61d532aef5%3A0x6b86d9a1f2fc331e!2sNizamabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 z-0"
                tabIndex={-1}
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 z-20 pointer-events-none" />
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
