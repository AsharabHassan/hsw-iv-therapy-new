"use client";

import DNAHelix from "./DNAHelix";
import ScanParticles from "./ScanParticles";

interface PhaseBackgroundProps {
  phase: 1 | 2 | 3;
}

export default function PhaseBackground({ phase }: PhaseBackgroundProps) {
  const particleCount = phase === 1 ? 8 : phase === 2 ? 14 : 18;
  const particleIntensity: "low" | "medium" | "high" =
    phase === 1 ? "low" : phase === 2 ? "medium" : "high";
  const helixSpeed: "slow" | "normal" | "fast" =
    phase === 1 ? "slow" : phase === 2 ? "normal" : "fast";
  const helixOpacity = phase === 1 ? 0.15 : phase === 2 ? 0.2 : 0.28;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="scan-surface absolute inset-0" />
      <div className="scan-grid" />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ opacity: helixOpacity }}
      >
        <DNAHelix size={260} speed={helixSpeed} />
      </div>

      <ScanParticles count={particleCount} intensity={particleIntensity} />
    </div>
  );
}
