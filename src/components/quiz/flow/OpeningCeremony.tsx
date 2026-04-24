"use client";

import { useEffect, useState } from "react";
import DNAHelix from "./DNAHelix";

interface OpeningCeremonyProps {
  onComplete: () => void;
  durationMs?: number;
}

export default function OpeningCeremony({ onComplete, durationMs = 4000 }: OpeningCeremonyProps) {
  const [phase, setPhase] = useState<"converging" | "helix" | "title">("converging");

  const [particles, setParticles] = useState<Array<{
    startX: number;
    startY: number;
    delay: number;
    size: number;
  }>>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 24 }, () => ({
        startX: (Math.random() - 0.5) * 500,
        startY: (Math.random() - 0.5) * 500,
        delay: Math.random() * 400,
        size: 3 + Math.random() * 4,
      })),
    );
  }, []);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("helix"), 1200);
    const t2 = setTimeout(() => setPhase("title"), 2200);
    const t3 = setTimeout(onComplete, durationMs);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete, durationMs]);

  const handleSkip = () => onComplete();

  return (
    <div
      className="scan-surface-void relative flex min-h-[var(--quiz-min-h,calc(100dvh-48px))] flex-col items-center justify-center overflow-hidden"
      onClick={handleSkip}
      role="button"
      tabIndex={0}
      aria-label="Skip opening"
    >
      {phase === "converging" && (
        <div className="relative w-[260px] h-[320px]">
          {particles.map((p, i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 rounded-full"
              style={{
                width: p.size,
                height: p.size,
                background: "rgba(196,146,42,0.8)",
                boxShadow: "0 0 10px rgba(196,146,42,0.7)",
                "--start-x": `${p.startX}px`,
                "--start-y": `${p.startY}px`,
                animation: `scan-converge 1.2s cubic-bezier(0.2,0.8,0.3,1) ${p.delay}ms forwards`,
              } as React.CSSProperties}
            />
          ))}
        </div>
      )}

      {(phase === "helix" || phase === "title") && (
        <div
          className="flex flex-col items-center gap-8"
          style={{
            opacity: 0,
            animation: "fade-in 0.6s ease-out forwards",
          }}
        >
          <DNAHelix size={200} speed="normal" />

          {phase === "title" && (
            <div
              className="text-center"
              style={{
                animation: "scan-title-reveal 0.8s cubic-bezier(0.2,0.8,0.3,1) forwards",
              }}
            >
              <p className="font-mono text-[10px] tracking-[4px] uppercase text-gold/60 mb-3">
                Preparing
              </p>
              <h1 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                Your biological scan
              </h1>
            </div>
          )}
        </div>
      )}

      <div className="absolute bottom-8 text-[9px] tracking-[3px] uppercase text-white/25">
        Tap to skip
      </div>
    </div>
  );
}
