"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ServiceBanners() {
  return (
    <section className="py-24 bg-white">
      <div className="container grid-12 md:grid-cols-2 gap-8">
        {/* Cash Management Banner */}
        <div className="p-12 flex flex-col md:flex-row items-center gap-8 shadow-md" style={{ backgroundColor: 'var(--color-blue-500)' }}>
          <div className="w-32 h-32 bg-white/10 flex items-center justify-center flex-shrink-0 rounded-full">
            <Image
              src="/ease-1000.png"
              alt="Cash Counter"
              width={80}
              height={80}
              className="object-contain drop-shadow-xl"
            />
          </div>
          <div className="text-center md:text-left">
            <p className="text-[11px] font-bold text-white/70 uppercase tracking-widest mb-2">
              Cash Management
            </p>
            <h3 className="text-white mb-3">
              Professional Cash Counters
            </h3>
            <p className="text-white/90 mb-6">
              UV, MG, IR detection — perfect for banks, shops & businesses.
            </p>
            <Link
              className="btn bg-white" style={{ color: 'var(--color-blue-500)', border: 'none' }}
              href="/products"
            >
              Shop Now <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>

        {/* Security Solutions Banner */}
        <div className="p-12 flex flex-col md:flex-row items-center gap-8 shadow-md" style={{ backgroundColor: 'var(--color-gray-900)' }}>
          <div className="w-32 h-32 bg-white/5 flex items-center justify-center flex-shrink-0 rounded-full">
            <Image
              src="/cpplus_dome_camera.png"
              alt="CCTV"
              width={80}
              height={80}
              className="object-contain drop-shadow-xl"
            />
          </div>
          <div className="text-center md:text-left">
            <p className="text-[11px] font-bold text-white/50 uppercase tracking-widest mb-2">
              Security Solutions
            </p>
            <h3 className="text-white mb-3">
              CCTV & Surveillance
            </h3>
            <p className="text-white/70 mb-6">
              CP Plus, Hikvision & Dahua — installation included.
            </p>
            <Link
              className="btn btn-primary"
              href="/products"
            >
              Learn More <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
