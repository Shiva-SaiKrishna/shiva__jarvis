"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { useLenis } from "lenis/react";

export default function Footer() {
  const pathname = usePathname();
  const lenis = useLenis();

  if (pathname?.startsWith("/admin")) {
    return null;
  }
  return (
    <footer className="relative z-20 bg-[#0A0A0A] pt-24 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link 
              href="/" 
              className="inline-block mb-6"
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  if (lenis) {
                    lenis.scrollTo(0);
                  } else {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }
              }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 relative flex items-center justify-center shrink-0 rounded-sm bg-gradient-to-br from-[#2a2a2a] to-[#111] border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_4px_10px_rgba(0,0,0,0.5)] overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none"></div>
                  <span 
                    className="font-black text-xl tracking-tighter relative z-10"
                    style={{
                      background: "linear-gradient(135deg, #FFD700 0%, #D4AF37 50%, #996515 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      filter: "drop-shadow(0px 2px 2px rgba(0,0,0,0.8))"
                    }}
                  >
                    SC
                  </span>
                </div>
                <div>
                  <div className="text-xl font-playfair font-bold text-white leading-none tracking-tight">
                    SRINIVASA <span className="text-[var(--color-gold)] italic">COMPUTERS</span>
                  </div>
                  <div className="text-[10px] text-gray-500 font-source-sans font-bold leading-none mt-1 uppercase tracking-widest">
                    Premium Technology Solutions
                  </div>
                </div>
              </div>
            </Link>
            <p className="font-source-sans text-gray-400 text-sm leading-relaxed mb-6 pr-4">
              Setting the gold standard in enterprise computing, industrial cash handling, and secure networking infrastructure since 1998.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors font-bold text-xs">
                FB
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors font-bold text-xs">
                X
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors font-bold text-xs">
                IG
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors font-bold text-xs">
                IN
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-inter text-white font-bold text-sm uppercase tracking-widest mb-6 border-b border-white/10 pb-4 inline-block w-full">
              Explore
            </h4>
            <ul className="space-y-3 font-source-sans text-sm text-gray-400">
              {['About Us', 'Our Products', 'Enterprise Services', 'Client Testimonials', 'News & Insights', 'Contact Support'].map((link) => (
                <li key={link}>
                  <Link href="#" className="hover:text-[var(--color-gold)] transition-colors flex items-center gap-2 group">
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-5 group-hover:ml-0 transition-all text-[var(--color-gold)]" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-inter text-white font-bold text-sm uppercase tracking-widest mb-6 border-b border-white/10 pb-4 inline-block w-full">
              Reach Us
            </h4>
            <ul className="space-y-4 font-source-sans text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[var(--color-gold)] shrink-0 mt-0.5" />
                <span>Beside Kapila Hotel, Hyd-Road, Pragati Nagar, Nizamabad, Telangana</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[var(--color-gold)] shrink-0" />
                <a href="tel:9440502488" className="hover:text-[var(--color-gold)] transition-colors">9440502488</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[var(--color-gold)] shrink-0" />
                <a href="mailto:srinivasasomputers@hotmail.com" className="hover:text-[var(--color-gold)] transition-colors break-all">srinivasasomputers@hotmail.com</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-inter text-white font-bold text-sm uppercase tracking-widest mb-6 border-b border-white/10 pb-4 inline-block w-full">
              Newsletter
            </h4>
            <p className="font-source-sans text-sm text-gray-400 mb-4">
              Subscribe to receive updates on premium releases and enterprise solutions.
            </p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-[#121212] border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-[var(--color-gold)] transition-colors placeholder:text-gray-600"
              />
              <button
                type="submit"
                className="w-full bg-[var(--color-gold)] text-[#121212] font-inter font-bold uppercase tracking-widest text-xs py-3 hover:bg-white transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-source-sans text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Srinivasa Computers. All rights reserved.
          </p>
          <div className="flex items-center gap-6 font-source-sans text-xs text-gray-500">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Legal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
