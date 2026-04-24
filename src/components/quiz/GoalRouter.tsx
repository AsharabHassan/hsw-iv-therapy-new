"use client";

import { useState } from "react";
import { Shield, Sparkles, Zap, ScanLine, ChevronRight } from "lucide-react";
import CinematicLensFlow from "./CinematicLensFlow";

interface GoalOption {
  lensSlug: string;
  icon: typeof Shield;
  title: string;
  description: string;
  signals: string[];
  questionCount: number;
  recommended?: boolean;
}

const GOAL_OPTIONS: GoalOption[] = [
  {
    lensSlug: "immunity-iv",
    icon: Shield,
    title: "Immunity & Recovery",
    description: "Recurring illness, slow recovery, low resilience",
    signals: ["Catch colds often", "Slow wound healing", "Run-down frequently"],
    questionCount: 8,
  },
  {
    lensSlug: "beauty-iv",
    icon: Sparkles,
    title: "Skin & Visible Aging",
    description: "Photo-damage, dullness, uneven tone, fine lines",
    signals: ["Sun damage concerns", "Loss of glow", "Early wrinkles"],
    questionCount: 9,
  },
  {
    lensSlug: "nad-iv",
    icon: Zap,
    title: "Energy & Cellular Vitality",
    description: "Fatigue, brain fog, poor recovery, NAD+ decline",
    signals: ["Persistent fatigue", "Brain fog", "Slow workout recovery"],
    questionCount: 8,
  },
  {
    lensSlug: "iv-therapy-general",
    icon: ScanLine,
    title: "Full Biological Age Scan",
    description: "All three dimensions — immune, skin, and cellular",
    signals: ["Not sure which", "Want a full picture", "General anti-aging"],
    questionCount: 12,
    recommended: true,
  },
];

export default function GoalRouter({ pageSource }: { pageSource?: string } = {}) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [hovering, setHovering] = useState<string | null>(null);

  if (selectedSlug) {
    return <CinematicLensFlow lensSlug={selectedSlug} pageSource={pageSource} />;
  }

  return (
    <div className="scan-surface relative flex min-h-[var(--quiz-min-h,calc(100dvh-48px))] items-center justify-center overflow-hidden px-4 py-10 sm:py-14">
      <div className="scan-grid" />
      <div className="scan-hud-corner tl" />
      <div className="scan-hud-corner tr" />
      <div className="scan-hud-corner bl" />
      <div className="scan-hud-corner br" />

      <div className="relative z-10 w-full max-w-2xl">
        {/* Header */}
        <div
          className="mb-8 text-center"
          style={{ animation: "fade-in 0.6s ease-out" }}
        >
          <div className="mb-3 inline-flex items-center gap-2.5">
            <div className="scan-phase-dot" />
            <span className="font-mono text-[10px] tracking-[2.5px] uppercase text-gold/90">
              Bio-Age Scan · Step 1
            </span>
          </div>
          <h1 className="font-heading text-2xl font-bold text-white sm:text-3xl md:text-4xl">
            What brings you here?
          </h1>
          <p className="mt-3 text-sm text-white/50 max-w-md mx-auto">
            We&apos;ll tailor your scan to the biological system that matters most to you.
          </p>
        </div>

        {/* Goal cards */}
        <div className="grid gap-3 sm:gap-4">
          {GOAL_OPTIONS.map((opt, i) => {
            const Icon = opt.icon;
            const isHovering = hovering === opt.lensSlug;
            return (
              <button
                key={opt.lensSlug}
                onClick={() => setSelectedSlug(opt.lensSlug)}
                onMouseEnter={() => setHovering(opt.lensSlug)}
                onMouseLeave={() => setHovering(null)}
                className={`group relative overflow-hidden rounded-xl border backdrop-blur-sm px-5 py-5 sm:px-6 sm:py-6 text-left transition-all duration-300 active:scale-[0.99] ${
                  opt.recommended
                    ? "border-gold/40 bg-gold/5 hover:border-gold/70 hover:bg-gold/10"
                    : "border-white/10 bg-white/[0.03] hover:border-gold/40 hover:bg-white/[0.06]"
                }`}
                style={{
                  opacity: 0,
                  animation: `scan-bio-reveal 0.5s ease-out ${200 + i * 100}ms forwards`,
                }}
              >
                {opt.recommended && (
                  <div className="absolute top-3 right-3 rounded-full bg-gold/20 border border-gold/40 px-2 py-0.5">
                    <span className="font-mono text-[8.5px] font-bold tracking-[1.5px] uppercase text-gold">
                      Recommended
                    </span>
                  </div>
                )}

                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
                      isHovering
                        ? "border-gold/50 bg-gold/15"
                        : opt.recommended
                        ? "border-gold/30 bg-gold/10"
                        : "border-white/15 bg-white/5"
                    }`}
                    style={isHovering ? { boxShadow: "0 0 20px rgba(196,146,42,0.2)" } : undefined}
                  >
                    <Icon size={22} className="text-gold" strokeWidth={1.5} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-heading text-lg font-bold text-white sm:text-xl">
                        {opt.title}
                      </h3>
                      <ChevronRight
                        size={18}
                        className={`shrink-0 mt-1 transition-all duration-300 ${
                          isHovering ? "text-gold translate-x-1" : "text-white/30"
                        }`}
                      />
                    </div>
                    <p className="mt-1 text-[13px] text-white/55 sm:text-sm">
                      {opt.description}
                    </p>

                    {/* Signal chips */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {opt.signals.map((sig) => (
                        <span
                          key={sig}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[10px] text-white/50"
                        >
                          {sig}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3 flex items-center gap-4 font-mono text-[9.5px] tracking-[1.5px] uppercase">
                      <span className="text-gold/70">
                        {opt.questionCount} questions
                      </span>
                      <span className="text-white/30">·</span>
                      <span className="text-white/40">
                        ~2 minutes
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer hint */}
        <p className="mt-6 text-center font-mono text-[10px] tracking-[1.5px] uppercase text-white/30">
          Your answers drive your IV recommendation
        </p>
      </div>
    </div>
  );
}
