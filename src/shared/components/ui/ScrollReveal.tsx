"use client";

import { m, LazyMotion, domAnimation } from "framer-motion";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  once?: boolean;
}

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  once = true,
}: ScrollRevealProps) {
  const getInitial = () => {
    switch (direction) {
      case "up":
        return { opacity: 0, y: 40 };
      case "down":
        return { opacity: 0, y: -40 };
      case "left":
        return { opacity: 0, x: -40 };
      case "right":
        return { opacity: 0, x: 40 };
      case "none":
        return { opacity: 0 };
    }
  };

  return (
    <LazyMotion features={domAnimation}>
      <m.div
        initial={getInitial()}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once, margin: "-50px" }}
        transition={{
          duration: 0.7,
          ease: [0.25, 0.1, 0.25, 1],
          delay,
        }}
        className={className}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}
