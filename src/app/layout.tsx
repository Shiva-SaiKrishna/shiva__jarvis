import type { Metadata } from "next";
import { Inter, Playfair_Display, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/layout/Chatbot";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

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
  title: "Srinivasa Computers | No. 1 Cash Handling Products",
  description:
    "Count Your Cash With Ease. Premium industrial cash-handling machines and laptop accessories shop in Pragati Nagar, Nizamabad.",
};

import { CartProvider } from "@/context/CartContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${sourceSans.variable} h-full antialiased overflow-x-clip w-full`}>
      <body
        className="min-h-full flex flex-col font-sans overflow-x-clip w-full bg-[#121212] text-white"
        suppressHydrationWarning
      >
        <SmoothScrollProvider>
          <CartProvider>
            <div className="relative flex flex-col min-h-screen w-full overflow-x-clip">
              <Navbar />
              <main className="flex-grow flex flex-col">{children}</main>
              <Footer />
              <Chatbot />
            </div>
          </CartProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
