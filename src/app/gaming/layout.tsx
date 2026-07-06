import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Best Gaming PCs & Custom Gaming Setups - RTX 4090, i9, Ryzen 9 Builds",
  description:
    "Buy the best custom gaming PCs and gaming setups in India. RTX 4090, RTX 4080, Intel i9, AMD Ryzen 9 builds. RGB gaming desks, 4K monitors, mechanical keyboards, esports & streaming setups. Custom built gaming computers at Srinivasa Computers Nizamabad.",
  keywords: [
    // Gaming PCs
    "best gaming PC", "best gaming PC India", "gaming PC price", "buy gaming PC online",
    "custom gaming PC", "custom gaming PC build", "gaming pc computer",
    "RTX 4090 gaming PC", "RTX 4080 gaming PC", "RTX 4070 gaming PC",
    "Intel i9 gaming PC", "AMD Ryzen 9 gaming PC", "gaming PC under 1 lakh",
    "gaming PC under 2 lakh", "high end gaming PC",
    // Gaming Setups
    "gaming setup", "best gaming setup", "gaming setup India", "gaming room setup",
    "RGB gaming setup", "gaming desk setup", "PC gaming setup",
    "gaming setup under 50000", "gaming setup under 1 lakh",
    // Gaming peripherals
    "gaming monitor 4K", "gaming keyboard mechanical", "gaming mouse",
    "gaming chair", "gaming headset",
    // Esports & Streaming
    "esports PC", "streaming PC setup", "competitive gaming PC",
    "gaming PC for GTA 5", "gaming PC for Valorant", "gaming PC for BGMI",
    // Location
    "gaming PC Nizamabad", "gaming setup Nizamabad", "gaming PC Telangana",
    "custom gaming PC Hyderabad", "Srinivasa Computers gaming",
  ],
  openGraph: {
    title: "Best Gaming PCs & Custom Gaming Setups | Srinivasa Computers",
    description:
      "Buy custom gaming PCs with RTX 4090, Intel i9, AMD Ryzen 9. RGB gaming setups, 4K monitors, esports & streaming builds.",
    url: "https://srinivasa-computers.com/gaming",
    images: [
      {
        url: "/images/gaming_hero_bg.png",
        width: 1200,
        height: 630,
        alt: "Srinivasa Computers - Best Custom Gaming PCs & Setups",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Gaming PCs & Custom Gaming Setups | Srinivasa Computers",
    description:
      "Custom gaming PCs with RTX 4090, Intel i9, AMD Ryzen 9. RGB gaming setups & esports builds at Srinivasa Computers.",
    images: ["/images/gaming_hero_bg.png"],
  },
};

export default function GamingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#0A0A0C] min-h-screen text-white font-inter selection:bg-[var(--color-alienware-cyan)] selection:text-black">
      {children}
    </div>
  );
}
