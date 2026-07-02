"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface PerformanceGaugeProps {
  score: number;
  label: string;
}

export default function PerformanceGauge({ score, label }: PerformanceGaugeProps) {
  const [currentScore, setCurrentScore] = useState(0);

  useEffect(() => {
    // Animate score from 0 to target
    const duration = 1500; // ms
    const frames = 60;
    const step = score / (duration / (1000 / frames));
    
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= score) {
        setCurrentScore(score);
        clearInterval(timer);
      } else {
        setCurrentScore(Math.floor(current));
      }
    }, 1000 / frames);

    return () => clearInterval(timer);
  }, [score]);

  // Determine color based on score
  const getColor = (s: number) => {
    if (s >= 90) return "var(--color-alienware-cyan)";
    if (s >= 70) return "var(--color-corsair-yellow)";
    return "var(--color-rog-red)";
  };

  const color = getColor(score);
  const circumference = 2 * Math.PI * 40; // r=40
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24 flex items-center justify-center">
        {/* Background circle */}
        <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="8"
          />
          {/* Animated progress circle */}
          <motion.circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{ filter: `drop-shadow(0 0 8px ${color})` }}
          />
        </svg>
        <div className="text-2xl font-bold text-white font-orbitron" style={{ textShadow: `0 0 10px ${color}` }}>
          {currentScore}
        </div>
      </div>
      <span className="mt-2 text-xs text-gray-400 uppercase tracking-widest font-semibold">{label}</span>
    </div>
  );
}
