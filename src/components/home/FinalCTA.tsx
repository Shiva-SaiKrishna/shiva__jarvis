"use client";

export default function FinalCTA() {
  return (
    <section className="bg-[var(--color-blue-500)] py-20 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 -skew-x-12 transform origin-top z-0 pointer-events-none"></div>

      <div className="container relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h2 className="text-white mb-2">
            Ready to upgrade your business equipment?
          </h2>
          <p className="text-white/80 text-lg">
            Get a free demo and personalized quote — no obligation.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
          <a
            href="https://wa.me/919440502488"
            target="_blank"
            rel="noreferrer"
            className="btn bg-[#25D366] hover:bg-[#128C7E] text-white border-none"
          >
            WhatsApp Now
          </a>
          <a
            href="tel:9440502488"
            className="btn bg-white hover:bg-gray-50 text-[var(--color-blue-500)] border-none"
          >
            Call: 9440502488
          </a>
        </div>
      </div>
    </section>
  );
}
