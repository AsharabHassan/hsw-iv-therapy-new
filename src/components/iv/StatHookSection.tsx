"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface StatHookSectionProps {
  /** Small uppercase label above the stat, e.g. "CLINICAL EVIDENCE" */
  eyebrow: string;
  /** The full stat string including any prefix/suffix (e.g., "2×", "73%", "~50%") */
  statValue: string;
  /** Small uppercase caption below the stat number */
  statCaption: string;
  /** Right-side body paragraph */
  body: string;
  /** Optional quote attribution/source line */
  source?: string;
  /** CTA button label */
  ctaLabel: string;
  /** CTA href/anchor */
  ctaHref?: string;
}

/**
 * Parse a stat string into the count-up target + the non-numeric suffix/prefix
 * so we can animate the number but keep the original formatting intact.
 */
function parseStat(value: string): { target: number; prefix: string; suffix: string } {
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { target: 0, prefix: "", suffix: value };
  return {
    prefix: match[1] ?? "",
    target: parseFloat(match[2]),
    suffix: match[3] ?? "",
  };
}

export default function StatHookSection({
  eyebrow,
  statValue,
  statCaption,
  body,
  source,
  ctaLabel,
  ctaHref = "#booking-form",
}: StatHookSectionProps) {
  const { prefix, target, suffix } = parseStat(statValue);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const animatedTarget = useCountUp(target, visible, 1800);
  const isInteger = Number.isInteger(target);
  const displayNumber = isInteger ? Math.round(animatedTarget) : animatedTarget.toFixed(1);

  // Arc geometry
  const radius = 96;
  const circumference = 2 * Math.PI * radius;
  const arcOffset = visible ? 0 : circumference;

  return (
    <section
      ref={rootRef}
      className="scan-surface relative overflow-hidden px-4 py-20 sm:py-24"
    >
      <div className="scan-grid" />
      <div className="scan-hud-corner tl" />
      <div className="scan-hud-corner tr" />
      <div className="scan-hud-corner bl" />
      <div className="scan-hud-corner br" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Eyebrow */}
        <div
          className="mb-10 flex items-center gap-2.5 justify-center md:justify-start"
          style={{
            opacity: 0,
            animation: visible ? "fade-in 0.6s ease-out forwards" : undefined,
          }}
        >
          <div className="scan-phase-dot" />
          <span className="font-mono text-[10px] tracking-[2.5px] uppercase text-gold/90">
            {eyebrow}
          </span>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16">
          {/* LEFT: stat with gold arc backdrop */}
          <div className="relative flex flex-col items-center justify-center md:items-start">
            <div className="relative flex h-[240px] w-[240px] items-center justify-center sm:h-[280px] sm:w-[280px]">
              {/* Decorative arc */}
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 240 240"
                className="absolute inset-0 -rotate-[135deg]"
              >
                <defs>
                  <linearGradient id="statArc" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#e6c068" />
                    <stop offset="100%" stopColor="#b8831e" />
                  </linearGradient>
                </defs>
                {/* Track */}
                <circle
                  cx="120"
                  cy="120"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth="1"
                />
                {/* Animated arc — 3/4 of the ring */}
                <circle
                  cx="120"
                  cy="120"
                  r={radius}
                  fill="none"
                  stroke="url(#statArc)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeDasharray={`${circumference * 0.75} ${circumference}`}
                  strokeDashoffset={arcOffset}
                  style={{
                    transition: "stroke-dashoffset 1.6s cubic-bezier(0.2, 0.8, 0.3, 1)",
                    filter: "drop-shadow(0 0 8px rgba(196,146,42,0.5))",
                  }}
                />
                {/* Tick marks */}
                {[0, 45, 90, 135, 180, 225, 270].map((angle) => {
                  const rad = (angle * Math.PI) / 180;
                  const x1 = 120 + Math.cos(rad) * (radius + 8);
                  const y1 = 120 + Math.sin(rad) * (radius + 8);
                  const x2 = 120 + Math.cos(rad) * (radius + 12);
                  const y2 = 120 + Math.sin(rad) * (radius + 12);
                  return (
                    <line
                      key={angle}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="rgba(196,146,42,0.3)"
                      strokeWidth="1"
                    />
                  );
                })}
              </svg>

              {/* Stat number centered */}
              <div className="relative z-10 flex flex-col items-center">
                <div
                  className="font-heading font-bold leading-none text-gold"
                  style={{
                    fontSize: "clamp(64px, 12vw, 104px)",
                    textShadow: "0 0 32px rgba(196,146,42,0.35)",
                  }}
                >
                  {prefix}
                  {displayNumber}
                  {suffix}
                </div>
              </div>

              {/* Outer ring decoration */}
              <div className="pointer-events-none absolute inset-[-16px] rounded-full border border-gold/10" />
            </div>

            {/* Stat caption below the arc */}
            <p
              className="mt-5 max-w-[280px] text-center font-mono text-[10.5px] tracking-[1.8px] uppercase text-white/55 md:text-left"
              style={{
                opacity: 0,
                animation: visible ? "fade-in-up 0.6s ease-out 0.8s forwards" : undefined,
              }}
            >
              {statCaption}
            </p>
          </div>

          {/* RIGHT: body + CTA */}
          <div
            className="relative"
            style={{
              opacity: 0,
              animation: visible ? "fade-in-up 0.6s ease-out 0.4s forwards" : undefined,
            }}
          >
            {/* Gold accent bar */}
            <div className="mb-6 h-[2px] w-12 bg-gradient-to-r from-gold to-gold/0" />

            <blockquote className="font-heading text-xl font-medium leading-relaxed text-white sm:text-2xl">
              &ldquo;{body}&rdquo;
            </blockquote>

            {source && (
              <p className="mt-4 font-mono text-[10px] tracking-[1.5px] uppercase text-white/40">
                — {source}
              </p>
            )}

            <Link
              href={ctaHref}
              className="mt-8 inline-flex items-center gap-2 rounded-xl border border-gold/40 bg-gold/10 backdrop-blur-sm px-6 py-3.5 font-heading text-sm font-bold tracking-[1px] text-gold uppercase transition-all hover:border-gold/70 hover:bg-gold/20"
            >
              {ctaLabel}
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function useCountUp(target: number, trigger: boolean, duration: number) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!trigger) {
      setValue(0);
      return;
    }
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(target * eased);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, trigger, duration]);
  return value;
}
