"use client";

import { useState } from "react";
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  Send, 
  CheckCircle2,
  Clock
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import ScrollReveal from "@/shared/components/ui/ScrollReveal";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { error: dbError } = await supabase.from("enquiries").insert([
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          phone: formData.phone,
          status: "new",
        },
      ]);

      if (dbError) throw dbError;
      setSubmitted(true);
    } catch (err: any /* eslint-disable-line @typescript-eslint/no-explicit-any */) {
      setError(err.message || "Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#121212] min-h-screen pb-24 text-white">
      {/* Header */}
      <div className="bg-[#1A1A1A] text-white pt-24 pb-40 relative overflow-hidden border-b border-white/5">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <p className="text-[10px] font-inter font-bold text-[var(--color-gold)] uppercase tracking-widest mb-4">
              Get In Touch
            </p>
            <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-6 leading-tight">
              Contact Our <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-gold)] to-yellow-600 italic">Expert Team.</span>
            </h1>
            <p className="text-lg text-gray-400 font-source-sans leading-relaxed max-w-2xl">
              Whether you need enterprise IT hardware, immediate technical support, or to schedule an AMC consultation, we are ready to assist you.
            </p>
          </div>
        </div>
      </div>

      <ScrollReveal delay={0.1}>
      <div className="container mx-auto px-6 -mt-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-[#1A1A1A] p-10 border border-white/5 shadow-2xl rounded-sm">
              <div className="w-12 h-12 bg-[#121212] border border-white/5 flex items-center justify-center mb-6 rounded-sm">
                <MapPin className="w-5 h-5 text-[var(--color-gold)]" />
              </div>
              <h3 className="text-xs font-inter font-bold text-white uppercase tracking-widest mb-3">Head Office</h3>
              <p className="text-sm text-gray-400 font-source-sans leading-relaxed">
                Pragathi Nagar, S.R. Mallaiah Complex,<br />
                Beside Kapila Hotel,<br />
                Nizamabad, Telangana 503003
              </p>
            </div>

            <div className="bg-[#1A1A1A] p-10 border border-white/5 shadow-2xl rounded-sm">
              <div className="w-12 h-12 bg-[#121212] border border-white/5 flex items-center justify-center mb-6 rounded-sm">
                <Clock className="w-5 h-5 text-[var(--color-gold)]" />
              </div>
              <h3 className="text-xs font-inter font-bold text-white uppercase tracking-widest mb-3">Business Hours</h3>
              <div className="space-y-3 text-sm text-gray-400 font-source-sans">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span>Monday - Saturday</span>
                  <span className="text-white font-bold">10:00 AM - 8:30 PM</span>
                </div>
                <div className="flex justify-between items-center pt-1">
                  <span>Sunday</span>
                  <span className="text-red-400 font-bold">Closed</span>
                </div>
              </div>
            </div>

            <div className="bg-[var(--color-gold)] text-[#121212] p-10 shadow-2xl rounded-sm">
              <h3 className="text-xs font-inter font-bold uppercase tracking-widest mb-8 opacity-80 border-b border-[#121212]/10 pb-4">Quick Connect</h3>
              
              <div className="space-y-6">
                <a href="tel:+919440502488" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-[#121212]/10 rounded-sm flex items-center justify-center group-hover:bg-[#121212] transition-colors">
                    <Phone className="w-5 h-5 text-[#121212] group-hover:text-[var(--color-gold)]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-inter font-bold uppercase tracking-widest opacity-80">Call Us</p>
                    <p className="font-playfair font-bold text-lg">+91 94405 02488</p>
                  </div>
                </a>
                
                <a href="mailto:srinivasacomputers@hotmail.com" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-[#121212]/10 rounded-sm flex items-center justify-center group-hover:bg-[#121212] transition-colors">
                    <Mail className="w-5 h-5 text-[#121212] group-hover:text-[var(--color-gold)]" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[10px] font-inter font-bold uppercase tracking-widest opacity-80">Email Us</p>
                    <p className="font-source-sans font-bold text-sm truncate">srinivasacomputers@hotmail.com</p>
                  </div>
                </a>

                <a href="https://wa.me/919440502488" target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-[#121212]/10 rounded-sm flex items-center justify-center group-hover:bg-[#25D366] transition-colors">
                    <MessageCircle className="w-5 h-5 text-[#121212] group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] font-inter font-bold uppercase tracking-widest opacity-80">WhatsApp</p>
                    <p className="font-source-sans font-bold text-sm">Chat with an Expert</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-2">
            <div className="bg-[#1A1A1A] p-8 md:p-14 border border-white/5 shadow-2xl rounded-sm">
              <h2 className="text-3xl font-playfair font-bold text-white mb-10">Send an Inquiry</h2>

              {submitted ? (
                <div className="text-center py-20">
                  <div className="w-24 h-24 bg-[#121212] border border-[var(--color-gold)] rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(212,175,55,0.15)]">
                    <CheckCircle2 className="w-10 h-10 text-[var(--color-gold)]" />
                  </div>
                  <h3 className="text-3xl font-playfair font-bold text-white mb-4">Message Sent</h3>
                  <p className="text-gray-400 font-source-sans mb-10 max-w-md mx-auto text-lg leading-relaxed">
                    Thank you for reaching out. A representative will get back to you shortly to discuss your requirements.
                  </p>
                  <button onClick={() => setSubmitted(false)} className="px-8 py-3 bg-transparent border border-white/20 text-white font-inter text-xs font-bold uppercase tracking-widest hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors rounded-sm">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-[10px] font-inter font-bold text-gray-500 uppercase tracking-widest mb-3">Full Name *</label>
                      <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-[#121212] border border-white/10 p-4 rounded-sm text-sm outline-none focus:border-[var(--color-gold)] text-white font-source-sans transition-colors" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-inter font-bold text-gray-500 uppercase tracking-widest mb-3">Email Address *</label>
                      <input required type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full bg-[#121212] border border-white/10 p-4 rounded-sm text-sm outline-none focus:border-[var(--color-gold)] text-white font-source-sans transition-colors" placeholder="john@company.com" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-[10px] font-inter font-bold text-gray-500 uppercase tracking-widest mb-3">Phone Number *</label>
                      <input required type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full bg-[#121212] border border-white/10 p-4 rounded-sm text-sm outline-none focus:border-[var(--color-gold)] text-white font-source-sans transition-colors" placeholder="+91 98765 43210" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-inter font-bold text-gray-500 uppercase tracking-widest mb-3">Subject *</label>
                      <input required type="text" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} className="w-full bg-[#121212] border border-white/10 p-4 rounded-sm text-sm outline-none focus:border-[var(--color-gold)] text-white font-source-sans transition-colors" placeholder="Hardware Inquiry, AMC, etc." />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-inter font-bold text-gray-500 uppercase tracking-widest mb-3">Your Message *</label>
                    <textarea required rows={5} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full bg-[#121212] border border-white/10 p-4 rounded-sm text-sm outline-none focus:border-[var(--color-gold)] text-white font-source-sans transition-colors resize-none" placeholder="How can we help you?"></textarea>
                  </div>

                  {error && <p className="text-red-400 text-xs font-inter font-bold">{error}</p>}

                  <button type="submit" disabled={loading} className="w-full md:w-auto px-12 py-4 flex items-center justify-center gap-3 bg-[var(--color-gold)] text-[#121212] font-inter text-xs font-bold uppercase tracking-widest transition-colors hover:bg-white rounded-sm">
                    {loading ? "Sending..." : "Submit Inquiry"} <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
      </ScrollReveal>

      {/* Map Section */}
      <div className="mt-32 h-[500px] w-full border-t border-white/5 relative">
        <div className="absolute inset-0 bg-[#121212]/20 pointer-events-none z-10"></div>
        <iframe
          src="https://maps.google.com/maps?q=Pragathi+Nagar+S+R+Mallaiah+COMPLEX+sri+srinivasa+computers+,+beside+Kapila+HOTEL,+Nizamabad,+Telangana+503003&t=&z=15&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale opacity-80 hover:opacity-100 hover:grayscale-0 transition-all duration-700 relative z-0"
        ></iframe>
      </div>
    </div>
  );
}
