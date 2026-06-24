"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle, ArrowRight, Package } from "lucide-react";
import { Suspense } from "react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id");

  return (
    <div className="bg-[#1A1A1A] border border-white/10 p-12 text-center rounded-sm max-w-2xl mx-auto shadow-2xl relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none mix-blend-overlay" style={{
        backgroundImage: 'radial-gradient(circle at 50% 50%, var(--color-gold) 0%, transparent 50%)',
        backgroundSize: '100% 100%'
      }}></div>
      
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-24 h-24 bg-[#121212] border border-[var(--color-gold)]/30 rounded-full flex items-center justify-center mb-8 relative">
          <div className="absolute inset-0 bg-[var(--color-gold)] opacity-20 rounded-full animate-ping"></div>
          <CheckCircle className="w-12 h-12 text-[var(--color-gold)] relative z-10" />
        </div>

        <h1 className="text-4xl font-playfair font-bold text-white mb-4">Order Confirmed!</h1>
        <p className="text-gray-400 font-source-sans mb-2">
          Thank you for choosing Srinivasa Computers. Your order has been successfully placed.
        </p>
        
        {orderId && (
          <p className="text-sm font-bold text-gray-300 bg-[#121212] px-4 py-2 border border-white/10 rounded-sm mt-4 mb-8 font-inter uppercase tracking-widest">
            Order ID: <span className="text-[var(--color-gold)]">{orderId.substring(0, 8).toUpperCase()}</span>
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-6">
          <Link
            href="/products"
            className="px-8 py-4 flex items-center justify-center gap-3 bg-[var(--color-gold)] text-[#121212] font-inter text-xs font-bold uppercase tracking-widest transition-colors hover:bg-white rounded-sm shadow-[0_0_20px_rgba(212,175,55,0.15)] w-full sm:w-auto"
          >
            Continue Shopping <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/profile"
            className="px-8 py-4 flex items-center justify-center gap-3 bg-transparent border border-white/20 text-white font-inter text-xs font-bold uppercase tracking-widest hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors rounded-sm w-full sm:w-auto"
          >
            <Package className="w-4 h-4" /> Track Order
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <div className="bg-[#121212] min-h-screen pt-32 pb-20 px-6">
      <Suspense fallback={<div className="text-center text-white min-h-[50vh] flex items-center justify-center">Loading confirmation...</div>}>
        <SuccessContent />
      </Suspense>
    </div>
  );
}
