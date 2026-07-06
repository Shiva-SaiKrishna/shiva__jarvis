import GamingHero from "@/features/gaming/components/GamingHero";
import SetupCard3D from "@/features/gaming/components/SetupCard3D";
import { GamingSetup } from "@/features/gaming/types/gaming.schema";
import { createClient } from "@/lib/supabase/server";


export const dynamic = 'force-dynamic';

export default async function GamingLandingPage() {
  const supabase = await createClient();
  const { data: setups, error } = await supabase
    .from("products")
    .select("*")
    .ilike("category", "%Gaming%")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching setups:", error);
  }

  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  const allSetups: GamingSetup[] = setups ? setups.map((s: any) => {
    // Generate an image based on the name if not present in DB
    let img = "/images/gaming_hero_bg.png"; // Default
    const lower = s.name.toLowerCase();
    if (lower.includes("alienware m18")) img = "/images/pcs/premium_laptop_alienware.png";
    else if (lower.includes("alienware")) img = "/images/pcs/real_alienware.png";
    else if (lower.includes("rog zephyrus")) img = "/images/pcs/premium_laptop_rog.png";
    else if (lower.includes("rog")) img = "/images/pcs/real_rog.png";
    else if (lower.includes("razer blade")) img = "/images/pcs/premium_laptop_razer.png";
    else if (lower.includes("msi titan")) img = "/images/pcs/premium_laptop_msi.png";
    else if (lower.includes("legion")) img = "/images/pcs/premium_laptop_legion.png";
    else if (lower.includes("corsair")) img = "/images/pcs/real_corsair.png";
    else if (lower.includes("nzxt")) img = "/images/pcs/real_nzxt.png";
    else if (lower.includes("lenovo")) img = "/images/pcs/laptop_lenovo.png";
    else if (lower.includes("asus") || lower.includes("tuf")) img = "/images/pcs/laptop_asus.png";
    else if (lower.includes("acer") || lower.includes("nitro")) img = "/images/pcs/laptop_acer.png";
    else if (lower.includes("hp") || lower.includes("victus")) img = "/images/pcs/laptop_hp.png";
    else if (lower.includes("msi gf63") || lower.includes("thin")) img = "/images/pcs/laptop_msi_laptop.png";
    
    return {
      id: s.id,
      name: s.name,
      slug: s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: s.description || "Premium custom built gaming ecosystem.",
      theme: s.brand || "Custom Build",
      images: [img],
      performanceScore: 95,
      estimatedFps: {
        "1080p": 240,
        "1440p": 165,
        "4k": 80
      },
      basePrice: typeof s.price === 'string' ? parseFloat(s.price.replace(/[^\d.]/g, "")) || 150000 : Number(s.price),
      isFeatured: true,
      createdAt: s.created_at,
      updatedAt: s.created_at
    };
  }) : [];

  const featuredSetups = allSetups.filter(s => s.basePrice >= 100000);
  const budgetSetups = allSetups.filter(s => s.basePrice < 100000);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How long does it take to build a custom gaming PC?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Typically, custom gaming ecosystems are built, stress-tested, and shipped within 3-5 business days depending on part availability."
        }
      },
      {
        "@type": "Question",
        "name": "Do you stress test your custom gaming PCs?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, every system undergoes a rigorous 24-hour thermal and performance stress test to ensure 100% stability before delivery."
        }
      },
      {
        "@type": "Question",
        "name": "Can I pick specific components for my build?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. You can choose specific components, or let our experts recommend parts that offer the best compatibility and bottleneck-free performance."
        }
      }
    ]
  };

  return (
    <main className="min-h-screen bg-[#0A0A0C] relative">
      {/* Hardware-accelerated fixed background to prevent scrolling lag */}
      <div 
        className="fixed inset-0 w-full h-full z-0 bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(rgba(10,10,12,0.6), rgba(10,10,12,0.8)), url("/images/gaming_hero_bg.png")' }}
      />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="relative z-10">
        <GamingHero />

        <div className="relative w-full pb-24">
          {/* Gradient mask to blend smoothly with hero */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0C]/50 via-transparent to-[#0A0A0C]/80 z-0 pointer-events-none" />

          <section id="featured-setups" className="pt-24 px-6 max-w-7xl mx-auto relative z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-alienware-cyan)] to-transparent opacity-20" />
            
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-white font-orbitron uppercase tracking-widest mb-4">
                Featured <span className="text-[var(--color-alienware-cyan)]">Ecosystems</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Discover our meticulously crafted premium gaming setups, delivering maximum FPS and uncompromised performance.
              </p>
            </div>

            {featuredSetups.length === 0 ? (
              <div className="text-center text-gray-400 py-12">
                No featured ecosystems available yet. Check back soon!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredSetups.map((setup) => (
                  <SetupCard3D key={setup.id} setup={setup} />
                ))}
              </div>
            )}
          </section>

          {/* Budget Friendly Section */}
          <section id="budget-setups" className="pt-32 px-6 max-w-7xl mx-auto relative z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#4ade80] to-transparent opacity-20" />
            
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-white font-orbitron uppercase tracking-widest mb-4">
                Budget <span className="text-[#4ade80]">Friendly</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                High-performance gaming laptops and setups under ₹1,00,000. Perfect for competitive gaming without breaking the bank.
              </p>
            </div>

            {budgetSetups.length === 0 ? (
              <div className="text-center text-gray-400 py-12">
                No budget ecosystems available right now. Check back soon!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {budgetSetups.map((setup) => (
                  <SetupCard3D key={setup.id} setup={setup} />
                ))}
              </div>
            )}
          </section>
        </div>

        {/* RGB Divider */}
        <div className="h-[2px] w-full bg-gradient-to-r from-[var(--color-alienware-cyan)] via-[var(--color-neon-purple)] to-[var(--color-rog-red)] opacity-50" />
      </div>
    </main>
  );
}
