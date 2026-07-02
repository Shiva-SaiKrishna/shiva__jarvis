import { Metadata } from "next";
import Link from "next/link";
import { allProducts } from "@/lib/products";
import { createClient } from "@/lib/supabase/server";
import ProductClient from "./ProductClient";

type Params = Promise<{ id: string }>;

// Dynamic metadata generation for SEO
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const resolvedParams = await params;
  const productId = parseInt(resolvedParams.id);
  
  let product = allProducts.find(p => p.id === productId);

  try {
    const supabase = await createClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", productId)
        .single();
      
      if (data && !error) {
        product = { ...product, ...data } as any;
      }
    }
  } catch (err) {
    console.error("Error fetching for metadata:", err);
  }

  if (!product) {
    return {
      title: "Product Not Found - Srinivasa Computers",
      description: "The product you are looking for does not exist.",
    };
  }

  const price = typeof product.price === 'string' ? product.price : `₹${(product.price as any)?.toLocaleString("en-IN")}`;

  return {
    title: `${product.name} | Srinivasa Computers`,
    description: (product as any).description || `Buy ${product.name} at Srinivasa Computers for ${price}. High-performance ${product.category}.`,
    openGraph: {
      title: `${product.name} | Srinivasa Computers`,
      description: (product as any).description || `Buy ${product.name} at Srinivasa Computers.`,
      images: [
        {
          url: (product as any).images?.[0] || product.image || "/ease-1000.png",
          width: 800,
          height: 600,
          alt: product.name,
        }
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: `Get the ${product.name} for ${price}`,
      images: [(product as any).images?.[0] || product.image || "/ease-1000.png"],
    }
  };
}

const getBackgroundImage = (category: string | undefined) => {
  switch (category) {
    case "Currency Counters": return "/images/bg-currency-counters.png";
    case "Laptops": return "/images/bg-laptops.png";
    case "Desktops": return "/images/bg-desktops.png";
    case "CCTV": return "/images/bg-cctv.png";
    case "Accessories": return "/images/bg-accessories.png";
    case "Printers": return "/images/bg-printers.png";
    default: return "";
  }
};

export default async function ProductDetailPage({ params }: { params: Params }) {
  const resolvedParams = await params;
  const productId = parseInt(resolvedParams.id);
  
  let product = allProducts.find(p => p.id === productId);

  try {
    const supabase = await createClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", productId)
        .single();
      
      if (data && !error) {
        const numericPrice = typeof data.price === 'string' ? parseFloat(data.price.replace(/[^\d.]/g, "")) : data.price;
        product = {
          ...product,
          ...data,
          price: numericPrice > 0 ? numericPrice : (product?.price || "Call for Price"),
        } as any;
      }
    }
  } catch (err) {
    console.error("Error fetching product:", err);
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#121212] flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-3xl font-playfair font-bold text-white mb-4">Product Not Found</h1>
        <p className="text-gray-400 font-source-sans mb-8">The product you are looking for does not exist or has been removed.</p>
        <Link 
          href="/products"
          className="px-8 py-3 border border-white/20 text-white font-inter text-xs font-bold uppercase tracking-widest hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors rounded-sm"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  const relatedProducts = allProducts.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 4);
  const bgImage = getBackgroundImage(product.category);

  // Generate Schema.org JSON-LD
  const numericPrice = typeof product.price === 'number' ? product.price : parseFloat(String(product.price).replace(/[^\d.]/g, "")) || 0;
  
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "image": (product as any).images?.[0] || product.image || "https://srinivasa-computers.com/ease-1000.png",
    "description": (product as any).description || `Discover unparalleled performance and reliability with the ${product.name}.`,
    "brand": {
      "@type": "Brand",
      "name": product.brand || "Srinivasa Computers"
    },
    "offers": {
      "@type": "Offer",
      "url": `https://srinivasa-computers.com/products/${product.id}`,
      "priceCurrency": "INR",
      "price": numericPrice,
      "priceValidUntil": new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
      "itemCondition": "https://schema.org/NewCondition",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "Srinivasa Computers"
      }
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": (product as any).rating || 5,
      "reviewCount": (product as any).reviews || 24
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductClient product={product} relatedProducts={relatedProducts} bgImage={bgImage} />
    </>
  );
}
