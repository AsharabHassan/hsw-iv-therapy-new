"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface CaseStudy {
  patientName: string;        // "Marcus"
  patientAge: number;         // 42
  context: string;            // "Busy parent · 2 kids · 8 months of illness"
  metricLabel: string;        // "Immune Age"
  beforeValue: number;        // 51
  afterValue: number;         // 44
  metricUnit?: string;        // "yrs" — optional, inferred when absent
  sessionsLabel: string;      // "After 4 sessions + lifestyle plan"
  protocol: string[];         // 3-4 bullet items
  outcome: string;            // One-paragraph outcome summary
  quote: string;              // Pull quote
  attribution: string;        // "Marcus, 42 — Immunity Mega Boost Patient"
}

interface CaseStudyShowcaseProps {
  sectionLabel: string;       // "IMMUNITY IV · REAL RESULTS"
  sectionHeading: string;     // "Case studies from our clinics"
  sectionSubheading?: string;
  cases: CaseStudy[];
  ctaLabel?: string;
  ctaHref?: string;
}

/**
 * Animated number that counts from `from` to `to` over `duration` ms when `trigger` changes.
 */
function useAnimatedNumber(from: number, to: number, duration = 1800, trigger: unknown = 0) {
  const [value, setValue] = useState(from);
  useEffect(() => {
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const p = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(from + (to - from) * eased);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [from, to, duration, trigger]);
  return value;
}

export default function CaseStudyShowcase({
  sectionLabel,
  sectionHeading,
  sectionSubheading,
  cases,
  ctaLabel = "See your biological age",
  ctaHref = "#booking-form",
}: CaseStudyShowcaseProps) {
  const [index, setIndex] = useState(0);
  const [animationKey, setAnimationKey] = useState(0);
  const totalCases = cases.length;
  const active = cases[index];

  // Re-trigger animations when user changes card
  const changeTo = (next: number) => {
    const clamped = ((next % totalCases) + totalCases) % totalCases;
    setIndex(clamped);
    setAnimationKey((k) => k + 1);
  };

  // Observe when the section enters viewport; trigger counter on first entry
  const rootRef = useRef<HTMLDivElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          setAnimationKey((k) => k + 1);
          observer.unobserve(el);
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const counterTrigger = hasEntered ? animationKey : -1;
  const ageNow = useAnimatedNumber(active.beforeValue, active.afterValue, 1800, counterTrigger);
  const yearsRecovered = Math.max(0, active.beforeValue - active.afterValue);
  const yearsNow = useAnimatedNumber(0, yearsRecovered, 1800, counterTrigger);

  // Arc showing recovered fraction (cap at visual 10-year range for balance)
  const arcMax = 10;
  const arcPct = Math.min(yearsNow / arcMax, 1);
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const arcOffset = circumference * (1 - arcPct);

  return (
    <section
      ref={rootRef}
      className="scan-surface relative overflow-hidden px-4 py-20 sm:py-28"
    >
      <div className="scan-grid" />
      <div className="scan-hud-corner tl" />
      <div className="scan-hud-corner tr" />
      <div className="scan-hud-corner bl" />
      <div className="scan-hud-corner br" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section header */}
        <div className="mb-10 text-center">
          <div className="mb-3 inline-flex items-center gap-2.5">
            <div className="scan-phase-dot" />
            <span className="font-mono text-[10px] tracking-[2.5px] uppercase text-gold/90">
              {sectionLabel}
            </span>
          </div>
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
            {sectionHeading}
          </h2>
          {sectionSubheading && (
            <p className="mt-3 text-sm text-white/50 max-w-2xl mx-auto">
              {sectionSubheading}
            </p>
          )}
        </div>

        {/* Case counter */}
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[2.5px] uppercase text-gold/70">
            Case {String(index + 1).padStart(2, "0")} / {String(totalCases).padStart(2, "0")} · {active.sessionsLabel}
          </span>
          <div className="flex items-center gap-1.5">
            {cases.map((_, i) => (
              <button
                key={i}
                onClick={() => changeTo(i)}
                className={`h-[2px] rounded-sm transition-all ${
                  i === index ? "w-6 bg-gold" : "w-3 bg-white/20 hover:bg-white/40"
                }`}
                style={i === index ? { boxShadow: "0 0 6px rgba(196,146,42,0.6)" } : undefined}
                aria-label={`Go to case ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Active case card */}
        <div
          key={`card-${index}`}
          className="relative rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 sm:p-10"
          style={{ animation: "fade-in 0.5s ease-out" }}
        >
          {/* Identity */}
          <div className="mb-8">
            <h3 className="font-heading text-3xl font-bold text-white sm:text-4xl">
              {active.patientName}
              <span className="text-white/40 font-normal"> · {active.patientAge}</span>
            </h3>
            <p className="mt-2 text-sm text-white/60 sm:text-[15px]">
              {active.context}
            </p>
          </div>

          {/* Hero metrics — two cards side by side */}
          <div className="grid gap-4 sm:grid-cols-2 mb-8">
            {/* Metric card: before → after */}
            <div className="rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-5 sm:p-6">
              <p className="font-mono text-[10px] tracking-[2.5px] uppercase text-gold/70 mb-5">
                {active.metricLabel}
              </p>
              <div className="flex items-center justify-center gap-4 sm:gap-6">
                <div className="text-center">
                  <div className="font-heading text-3xl font-bold text-white/25 sm:text-4xl">
                    {active.beforeValue}
                  </div>
                  <div className="mt-1 font-mono text-[9px] tracking-[1.5px] uppercase text-white/30">
                    At scan
                  </div>
                </div>
                <svg width="28" height="20" viewBox="0 0 28 20" fill="none" className="shrink-0">
                  <path d="M4 10H22M22 10L16 4M22 10L16 16" stroke="#C4922A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-center">
                  <div className="font-heading text-5xl font-bold text-gold sm:text-6xl" style={{ textShadow: "0 0 24px rgba(196,146,42,0.3)" }}>
                    {Math.round(ageNow)}
                  </div>
                  <div className="mt-1 font-mono text-[9px] tracking-[1.5px] uppercase text-gold/60">
                    Post-treatment
                  </div>
                </div>
              </div>
            </div>

            {/* Metric card: years recovered with arc */}
            <div className="rounded-xl border border-gold/25 bg-gold/5 backdrop-blur-sm p-5 sm:p-6">
              <p className="font-mono text-[10px] tracking-[2.5px] uppercase text-gold/80 mb-3">
                Years Recovered
              </p>
              <div className="flex items-center justify-center gap-5">
                {/* Arc */}
                <div className="relative h-[90px] w-[90px] shrink-0">
                  <svg width="90" height="90" viewBox="0 0 90 90" className="-rotate-90">
                    <circle cx="45" cy="45" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3" />
                    <circle
                      cx="45"
                      cy="45"
                      r={radius}
                      fill="none"
                      stroke="url(#arcGold)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={arcOffset}
                      style={{ filter: "drop-shadow(0 0 6px rgba(196,146,42,0.5))" }}
                    />
                    <defs>
                      <linearGradient id="arcGold" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#e6c068" />
                        <stop offset="100%" stopColor="#b8831e" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="font-heading text-2xl font-bold text-gold">
                      {Math.round(yearsNow)}
                    </div>
                  </div>
                </div>
                <div>
                  <div className="font-heading text-xl font-bold text-white">
                    {yearsRecovered} {yearsRecovered === 1 ? "year" : "years"} younger
                  </div>
                  <div className="mt-1 text-xs text-white/50">
                    biologically, post-treatment
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Protocol */}
          <div className="mb-8">
            <p className="font-mono text-[10px] tracking-[2.5px] uppercase text-gold/70 mb-4">
              Clinical Protocol
            </p>
            <ul className="space-y-2.5">
              {active.protocol.map((item, i) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[14px] text-white/70 sm:text-[15px]"
                  style={{
                    opacity: 0,
                    animation: `scan-bio-reveal 0.5s ease-out ${150 + i * 100}ms forwards`,
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0 mt-1 text-gold">
                    <path d="M3 7L6 10L11 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Outcome */}
          <div className="mb-8 rounded-xl border border-white/8 bg-white/[0.02] px-5 py-4">
            <p className="font-mono text-[10px] tracking-[2.5px] uppercase text-gold/70 mb-2">
              Outcome
            </p>
            <p className="text-[14px] leading-relaxed text-white/70 sm:text-[15px]">
              {active.outcome}
            </p>
          </div>

          {/* Pull quote */}
          <div className="rounded-xl border-l-2 border-gold/50 bg-gold/[0.03] backdrop-blur-sm px-5 py-5 sm:px-6 sm:py-6">
            <svg width="28" height="20" viewBox="0 0 28 20" fill="none" className="mb-3 text-gold/40">
              <path d="M5 16V10C5 6.5 7 4 11 3M19 16V10C19 6.5 21 4 25 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <p
              className="font-heading text-lg leading-relaxed text-white/90 italic sm:text-xl"
              dangerouslySetInnerHTML={{ __html: `"${active.quote}"` }}
            />
            <p className="mt-4 text-[11px] font-medium tracking-[1.5px] uppercase text-gold/70">
              — {active.attribution}
            </p>
          </div>
        </div>

        {/* Carousel controls */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={() => changeTo(index - 1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 backdrop-blur-sm transition-all hover:border-gold/60 hover:bg-gold/10 hover:text-gold"
            aria-label="Previous case"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="font-mono text-[11px] tracking-[1.5px] text-white/50">
            {String(index + 1).padStart(2, "0")} / {String(totalCases).padStart(2, "0")}
          </span>
          <button
            onClick={() => changeTo(index + 1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 backdrop-blur-sm transition-all hover:border-gold/60 hover:bg-gold/10 hover:text-gold"
            aria-label="Next case"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* CTA */}
        {ctaLabel && (
          <div className="mt-10 text-center">
            <Link
              href={ctaHref}
              className="gold-gradient gold-glow inline-flex items-center gap-2 rounded-xl px-8 py-4 font-heading text-sm font-bold tracking-[1.5px] text-white uppercase transition-opacity hover:opacity-95"
            >
              {ctaLabel}
              <ChevronRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
