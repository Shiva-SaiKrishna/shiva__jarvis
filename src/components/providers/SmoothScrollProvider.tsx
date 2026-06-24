"use client";

import { ReactLenis } from "lenis/react";
import { usePathname } from "next/navigation";


export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Admin layouts use inner overflow-y-auto which breaks with global window-level Lenis.
  if (pathname?.startsWith("/admin")) {
    return <>{children}</>;
  }

  return (
    <ReactLenis root options={{ lerp: 0.15, duration: 1.0, smoothWheel: true, wheelMultiplier: 1.2 }}>
      {children}
    </ReactLenis>
  );
}
