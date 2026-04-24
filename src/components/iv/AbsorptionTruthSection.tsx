"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle, ChevronRight, Microscope, TrendingDown, Syringe, FlaskConical,
} from "lucide-react";

/**
 * Premium cinematic "absorption truth" section.
 *
 * Three zones:
 * 1. Header — eyebrow + heading + subheading
 * 2. Hero — IV drip close-up image on left, animated oral-vs-IV comparison chart on right
 * 3. Four truth cards — the medical realities, with thematic icons
 */
export default function AbsorptionTruthSection({
  ctaHref = "#booking-form",
}: {
  ctaHref?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-3 inline-flex items-center gap-2.5">
            <div className="scan-phase-dot" />
            <span className="font-mono text-[10px] tracking-[2.5px] uppercase text-gold/90">
              The Absorption Truth
            </span>
          </div>
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl lg:text-[46px] lg:leading-[1.1]">
            You&apos;ve Tried Everything.
            <br />
            <span className="gold-text">Here&apos;s Why Nothing Worked.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[14.5px] leading-relaxed text-white/55 sm:text-base">
            You sleep 8 hours and still wake up exhausted. Your skin looks dull despite an
            expensive skincare routine. Brain fog follows you through every meeting. You&apos;ve
            been told your bloodwork is &ldquo;normal&rdquo; — but you know something isn&apos;t right.
          </p>
        </div>

        {/* Hero: image + comparison chart */}
        <div className="mb-16 grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-8">
          {/* LEFT: Hero image with overlay */}
          <div className="relative overflow-hidden rounded-2xl border border-gold/20 bg-[#0a1326]" style={{ aspectRatio: "4/5" }}>
            <Image
              src="/images/treatments/iv-drip-closeup.png"
              alt="IV drip therapy close-up at Harley Street Wellness"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Gradient overlay for text legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1326] via-[#0a1326]/20 to-transparent" />
            {/* Radial gold glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(196,146,42,0.15)_0%,transparent_60%)] pointer-events-none" />

            {/* HUD overlays */}
            <div className="absolute left-4 top-4 flex items-center gap-2">
              <div className="scan-phase-dot" />
              <span className="font-mono text-[9px] tracking-[2px] uppercase text-gold/90">
                Direct Infusion · Live
              </span>
            </div>
            <div className="absolute right-4 top-4 font-mono text-[9px] tracking-[1.8px] uppercase text-white/40">
              Intravenous
            </div>

            {/* Bottom overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 backdrop-blur-md px-3 py-1">
                <Syringe size={12} className="text-gold" />
                <span className="font-mono text-[9.5px] font-semibold tracking-[1.8px] uppercase text-gold">
                  The Gold Standard
                </span>
              </div>
              <p className="font-heading text-xl font-bold leading-tight text-white sm:text-2xl">
                Your body doesn&apos;t digest IV nutrients.
                <br />
                <span className="text-gold">It receives them.</span>
              </p>
            </div>
          </div>

          {/* RIGHT: Comparison chart */}
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md p-6 sm:p-8">
            <p className="font-mono text-[10px] tracking-[2.5px] uppercase text-gold/80 mb-2">
              Absorption Comparison
            </p>
            <h3 className="font-heading text-xl font-bold text-white sm:text-2xl mb-7">
              What actually reaches your cells
            </h3>

            {/* Oral path */}
            <AbsorptionBar
              label="Oral Supplements"
              value={10}
              max={100}
              colorClass="#ff7b85"
              sublabel="5–15% reaches bloodstream"
              lossLabel="Up to 80% lost in digestion"
              inView={inView}
              delay={400}
            />

            {/* Divider */}
            <div className="my-6 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* IV path */}
            <AbsorptionBar
              label="IV Therapy"
              value={100}
              max={100}
              colorClass="#e6c068"
              sublabel="100% reaches bloodstream"
              lossLabel="Zero digestive loss"
              inView={inView}
              delay={900}
              isWinner
            />

            {/* Editorial line */}
            <p
              className="mt-8 border-l-2 border-gold/40 pl-4 text-[13.5px] italic leading-relaxed text-white/65 sm:text-sm"
              style={{
                opacity: 0,
                animation: inView ? "fade-in-up 0.6s ease-out 1.5s forwards" : undefined,
              }}
            >
              The problem isn&apos;t willpower — it&apos;s absorption. IV therapy bypasses the gut
              barrier entirely, delivering nutrients directly into your bloodstream at the
              concentration they need to be.
            </p>
          </div>
        </div>

        {/* Four truth cards */}
        <div className="grid gap-5 md:grid-cols-2">
          {TRUTHS.map((truth, i) => {
            const Icon = truth.icon;
            return (
              <div
                key={truth.title}
                className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-6 transition-all hover:border-gold/30 hover:bg-white/[0.05] sm:p-7"
                style={{
                  opacity: 0,
                  animation: inView
                    ? `scan-bio-reveal 0.6s ease-out ${1800 + i * 150}ms forwards`
                    : undefined,
                }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      truth.isPositive
                        ? "border-green-500/30 bg-green-500/10"
                        : "border-red-400/30 bg-red-400/10"
                    }`}
                  >
                    <Icon
                      size={19}
                      strokeWidth={1.6}
                      className={truth.isPositive ? "text-green-400" : "text-red-300"}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading text-[15.5px] font-bold text-white sm:text-base">
                      {truth.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-white/60 sm:text-[13.5px] sm:leading-relaxed">
                      {truth.body}
                    </p>
                  </div>
                </div>

                {/* Hover accent line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-[2px] scale-x-0 bg-gradient-to-r from-transparent via-gold/60 to-transparent transition-transform duration-500 group-hover:scale-x-100"
                />
              </div>
            );
          })}
        </div>

        {/* Editorial quote */}
        <div
          className="mt-14 text-center"
          style={{
            opacity: 0,
            animation: inView ? "fade-in-up 0.8s ease-out 2.6s forwards" : undefined,
          }}
        >
          <svg
            width="32"
            height="24"
            viewBox="0 0 32 24"
            fill="currentColor"
            aria-hidden="true"
            className="mx-auto mb-4 text-gold/40"
          >
            <path d="M10 2 Q2 2 2 10 L2 18 Q2 22 6 22 L10 22 Q14 22 14 18 L14 12 Q14 8 10 8 L8 8 Q8 4 12 3 Z M26 2 Q18 2 18 10 L18 18 Q18 22 22 22 L26 22 Q30 22 30 18 L30 12 Q30 8 26 8 L24 8 Q24 4 28 3 Z" />
          </svg>
          <blockquote className="mx-auto max-w-3xl font-heading text-lg italic leading-relaxed text-white/80 sm:text-xl md:text-2xl">
            This isn&apos;t a wellness trend. It&apos;s precision medicine — and it&apos;s why the
            world&apos;s top performers, executives, and athletes trust intravenous delivery over
            pills.
          </blockquote>
          <p className="mt-5 font-mono text-[10px] tracking-[2px] uppercase text-gold/60">
            — Harley Street Wellness
          </p>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href={ctaHref}
            className="gold-gradient gold-glow inline-flex items-center gap-2 rounded-xl px-8 py-4 font-heading text-sm font-bold tracking-[1.5px] text-white uppercase transition-opacity hover:opacity-95"
          >
            See My Biological Age
            <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

const TRUTHS: Array<{
  icon: typeof AlertTriangle;
  title: string;
  body: string;
  isPositive: boolean;
}> = [
  {
    icon: TrendingDown,
    title: "Your body absorbs only 5–15% of oral vitamins",
    body:
      "Your digestive system destroys up to 80% of oral supplements before they reach your cells — meaning most of what you take is wasted.",
    isPositive: false,
  },
  {
    icon: Microscope,
    title: "\"Normal\" bloodwork doesn't tell the whole story",
    body:
      "Standard panels miss intracellular deficiencies, mitochondrial dysfunction, and subclinical depletion that cause real, felt symptoms.",
    isPositive: false,
  },
  {
    icon: FlaskConical,
    title: "Oral supplements can't reach therapeutic levels",
    body:
      "Many nutrients require high blood concentrations to produce clinical effects — concentrations that the oral route physically cannot achieve.",
    isPositive: false,
  },
  {
    icon: Syringe,
    title: "IV therapy is the only way to guarantee delivery",
    body:
      "100% bioavailability. Every molecule goes directly into your bloodstream — at the concentration it needs to be, exactly where it needs to be.",
    isPositive: true,
  },
];

/* ══════════════════════════════════════════════════════════════ */
/*                     AbsorptionBar subcomponent                  */
/* ══════════════════════════════════════════════════════════════ */

function AbsorptionBar({
  label,
  value,
  max,
  colorClass,
  sublabel,
  lossLabel,
  inView,
  delay,
  isWinner = false,
}: {
  label: string;
  value: number;
  max: number;
  colorClass: string;
  sublabel: string;
  lossLabel: string;
  inView: boolean;
  delay: number;
  isWinner?: boolean;
}) {
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => {
      const start = performance.now();
      const dur = 1600;
      let frame = 0;
      const tick = (now: number) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setAnimated(value * eased);
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(frame);
    }, delay);
    return () => clearTimeout(t);
  }, [inView, value, delay]);

  const pct = (animated / max) * 100;

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <div className="flex items-center gap-2">
          <span className="font-heading text-sm font-bold text-white">
            {label}
          </span>
          {isWinner && (
            <span className="rounded-full bg-gold/20 border border-gold/40 px-2 py-0.5 font-mono text-[8.5px] font-semibold tracking-[1.5px] uppercase text-gold">
              ✓ Gold Standard
            </span>
          )}
        </div>
        <span
          className="font-heading text-2xl font-bold tabular-nums"
          style={{
            color: colorClass,
            textShadow: isWinner ? "0 0 16px rgba(196,146,42,0.4)" : undefined,
          }}
        >
          {Math.round(animated)}%
        </span>
      </div>

      {/* Bar */}
      <div className="relative h-8 overflow-hidden rounded-md bg-white/5">
        {/* Filled portion */}
        <div
          className="relative h-full overflow-hidden transition-[width] duration-75"
          style={{
            width: `${pct}%`,
            background: isWinner
              ? `linear-gradient(90deg, hsla(42, 70%, 45%, 0.9), ${colorClass})`
              : `linear-gradient(90deg, ${colorClass}70, ${colorClass})`,
            boxShadow: isWinner ? `0 0 12px ${colorClass}66` : undefined,
          }}
        >
          {/* Animated shimmer */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
              animation: "shimmer 2.4s linear infinite",
            }}
          />
        </div>

        {/* Tick marks */}
        <div className="pointer-events-none absolute inset-0 flex">
          {[25, 50, 75].map((p) => (
            <div
              key={p}
              className="absolute top-0 bottom-0 w-px bg-white/10"
              style={{ left: `${p}%` }}
            />
          ))}
        </div>
      </div>

      {/* Sublabels */}
      <div className="mt-2 flex items-baseline justify-between gap-3">
        <span className="font-mono text-[10px] tracking-[1.5px] uppercase text-white/50">
          {sublabel}
        </span>
        <span
          className="font-mono text-[10px] tracking-[1.5px] uppercase"
          style={{ color: isWinner ? "rgba(196,146,42,0.85)" : "rgba(255,123,133,0.7)" }}
        >
          {lossLabel}
        </span>
      </div>
    </div>
  );
}
