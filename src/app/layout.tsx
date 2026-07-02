import type { Metadata } from "next";
import { Inter, Playfair_Display, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/layout/Chatbot";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Srinivasa Computers | No. 1 Cash Handling Products & Custom Gaming PCs",
  description: "Premium industrial cash-handling machines, advanced networking infrastructure, and extreme custom gaming PCs in Pragati Nagar, Nizamabad.",
  metadataBase: new URL("https://srinivasa-computers.com"),
  openGraph: {
    title: "Srinivasa Computers | Premium Tech & Gaming",
    description: "Premium industrial cash-handling machines, advanced networking infrastructure, and extreme custom gaming PCs in Pragati Nagar, Nizamabad.",
    url: "https://srinivasa-computers.com",
    siteName: "Srinivasa Computers",
    images: [
      {
        url: "/images/gaming_hero_bg.png",
        width: 1200,
        height: 630,
        alt: "Srinivasa Computers Custom PCs",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Srinivasa Computers | Premium Tech & Gaming",
    description: "Premium industrial cash-handling machines, advanced networking infrastructure, and extreme custom gaming PCs in Pragati Nagar, Nizamabad.",
    images: ["/images/gaming_hero_bg.png"],
  },
};

import { CartProvider } from "@/context/CartContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${sourceSans.variable} antialiased w-full`}>
      <body
        className="flex flex-col font-sans w-full bg-[#121212] text-white"
        suppressHydrationWarning
      >
        <CartProvider>
          <div className="relative flex flex-col min-h-screen w-full overflow-x-clip">
            <Navbar />
            <main className="flex-grow flex flex-col">{children}</main>
            <Footer />
            <Chatbot />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
