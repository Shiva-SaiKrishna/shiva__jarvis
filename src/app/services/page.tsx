"use client";

import { useState } from "react";
import Image from "next/image";
import { 
  Laptop, 
  Printer, 
  Camera, 
  Network, 
  ShieldAlert, 
  Calendar,
  CheckCircle2
} from "lucide-react";
import ScrollReveal from "@/shared/components/ui/ScrollReveal";

export default function ServicesPage() {
  const [formState, setFormState] = useState({ submitted: false, loading: false });

  const services = [
    {
      id: "laptop",
      title: "Laptop & Desktop Repair",
      desc: "Component-level repairs, screen replacements, SSD upgrades, and OS troubleshooting for all major brands including HP, Dell, and Lenovo.",
      icon: Laptop,
      features: ["Chip-level Diagnostics", "Genuine OEM Parts", "Same Day Service"]
    },
    {
      id: "printer",
      title: "Printer Service & Toner",
      desc: "Complete maintenance for LaserJet and InkTank printers. We fix paper jams, connectivity issues, and provide high-quality toner refilling.",
      icon: Printer,
      features: ["LaserJet Experts", "Drum Replacements", "Toner Refills"]
    },
    {
      id: "cctv",
      title: "CCTV Installation",
      desc: "End-to-end IP & Analog surveillance solutions for homes and businesses. Real-time remote viewing configuration included.",
      icon: Camera,
      features: ["Site Survey", "DVR/NVR Setup", "Mobile App Config"]
    },
    {
      id: "network",
      title: "Networking Setup",
      desc: "Structured cabling, router configurations, and secure Wi-Fi deployment for offices. Eliminate dead zones and secure your data.",
      icon: Network,
      features: ["Cat6 Cabling", "Firewall Setup", "Server Racks"]
    },
    {
      id: "amc",
      title: "AMC Support",
      desc: "Annual Maintenance Contracts to ensure your IT infrastructure never fails. Proactive health checks and priority incident response.",
      icon: ShieldAlert,
      features: ["Preventive Maintenance", "Priority Support", "Reduced Downtime"]
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState({ ...formState, loading: true });
    setTimeout(() => setFormState({ submitted: true, loading: false }), 1500);
  };

  return (
    <div className="min-h-screen pb-24 text-white relative">
      <div className="fixed inset-0 z-0 opacity-100 pointer-events-none">
        <Image 
          src="/images/boy_working_tech.png" 
          alt="Tech Background" 
          fill 
          priority
          sizes="100vw"
          className="object-cover" 
        />
      </div>
      <div className="fixed inset-0 z-0 bg-black/40" />

      <div className="relative z-10">
      {/* Hero Section */}
      <div className="pt-24 pb-32 relative overflow-hidden border-b border-white/5">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <p className="text-[10px] font-inter font-bold text-[var(--color-gold)] uppercase tracking-widest mb-4">
              Enterprise Services
            </p>
            <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-6 leading-tight">
              Expert Solutions. <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-gold)] to-yellow-600 italic">Zero Downtime.</span>
            </h1>
            <p className="text-lg text-gray-400 font-source-sans leading-relaxed mb-8 max-w-2xl">
              From hardware repairs to comprehensive network deployments, our certified engineers provide rapid, reliable service to keep your business running smoothly.
            </p>
          </div>
        </div>
      </div>

      <ScrollReveal delay={0.1}>
      <div className="container mx-auto px-6 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Services List */}
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-sm font-inter font-bold uppercase tracking-widest text-white mb-8 border-b border-white/10 pb-4">Our Capabilities</h2>
            
            <div className="space-y-6">
              {services.map((service) => (
                <ScrollReveal key={service.id} delay={0.1}>
                  <div className="bg-black/60 backdrop-blur-sm border border-white/5 p-8 rounded-sm hover:border-[var(--color-gold)] transition-all group flex flex-col md:flex-row gap-8">
                    <div className="shrink-0">
                      <div className="w-16 h-16 bg-[#121212] border border-white/5 rounded-sm flex items-center justify-center group-hover:bg-[var(--color-gold)] transition-colors">
                        <service.icon className="w-8 h-8 text-gray-500 group-hover:text-[#121212] transition-colors" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-playfair font-bold text-white mb-3 group-hover:text-[var(--color-gold)] transition-colors">{service.title}</h3>
                      <p className="text-sm text-gray-400 font-source-sans mb-6 leading-relaxed">
                        {service.desc}
                      </p>
                      <div className="flex flex-wrap gap-4">
                        {service.features.map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs font-inter text-gray-300">
                            <CheckCircle2 className="w-4 h-4 text-[var(--color-gold)]" />
                            {feat}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}

            </div>
          </div>

          {/* Sticky Booking Form */}
          <div className="lg:col-span-1">
            <div className="bg-black/60 backdrop-blur-sm border border-white/5 p-8 rounded-sm shadow-2xl sticky top-32">
              <h3 className="text-xl font-playfair font-bold text-white mb-6 flex items-center gap-3 border-b border-white/10 pb-4">
                <Calendar className="w-6 h-6 text-[var(--color-gold)]" />
                Book a Technician
              </h3>

              {formState.submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-[#121212] border border-[var(--color-gold)] rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-[var(--color-gold)]" />
                  </div>
                  <h4 className="font-playfair text-xl text-white mb-2">Request Received</h4>
                  <p className="text-sm text-gray-400 font-source-sans mb-6">Our team will contact you within 30 minutes to confirm your appointment.</p>
                  <button onClick={() => setFormState({submitted: false, loading: false})} className="text-xs font-inter font-bold text-[var(--color-gold)] uppercase tracking-widest hover:underline">
                    Book Another Service
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-inter font-bold text-gray-500 uppercase tracking-widest mb-2">Service Type</label>
                    <select className="w-full bg-[#121212] border border-white/10 p-3.5 rounded-sm text-sm outline-none focus:border-[var(--color-gold)] text-white cursor-pointer font-source-sans">
                      {services.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                      <option value="other">Other Inquiry</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-inter font-bold text-gray-500 uppercase tracking-widest mb-2">Your Name</label>
                    <input required type="text" className="w-full bg-[#121212] border border-white/10 p-3.5 rounded-sm text-sm outline-none focus:border-[var(--color-gold)] text-white font-source-sans" placeholder="Company or Full Name" />
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-inter font-bold text-gray-500 uppercase tracking-widest mb-2">Phone Number</label>
                    <input required type="tel" className="w-full bg-[#121212] border border-white/10 p-3.5 rounded-sm text-sm outline-none focus:border-[var(--color-gold)] text-white font-source-sans" placeholder="+91 98765 43210" />
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-inter font-bold text-gray-500 uppercase tracking-widest mb-2">Issue Description</label>
                    <textarea required rows={3} className="w-full bg-[#121212] border border-white/10 p-3.5 rounded-sm text-sm outline-none focus:border-[var(--color-gold)] text-white font-source-sans resize-none" placeholder="Briefly describe the problem..."></textarea>
                  </div>

                  <button type="submit" disabled={formState.loading} className="w-full text-center flex items-center justify-center gap-2 px-6 py-4 bg-[var(--color-gold)] text-[#121212] font-inter text-xs font-bold uppercase tracking-widest transition-colors hover:bg-white rounded-sm mt-4">
                    {formState.loading ? "Submitting..." : "Request Service"}
                  </button>
                  
                  <p className="text-[10px] font-inter text-gray-500 text-center mt-6 uppercase tracking-widest leading-relaxed">
                    Or call us directly at <br/> <a href="tel:+919440502488" className="text-[var(--color-gold)] font-bold mt-1 inline-block hover:text-white transition-colors">+91 94405 02488</a>
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
      </ScrollReveal>
      </div>
    </div>
  );
}
