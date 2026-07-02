import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Professional Services | Srinivasa Computers",
  description: "Enterprise IT solutions, laptop repair, CCTV installation, and custom networking setups in Nizamabad.",
  openGraph: {
    title: "Professional Services | Srinivasa Computers",
    description: "Enterprise IT solutions, laptop repair, CCTV installation, and custom networking setups in Nizamabad.",
    url: "https://srinivasa-computers.com/services",
    images: [{ url: "/images/store-front.jpg", width: 1200, height: 630, alt: "Srinivasa Computers Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional Services | Srinivasa Computers",
    description: "Enterprise IT solutions, laptop repair, CCTV installation, and custom networking setups in Nizamabad.",
    images: ["/images/store-front.jpg"],
  }
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
