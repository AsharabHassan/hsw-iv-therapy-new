"use client";

import type { Biomarker } from "@/lib/quizPhasing";

interface BiomarkerReadoutProps {
  biomarker: Biomarker;
  delay?: number;
}

export default function BiomarkerReadout({ biomarker, delay = 0 }: BiomarkerReadoutProps) {
  const color =
    biomarker.status === "elevated"
      ? "#ff7b85"
      : biomarker.status === "low"
      ? "#64a0dc"
      : "#e6c068";

  const valueDisplay =
    biomarker.status === "elevated"
      ? `↑ ${biomarker.value}`
      : biomarker.status === "low"
      ? `↓ ${biomarker.value}`
      : biomarker.value;

  return (
    <div
      style={{
        opacity: 0,
        transform: "translateX(-12px)",
        animation: `scan-bio-reveal 0.6s ease-out ${delay}ms forwards`,
      }}
    >
      <div className="flex items-center justify-between font-mono text-[10px] mb-1">
        <span className="text-white/40 tracking-wider">{biomarker.key}</span>
        <span style={{ color }}>{valueDisplay}</span>
      </div>
      <div className="h-[2px] bg-white/5 rounded-sm overflow-hidden">
        <div
          style={{
            height: "100%",
            width: `${biomarker.fillPct}%`,
            background: color,
            transformOrigin: "left",
            transform: "scaleX(0)",
            animation: `scan-bar-fill 1.4s cubic-bezier(0.2,0.8,0.3,1) ${delay + 200}ms forwards`,
          }}
        />
      </div>
    </div>
  );
}
