"use client";

import { useEffect, useState } from "react";
import DNAHelix from "./DNAHelix";
import ScanParticles from "./ScanParticles";
import BiomarkerReadout from "./BiomarkerReadout";
import type { Biomarker } from "@/lib/quizPhasing";

interface ScanInterludeProps {
  variant: "interlude" | "final";
  phase: 1 | 2 | 3;
  phaseLabel: string;
  finding: string;
  biomarkers: Biomarker[];
  targetPct: number;
  onComplete: () => void;
}

export default function ScanInterlude({
  variant,
  phase,
  phaseLabel,
  finding,
  biomarkers,
  targetPct,
  onComplete,
}: ScanInterludeProps) {
  const durationMs = variant === "final" ? 5000 : 3000;
  const canSkip = variant !== "final";
  const [displayPct, setDisplayPct] = useState(0);

  // Auto-advance
  useEffect(() => {
    const t = setTimeout(onComplete, durationMs);
    return () => clearTimeout(t);
  }, [onComplete, durationMs]);

  // Count up
  useEffect(() => {
    const startTs = performance.now();
    const dur = durationMs - 400;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - startTs) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplayPct(Math.round(eased * targetPct));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [targetPct, durationMs]);

  const phaseStr = String(phase).padStart(2, "0");

  return (
    <div
      className="scan-surface relative flex min-h-[var(--quiz-min-h,calc(100dvh-48px))] items-center justify-center overflow-hidden"
      onClick={canSkip ? onComplete : undefined}
      role={canSkip ? "button" : undefined}
      tabIndex={canSkip ? 0 : undefined}
    >
      <div className="scan-grid" />
      <ScanParticles count={10} intensity="medium" />

      <div className="scan-hud-corner tl" />
      <div className="scan-hud-corner tr" />
      <div className="scan-hud-corner bl" />
      <div className="scan-hud-corner br" />

      {/* Top bar */}
      <div className="absolute top-4 left-5 right-5 z-10 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="scan-phase-dot" />
          <span className="font-mono text-[10px] tracking-[2.5px] uppercase text-gold/90">
            Phase {phaseStr} · {variant === "final" ? "Finalizing" : "Scanning"}
          </span>
        </div>
        <div className="flex gap-1">
          {([1, 2, 3] as const).map((p) => {
            const isDone = p < phase || variant === "final";
            const isActive = p === phase && variant !== "final";
            return (
              <div
                key={p}
                className={`h-[2px] rounded-sm ${isActive ? "w-5" : "w-3.5"}`}
                style={{
                  background: isDone
                    ? "rgba(196,146,42,0.5)"
                    : isActive
                    ? "#e6c068"
                    : "rgba(255,255,255,0.15)",
                  boxShadow: isActive ? "0 0 6px rgba(196,146,42,0.6)" : undefined,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Center — DNA + label */}
      <div className="relative z-[4] flex flex-col items-center gap-4">
        <div className="relative">
          <DNAHelix size={variant === "final" ? 160 : 130} speed="normal" />
          <div className="scan-beam" style={{ top: 0, height: "1.5px", bottom: "auto" }} />
          <div className="scan-pulse-ring" style={{ width: 130, height: 130 }} />
          <div
            className="scan-pulse-ring"
            style={{ width: 130, height: 130, animationDelay: "1.5s" }}
          />
        </div>

        <div className="text-center min-w-[240px]">
          <p className="font-heading text-base font-semibold text-white sm:text-lg">
            {variant === "final" ? "Biological signature complete" : finding}
          </p>
          <p className="mt-1 font-mono text-[10px] tracking-widest uppercase text-gold/60">
            {phaseLabel}
          </p>
        </div>
      </div>

      {/* Left — biomarkers */}
      <div className="absolute left-5 bottom-16 z-10 flex min-w-[140px] flex-col gap-2">
        {biomarkers.slice(0, 3).map((b, i) => (
          <BiomarkerReadout key={b.key} biomarker={b} delay={i * 200} />
        ))}
      </div>

      {/* Right — progress */}
      <div className="absolute right-5 bottom-16 z-10 flex w-[140px] flex-col gap-1.5">
        <div className="font-mono text-[9px] tracking-[1.8px] uppercase text-white/40">
          Scan progress
        </div>
        <div className="font-heading text-[32px] font-bold leading-none text-white">
          {displayPct}
          <span className="ml-0.5 text-sm text-white/40">%</span>
        </div>
        <div className="h-[3px] overflow-hidden rounded-sm bg-white/5">
          <div
            className="h-full"
            style={{
              width: `${displayPct}%`,
              background: "linear-gradient(90deg,#b8831e,#e6c068)",
              boxShadow: "0 0 8px rgba(196,146,42,0.6)",
              transition: "width 60ms linear",
            }}
          />
        </div>
      </div>

      {/* Bottom hint */}
      <div className="absolute bottom-4 left-0 right-0 z-10 text-center">
        <div className="font-mono text-[9px] tracking-[2.5px] uppercase text-white/25">
          {variant === "final" ? "Finalizing..." : "Tap to continue"}
        </div>
      </div>
    </div>
  );
}
