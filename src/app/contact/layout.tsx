import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Srinivasa Computers",
  description: "Get in touch with Srinivasa Computers in Pragati Nagar, Nizamabad. Open 10 AM to 9 PM, Monday to Saturday.",
  openGraph: {
    title: "Contact Us | Srinivasa Computers",
    description: "Get in touch with Srinivasa Computers in Pragati Nagar, Nizamabad. Open 10 AM to 9 PM, Monday to Saturday.",
    url: "https://srinivasa-computers.com/contact",
    images: [{ url: "/images/store-front.jpg", width: 1200, height: 630, alt: "Srinivasa Computers Storefront" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Srinivasa Computers",
    description: "Get in touch with Srinivasa Computers in Pragati Nagar, Nizamabad. Open 10 AM to 9 PM, Monday to Saturday.",
    images: ["/images/store-front.jpg"],
  }
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
