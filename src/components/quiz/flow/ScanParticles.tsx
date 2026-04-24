"use client";

import { useEffect, useState } from "react";

interface ScanParticlesProps {
  count?: number;
  intensity?: "low" | "medium" | "high";
  className?: string;
}

interface ParticleSpec {
  left: string;
  top: string;
  size: number;
  color: string;
  delay: number;
  duration: number;
}

export default function ScanParticles({
  count = 12,
  intensity = "medium",
  className = "",
}: ScanParticlesProps) {
  const [particles, setParticles] = useState<ParticleSpec[]>([]);

  useEffect(() => {
    const opacityBase = intensity === "low" ? 0.3 : intensity === "high" ? 0.6 : 0.45;
    setParticles(
      Array.from({ length: count }, (_, i) => {
        const isGold = i % 3 === 0;
        return {
          left: `${4 + Math.random() * 92}%`,
          top: `${4 + Math.random() * 92}%`,
          size: 2 + Math.random() * 4,
          color: isGold
            ? `rgba(196, 146, 42, ${opacityBase})`
            : `rgba(100, 160, 220, ${opacityBase * 0.7})`,
          delay: Math.random() * 5,
          duration: 5 + Math.random() * 6,
        };
      }),
    );
  }, [count, intensity]);

  return (
    <div className={`pointer-events-none absolute inset-0 z-[1] ${className}`} aria-hidden="true">
      {particles.map((p, i) => (
        <div
          key={i}
          className="scan-particle"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            animation: `scan-particle-float ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
