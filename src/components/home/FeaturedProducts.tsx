"use client";

import {
  ArrowRight,
  Star,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

const defaultProducts = [
  {
    id: 1,
    name: "EASE 1000 Semi Value Counter",
    tag: "Best Seller",
    tagColor: "#cc0000",
    image: "/ease-1000.png",
    rating: 4.9,
    features: ["1000 notes/min", "UV/MG/IR Detection", "3 Year Warranty"],
    price: "Call for Price",
  },
  {
    id: 2,
    name: "INX 4000 Mix Value Counter",
    tag: "New Arrival",
    tagColor: "#0050d1",
    image: "/inx-4000.png",
    rating: 4.9,
    features: ["Mix Note Counting", "Multi-Currency", "Color LCD Display"],
    price: "Call for Price",
  },
  {
    id: 3,
    name: "HP LaserJet Pro M126nw",
    tag: "Popular",
    tagColor: "#2e7d32",
    image: "/hp_laserjet_m126nw.png",
    rating: 4.9,
    features: ["Wi-Fi Enabled", "Multi-Function", "Fast Print Speed"],
    price: "₹18,200",
  },
  {
    id: 4,
    name: "CP Plus 2.4MP Dome Camera",
    tag: "Security",
    tagColor: "#6a1b9a",
    image: "/cpplus_dome_camera.png",
    rating: 4.9,
    features: ["Night Vision IR", "HD 2.4MP", "Weatherproof"],
    price: "₹1,200",
  },
  {
    id: 5,
    name: "Dell Inspiron 15 Laptop",
    tag: "Best Buy",
    tagColor: "#0050d1",
    image: "/cat_laptops.png",
    rating: 4.8,
    features: ["Intel Core i5", "8GB RAM / 512GB SSD", "Windows 11"],
    price: "Call for Price",
  },
];

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { m } from "framer-motion";

export default function FeaturedProducts() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();
  const router = useRouter();
  const [products, setProducts] = useState<any[]>([]); // eslint-disable-line @typescript-eslint/no-explicit-any

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const supabase = createClient();
        if (!supabase) throw new Error("No supabase client");
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .limit(5);
        if (error) throw error;

        if (data && data.length > 0) {
          // Format DB products for UI
          const formatted = data.map((p) => {
            let img = "/ease-1000.png"; // Default
            if (p.name.toLowerCase().includes("inx")) img = "/inx-4000.png";
            else if (p.name.toLowerCase().includes("laserjet"))
              img = "/hp_laserjet_m126nw.png";
            else if (p.name.toLowerCase().includes("camera"))
              img = "/cpplus_dome_camera.png";
            else if (p.name.toLowerCase().includes("laptop"))
              img = "/cat_laptops.png";

            const numericPrice = typeof p.price === 'string' ? parseFloat(p.price.replace(/[^\d.]/g, "")) : p.price;
            return {
              id: p.id,
              name: p.name,
              tag: p.category || "New",
              tagColor:
                p.category === "Best Seller"
                  ? "#cc0000"
                  : p.category === "Security"
                    ? "#6a1b9a"
                    : p.category === "Popular"
                      ? "#2e7d32"
                      : "#0050d1",
              image: img,
              rating: 5.0,
              features: p.description
                ? p.description.split(",").map((f: string) => f.trim()) // Split comma-separated features
                : ["High Quality", "Warranty"],
              price:
                numericPrice > 0
                  ? `₹${numericPrice.toLocaleString("en-IN")}`
                  : "Call for Price",
            };
          });
          setProducts(formatted);
        } else {
          setProducts(defaultProducts);
        }
      } catch {
        setProducts(defaultProducts);
      }
    };
    fetchProducts();
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo =
        direction === "left"
          ? scrollLeft - clientWidth / 2
          : scrollLeft + clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="mb-2">Featured Products</h2>
            <p style={{ color: 'var(--color-gray-800)' }}>Top-tier IT and cash handling solutions for your business.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex gap-2 mr-4">
              <button
                onClick={() => scroll("left")}
                className="w-10 h-10 border border-gray-200 flex items-center justify-center hover:bg-[var(--color-blue-50)] hover:text-[var(--color-blue-500)] transition-all rounded-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scroll("right")}
                className="w-10 h-10 border border-gray-200 flex items-center justify-center hover:bg-[var(--color-blue-50)] hover:text-[var(--color-blue-500)] transition-all rounded-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <Link
              className="text-sm font-bold text-[var(--color-blue-500)] hover:underline flex items-center gap-2"
              href="/products"
            >
              Explore Store <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-px bg-gray-200 border border-gray-200 hide-scrollbar snap-x snap-mandatory"
        >
          {products.map((product) => (
            <m.div
              key={product.id}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="product-card group flex-shrink-0 snap-start min-w-[280px] md:min-w-[320px]"
            >
              {product.tag && (
                <div
                  className="absolute top-4 left-4 z-10 text-white text-[9px] font-black px-3 py-1 uppercase tracking-widest"
                  style={{ backgroundColor: product.tagColor }}
                >
                  {product.tag}
                </div>
              )}

              <Link
                className="relative h-64 bg-[#fcfcfc] flex items-center justify-center p-8 overflow-hidden border-b border-gray-50"
                href={`/products#${product.id}`}
              >
                <div className="relative w-full h-full transition-transform duration-700 group-hover:scale-110">
                  <Image
                    alt={product.name}
                    src={product.image}
                    fill
                    sizes="(max-width: 768px) 300px, 400px"
                    className="object-contain"
                    priority={product.id === 1 || product.id === 2 || product.id === 3}
                  />
                </div>
                <div className="absolute inset-0 bg-[#0050d1]/0 group-hover:bg-[#0050d1]/5 transition-colors duration-500"></div>
              </Link>

              <div className="product-card-content">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3 h-3 fill-[#f5a623] text-[#f5a623]"
                    />
                  ))}
                  <span className="text-[10px] text-gray-500 ml-1 font-bold">
                    ({product.rating})
                  </span>
                </div>

                <h3 className="product-title group-hover:text-[var(--color-blue-500)] transition-colors">
                  {product.name}
                </h3>

                <ul className="mb-6 space-y-1.5 flex-grow">
                  {product.features.map((feature: string) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-[11px] text-gray-500 font-medium"
                    >
                      <div className="w-1.5 h-1.5 bg-[#0050d1] flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-3 mt-auto">
                  <div className="flex items-center justify-between">
                    <span className="product-price mb-0 mt-0 text-[var(--color-blue-500)]">
                      {product.price}
                    </span>
                    <Link
                      className="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-[#0050d1] flex items-center gap-1 transition-colors"
                      href="/contact"
                    >
                      Details <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <m.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() =>
                        addToCart({ ...product, image_url: product.image })
                      }
                      className="btn btn-secondary py-2 flex-grow flex items-center justify-center gap-1.5"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Add</span>
                    </m.button>
                    <m.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        addToCart({ ...product, image_url: product.image });
                        router.push("/cart");
                      }}
                      className="btn btn-primary py-2 flex-grow"
                    >
                      Buy Now
                    </m.button>
                  </div>
                </div>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
