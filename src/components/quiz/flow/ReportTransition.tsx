"use client";

import { useEffect, useState } from "react";

interface ReportTransitionProps {
  onComplete: () => void;
  durationMs?: number;
}

const STEPS = [
  "Analysing your answers",
  "Calculating your biological age",
  "Matching clinical protocols",
];

export default function ReportTransition({ onComplete, durationMs = 2800 }: ReportTransitionProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const perStep = durationMs / STEPS.length;
    const timers: NodeJS.Timeout[] = [];
    for (let i = 1; i < STEPS.length; i++) {
      timers.push(setTimeout(() => setStep(i), perStep * i));
    }
    timers.push(setTimeout(onComplete, durationMs));
    return () => timers.forEach(clearTimeout);
  }, [onComplete, durationMs]);

  return (
    <div className="flex min-h-[var(--quiz-min-h,calc(100dvh-48px))] flex-col items-center justify-center bg-white px-6 py-10">
      <div className="w-full max-w-sm animate-fade-in text-center">
        {/* Spinner ring */}
        <div className="relative mx-auto mb-6 h-16 w-16">
          <div className="absolute inset-0 rounded-full border-2 border-border" />
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-gold" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
          </div>
        </div>

        <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-gold mb-2">
          Compiling Your Report
        </p>
        <h2 className="font-heading text-lg font-bold text-navy sm:text-xl mb-5">
          Personalising your results
        </h2>

        {/* Step list */}
        <div className="space-y-2 text-left">
          {STEPS.map((s, i) => {
            const isActive = i === step;
            const isDone = i < step;
            return (
              <div
                key={s}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all ${
                  isActive ? "bg-[rgba(212,168,83,0.06)]" : ""
                }`}
              >
                <div className="flex h-4 w-4 shrink-0 items-center justify-center">
                  {isDone ? (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <circle cx="7" cy="7" r="6.5" fill="var(--gold)" />
                      <path d="M4 7.2L6 9.2L10 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : isActive ? (
                    <div className="h-3 w-3 animate-spin rounded-full border-[1.5px] border-border border-t-gold" />
                  ) : (
                    <div className="h-2 w-2 rounded-full border border-border" />
                  )}
                </div>
                <span
                  className={`text-[13px] transition-colors ${
                    isActive
                      ? "font-medium text-navy"
                      : isDone
                      ? "text-muted"
                      : "text-muted/60"
                  }`}
                >
                  {s}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
