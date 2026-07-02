"use client";

import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import { GamingSetup } from "../types/gaming.schema";

export default function PurchaseButton({ setup }: { setup: GamingSetup }) {
  const { addToCart } = useCart();
  const router = useRouter();

  const handlePurchase = () => {
    // Supabase returns base_price (snake_case) but our type defines basePrice (camelCase)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const price = setup.basePrice || (setup as any).base_price || 0;
    
    addToCart({
      id: setup.id,
      name: setup.name,
      price: price,
      image: setup.images?.[0] || "/images/gaming_hero_bg.png",
      image_url: setup.images?.[0] || "/images/gaming_hero_bg.png",
      category: "Gaming Setups",
      brand: "Custom Build",
      quantity: 1,
    });
    router.push("/cart");
  };

  return (
    <button 
      onClick={handlePurchase}
      className="w-full py-4 bg-[#151518] border border-[var(--color-alienware-cyan)] text-white font-bold uppercase tracking-widest hover:bg-[var(--color-alienware-cyan)] hover:text-black transition-all duration-300 rounded-sm shadow-[0_0_15px_rgba(0,229,255,0.2)]"
    >
      Purchase Ecosystem
    </button>
  );
}
