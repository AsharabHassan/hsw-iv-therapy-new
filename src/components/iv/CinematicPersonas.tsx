"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type PersonaScene =
  | "photoaged"    // skin cross-section with UV rays
  | "oxidative"    // cell with free radicals being neutralised
  | "collagen"     // mesh degradation & repair
  | "inflammaging" // T-cells under stress
  | "stress"       // cortisol wave calming
  | "postillness"  // recovery curve
  | "fatigue"      // depleted battery / mitochondria
  | "brainfog"     // synapses firing
  | "recovery"     // muscle repair
  | "composite";   // all three bioage rings

export interface PersonaProfile {
  icon: LucideIcon;
  /** Tag badge text — e.g., "SKIN AGE 5+ YEARS AHEAD" */
  flag: string;
  /** Persona name — e.g., "Photo-aged skin" */
  title: string;
  /** Body description paragraph */
  description: string;
  /** Bullet list of what the IV improves */
  improvements: string[];
  /** Visual scene identifier — determines which illustration renders */
  scene: PersonaScene;
  /** Color hue (0-360) — defaults to gold (40) */
  hue?: number;
}

export interface CinematicPersonasProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  personas: PersonaProfile[];
  ctaLabel: string;
  ctaHref: string;
}

const AUTO_ADVANCE_MS = 7000;

export default function CinematicPersonas({
  eyebrow,
  heading,
  subheading,
  personas,
  ctaLabel,
  ctaHref,
}: CinematicPersonasProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (!inView || userInteracted) return;
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % personas.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [inView, userInteracted, personas.length]);

  const select = useCallback((i: number) => {
    setActiveIndex(i);
    setUserInteracted(true);
  }, []);

  const active = personas[activeIndex];
  const activeHue = active.hue ?? 40;

  return (
    <section
      ref={rootRef}
      className="scan-surface relative overflow-hidden px-4 py-20 sm:py-24"
      onMouseEnter={() => setUserInteracted(true)}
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
              {eyebrow}
            </span>
          </div>
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
            {heading}
          </h2>
          <p className="mt-3 text-sm text-white/50 max-w-2xl mx-auto">
            {subheading}
          </p>
        </div>

        {/* Persona tabs */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1 sm:justify-center scrollbar-hide">
          {personas.map((p, i) => {
            const Icon = p.icon;
            const isActive = i === activeIndex;
            const h = p.hue ?? 40;
            return (
              <button
                key={p.title}
                onClick={() => select(i)}
                className={`group flex shrink-0 items-center gap-2.5 rounded-full border backdrop-blur-sm px-4 py-2 transition-all ${
                  isActive
                    ? "border-gold/50"
                    : "border-white/10 bg-white/[0.03] hover:border-gold/30"
                }`}
                style={
                  isActive
                    ? {
                        background: `hsla(${h}, 70%, 50%, 0.12)`,
                        boxShadow: `0 0 20px hsla(${h}, 70%, 50%, 0.2)`,
                      }
                    : undefined
                }
              >
                <Icon
                  size={14}
                  style={{
                    color: isActive ? `hsl(${h}, 80%, 65%)` : "rgba(255,255,255,0.5)",
                  }}
                />
                <span
                  className="font-mono text-[10px] tracking-[1.5px] uppercase whitespace-nowrap"
                  style={{
                    color: isActive ? "#ffffff" : "rgba(255,255,255,0.55)",
                  }}
                >
                  Profile 0{i + 1}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main stage */}
        <div
          key={`stage-${activeIndex}`}
          className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md"
          style={{ animation: "fade-in 0.5s ease-out" }}
        >
          <div className="grid gap-0 lg:grid-cols-[1.1fr_1fr]">
            {/* LEFT: Illustration */}
            <div
              className="relative flex items-center justify-center p-6 sm:p-8"
              style={{
                minHeight: "460px",
                background: `radial-gradient(circle at 50% 50%, hsla(${activeHue}, 70%, 30%, 0.12) 0%, transparent 70%)`,
              }}
            >
              <SceneRenderer scene={active.scene} hue={activeHue} key={`scene-${activeIndex}`} />

              {/* HUD corner labels */}
              <div className="pointer-events-none absolute left-5 top-5 font-mono text-[9px] tracking-[1.8px] uppercase text-white/35">
                Bio-Age Analysis
              </div>
              <div className="pointer-events-none absolute right-5 top-5 flex items-center gap-1.5">
                <div
                  className="h-1.5 w-1.5 animate-pulse rounded-full"
                  style={{ background: `hsl(${activeHue}, 80%, 60%)` }}
                />
                <span
                  className="font-mono text-[9px] tracking-[1.8px] uppercase"
                  style={{ color: `hsla(${activeHue}, 80%, 70%, 0.9)` }}
                >
                  Live scan
                </span>
              </div>
            </div>

            {/* RIGHT: Info */}
            <div className="border-t border-white/8 bg-[#0a1326]/50 p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
              {/* Flag */}
              <div
                className="mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1"
                style={{
                  borderColor: `hsla(${activeHue}, 70%, 50%, 0.4)`,
                  background: `hsla(${activeHue}, 70%, 50%, 0.1)`,
                  animation: "fade-in 0.4s ease-out 0.1s both",
                }}
              >
                <div
                  className="h-1.5 w-1.5 rounded-full animate-pulse"
                  style={{ background: `hsl(${activeHue}, 80%, 60%)` }}
                />
                <span
                  className="font-mono text-[9.5px] font-semibold tracking-[1.8px] uppercase"
                  style={{ color: `hsla(${activeHue}, 80%, 70%, 1)` }}
                >
                  {active.flag}
                </span>
              </div>

              <h3
                className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl"
                style={{ animation: "fade-in-up 0.5s ease-out 0.2s both" }}
              >
                {active.title}
              </h3>

              <p
                className="mt-5 text-[14.5px] leading-relaxed text-white/65 sm:text-[15.5px]"
                style={{ animation: "fade-in-up 0.5s ease-out 0.3s both" }}
              >
                {active.description}
              </p>

              {/* Improvements */}
              <div className="mt-7">
                <p className="font-mono text-[10px] tracking-[2px] uppercase text-gold/70 mb-3">
                  What this IV reverses
                </p>
                <ul className="space-y-2.5">
                  {active.improvements.map((item, i) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[13.5px] text-white/70 sm:text-sm"
                      style={{
                        opacity: 0,
                        animation: `scan-bio-reveal 0.5s ease-out ${400 + i * 100}ms forwards`,
                      }}
                    >
                      <div
                        className="mt-[5px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                        style={{ background: `hsla(${activeHue}, 70%, 50%, 0.15)` }}
                      >
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path
                            d="M2 5L4 7L8 3"
                            stroke={`hsl(${activeHue}, 80%, 65%)`}
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Progress dots */}
              <div className="mt-8 flex items-center gap-1.5">
                {personas.map((_, i) => (
                  <div
                    key={i}
                    className="h-[3px] rounded-sm transition-all"
                    style={{
                      width: i === activeIndex ? "32px" : "8px",
                      background:
                        i === activeIndex
                          ? `linear-gradient(90deg, hsl(${activeHue}, 80%, 55%), hsl(${activeHue}, 70%, 65%))`
                          : "rgba(255,255,255,0.15)",
                      boxShadow:
                        i === activeIndex
                          ? `0 0 8px hsla(${activeHue}, 80%, 55%, 0.6)`
                          : undefined,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Link
            href={ctaHref}
            className="gold-gradient gold-glow inline-flex items-center gap-2 rounded-xl px-8 py-4 font-heading text-sm font-bold tracking-[1.5px] text-white uppercase transition-opacity hover:opacity-95"
          >
            {ctaLabel}
            <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════ */
/*                         SCENE RENDERERS                             */
/* ══════════════════════════════════════════════════════════════════ */

function SceneRenderer({ scene, hue }: { scene: PersonaScene; hue: number }) {
  switch (scene) {
    case "photoaged":
      return <PhotoAgedScene hue={hue} />;
    case "oxidative":
      return <OxidativeScene hue={hue} />;
    case "collagen":
      return <CollagenScene hue={hue} />;
    case "inflammaging":
      return <InflammagingScene hue={hue} />;
    case "stress":
      return <StressScene hue={hue} />;
    case "postillness":
      return <PostIllnessScene hue={hue} />;
    case "fatigue":
      return <FatigueScene hue={hue} />;
    case "brainfog":
      return <BrainFogScene hue={hue} />;
    case "recovery":
      return <RecoveryScene hue={hue} />;
    case "composite":
      return <CompositeScene hue={hue} />;
  }
}

/* ── Photo-aged skin: cross-section with UV ray absorption ── */
function PhotoAgedScene({ hue }: { hue: number }) {
  return (
    <svg viewBox="0 0 400 360" className="w-full max-w-[420px]">
      <defs>
        <linearGradient id={`skin-grad-${hue}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={`hsla(${hue}, 70%, 60%, 0.25)`} />
          <stop offset="100%" stopColor={`hsla(${hue}, 70%, 30%, 0.1)`} />
        </linearGradient>
      </defs>

      {/* Sun */}
      <g style={{ animation: "fade-in 0.6s ease-out" }}>
        <circle cx="80" cy="60" r="18" fill={`hsl(${hue}, 90%, 70%)`} opacity="0.9" />
        <circle cx="80" cy="60" r="28" fill="none" stroke={`hsla(${hue}, 80%, 60%, 0.3)`} strokeWidth="1" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
          const rad = (a * Math.PI) / 180;
          const x1 = 80 + Math.cos(rad) * 32;
          const y1 = 60 + Math.sin(rad) * 32;
          const x2 = 80 + Math.cos(rad) * 40;
          const y2 = 60 + Math.sin(rad) * 40;
          return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke={`hsla(${hue}, 80%, 70%, 0.7)`} strokeWidth="2" strokeLinecap="round" />;
        })}
      </g>

      {/* UV rays hitting skin */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line
          key={i}
          x1={100 + i * 40}
          y1={90}
          x2={110 + i * 40}
          y2={200}
          stroke={`hsla(${hue}, 90%, 65%, 0.5)`}
          strokeWidth="1.5"
          strokeDasharray="3 4"
          style={{ animation: `uv-ray 2s ease-in-out ${i * 0.2}s infinite` }}
        />
      ))}

      {/* Skin layers */}
      <g transform="translate(0, 200)">
        <rect x="30" y="0" width="340" height="40" rx="4" fill={`hsla(${hue}, 40%, 40%, 0.3)`} stroke={`hsla(${hue}, 60%, 50%, 0.4)`} strokeWidth="1" />
        <rect x="30" y="45" width="340" height="55" rx="4" fill={`hsla(${hue}, 40%, 30%, 0.25)`} stroke={`hsla(${hue}, 50%, 40%, 0.3)`} strokeWidth="1" />
        <rect x="30" y="105" width="340" height="45" rx="4" fill={`hsla(${hue}, 30%, 20%, 0.2)`} stroke={`hsla(${hue}, 40%, 30%, 0.25)`} strokeWidth="1" />

        {/* Damage particles in epidermis */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <circle
            key={i}
            cx={60 + i * 45}
            cy={20}
            r="2.5"
            fill={`hsl(${hue}, 90%, 55%)`}
            style={{
              animation: `damage-pulse ${1.5 + (i % 3) * 0.3}s ease-in-out ${i * 0.15}s infinite`,
            }}
          />
        ))}

        {/* Labels */}
        <text x="40" y="15" fontSize="9" fill="rgba(255,255,255,0.4)" fontFamily="ui-monospace, monospace" letterSpacing="1">EPIDERMIS</text>
        <text x="40" y="62" fontSize="9" fill="rgba(255,255,255,0.35)" fontFamily="ui-monospace, monospace" letterSpacing="1">DERMIS</text>
        <text x="40" y="122" fontSize="9" fill="rgba(255,255,255,0.3)" fontFamily="ui-monospace, monospace" letterSpacing="1">SUBCUT.</text>
      </g>

      <style>{`
        @keyframes uv-ray {
          0%, 100% { opacity: 0.3; transform: translateY(-3px); }
          50% { opacity: 0.8; transform: translateY(3px); }
        }
        @keyframes damage-pulse {
          0%, 100% { opacity: 0.5; r: 2; }
          50% { opacity: 1; r: 3.5; }
        }
      `}</style>
    </svg>
  );
}

/* ── Oxidative stress: central cell with free radicals being neutralised ── */
function OxidativeScene({ hue }: { hue: number }) {
  return (
    <svg viewBox="0 0 400 360" className="w-full max-w-[420px]">
      <defs>
        <radialGradient id={`cell-grad-${hue}`}>
          <stop offset="0%" stopColor={`hsla(${hue}, 80%, 65%, 0.4)`} />
          <stop offset="60%" stopColor={`hsla(${hue}, 70%, 45%, 0.15)`} />
          <stop offset="100%" stopColor={`hsla(${hue}, 60%, 30%, 0)`} />
        </radialGradient>
      </defs>

      {/* Central cell */}
      <g>
        <circle cx="200" cy="180" r="110" fill={`url(#cell-grad-${hue})`} />
        <circle cx="200" cy="180" r="85" fill="none" stroke={`hsla(${hue}, 70%, 55%, 0.3)`} strokeWidth="1" strokeDasharray="1 3" style={{ animation: "spin 30s linear infinite", transformOrigin: "200px 180px" }} />
        <circle cx="200" cy="180" r="60" fill="none" stroke={`hsla(${hue}, 70%, 60%, 0.4)`} strokeWidth="1.5" />

        {/* Nucleus */}
        <circle cx="200" cy="180" r="28" fill={`hsla(${hue}, 70%, 50%, 0.3)`} stroke={`hsla(${hue}, 80%, 65%, 0.7)`} strokeWidth="1.2" />
        <circle cx="200" cy="180" r="12" fill={`hsl(${hue}, 80%, 60%)`} opacity="0.7" />
      </g>

      {/* Free radicals being neutralised - orbiting particles */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const cx = 200 + Math.cos(rad) * 90;
        const cy = 180 + Math.sin(rad) * 90;
        return (
          <g key={angle}>
            {/* Radical */}
            <circle
              cx={cx}
              cy={cy}
              r="5"
              fill="#ff7b85"
              opacity="0.8"
              style={{ animation: `radical-neutralise ${3 + (i % 3) * 0.5}s ease-in-out ${i * 0.2}s infinite` }}
            />
            {/* Shock wave when neutralised */}
            <circle
              cx={cx}
              cy={cy}
              r="5"
              fill="none"
              stroke={`hsl(${hue}, 90%, 70%)`}
              strokeWidth="1"
              opacity="0"
              style={{ animation: `neutralise-flash ${3 + (i % 3) * 0.5}s ease-in-out ${i * 0.2}s infinite` }}
            />
          </g>
        );
      })}

      {/* Glutathione tracer lines */}
      {[0, 72, 144, 216, 288].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x2 = 200 + Math.cos(rad) * 100;
        const y2 = 180 + Math.sin(rad) * 100;
        return (
          <line
            key={angle}
            x1="200"
            y1="180"
            x2={x2}
            y2={y2}
            stroke={`hsla(${hue}, 90%, 65%, 0.5)`}
            strokeWidth="1"
            strokeDasharray="2 4"
            style={{ animation: `tracer-draw ${2 + i * 0.3}s ease-in-out infinite` }}
          />
        );
      })}

      {/* Labels */}
      <text x="200" y="70" fontSize="9" fill={`hsla(${hue}, 80%, 70%, 0.7)`} fontFamily="ui-monospace, monospace" letterSpacing="1.5" textAnchor="middle">CELLULAR OXIDATION</text>

      <style>{`
        @keyframes radical-neutralise {
          0%, 100% { opacity: 0.8; transform: scale(1); fill: #ff7b85; }
          60% { opacity: 0.3; transform: scale(0.5); fill: hsl(${hue}, 80%, 60%); }
        }
        @keyframes neutralise-flash {
          0%, 55% { opacity: 0; transform: scale(1); }
          60% { opacity: 0.8; transform: scale(3); }
          100% { opacity: 0; transform: scale(5); }
        }
        @keyframes tracer-draw {
          0%, 100% { stroke-dashoffset: 0; }
          50% { stroke-dashoffset: 12; }
        }
      `}</style>
    </svg>
  );
}

/* ── Collagen: mesh web degradation + repair ── */
function CollagenScene({ hue }: { hue: number }) {
  // Mesh grid of nodes
  const nodes: Array<{ x: number; y: number }> = [];
  const cols = 5;
  const rows = 4;
  const startX = 100;
  const startY = 100;
  const gapX = 50;
  const gapY = 50;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      nodes.push({ x: startX + c * gapX + (r % 2 === 0 ? 0 : 25), y: startY + r * gapY });
    }
  }

  const bonds: Array<[number, number]> = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i = r * cols + c;
      if (c < cols - 1) bonds.push([i, i + 1]);
      if (r < rows - 1) bonds.push([i, i + cols]);
      if (r < rows - 1 && c < cols - 1) bonds.push([i, i + cols + 1]);
    }
  }

  return (
    <svg viewBox="0 0 400 360" className="w-full max-w-[420px]">
      <defs>
        <radialGradient id={`collagen-grad-${hue}`}>
          <stop offset="0%" stopColor={`hsla(${hue}, 70%, 50%, 0.2)`} />
          <stop offset="100%" stopColor={`hsla(${hue}, 70%, 50%, 0)`} />
        </radialGradient>
      </defs>

      <circle cx="200" cy="180" r="140" fill={`url(#collagen-grad-${hue})`} />

      {/* Bonds */}
      {bonds.map(([a, b], i) => {
        const na = nodes[a];
        const nb = nodes[b];
        const broken = (i * 7) % 11 < 3;
        return (
          <line
            key={`bond-${i}`}
            x1={na.x}
            y1={na.y}
            x2={nb.x}
            y2={nb.y}
            stroke={broken ? "rgba(255, 123, 133, 0.5)" : `hsla(${hue}, 80%, 65%, 0.6)`}
            strokeWidth={broken ? "0.8" : "1.4"}
            strokeDasharray={broken ? "3 5" : undefined}
            style={{
              animation: broken
                ? `bond-repair 4s ease-in-out ${(i % 5) * 0.3}s infinite`
                : `bond-glow 3s ease-in-out ${(i % 7) * 0.2}s infinite`,
            }}
          />
        );
      })}

      {/* Nodes */}
      {nodes.map((n, i) => (
        <g key={`node-${i}`}>
          <circle
            cx={n.x}
            cy={n.y}
            r="4"
            fill={`hsl(${hue}, 80%, 65%)`}
            opacity="0.9"
            style={{ animation: `node-pulse ${2 + (i % 4) * 0.3}s ease-in-out ${i * 0.08}s infinite` }}
          />
          <circle cx={n.x} cy={n.y} r="10" fill={`hsla(${hue}, 80%, 65%, 0.1)`} />
        </g>
      ))}

      {/* Label */}
      <text x="200" y="80" fontSize="9" fill={`hsla(${hue}, 80%, 70%, 0.7)`} fontFamily="ui-monospace, monospace" letterSpacing="1.5" textAnchor="middle">COLLAGEN MATRIX</text>

      <style>{`
        @keyframes bond-glow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.9; }
        }
        @keyframes bond-repair {
          0%, 60% { stroke: rgba(255, 123, 133, 0.5); stroke-dasharray: 3 5; }
          70%, 100% { stroke: hsla(${hue}, 80%, 65%, 0.6); stroke-dasharray: 0; }
        }
        @keyframes node-pulse {
          0%, 100% { opacity: 0.7; transform-origin: center; }
          50% { opacity: 1; }
        }
      `}</style>
    </svg>
  );
}

/* ── Inflammaging: immune cells under stress ── */
function InflammagingScene({ hue }: { hue: number }) {
  return (
    <svg viewBox="0 0 400 360" className="w-full max-w-[420px]">
      <defs>
        <radialGradient id={`inflam-grad-${hue}`}>
          <stop offset="0%" stopColor={`hsla(${hue}, 70%, 55%, 0.3)`} />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>

      <circle cx="200" cy="180" r="140" fill={`url(#inflam-grad-${hue})`} />

      {/* Central immune cell (T-cell) */}
      <circle cx="200" cy="180" r="38" fill={`hsla(${hue}, 60%, 40%, 0.35)`} stroke={`hsla(${hue}, 80%, 65%, 0.7)`} strokeWidth="1.5" />
      <circle cx="200" cy="180" r="18" fill={`hsl(${hue}, 70%, 55%)`} opacity="0.6" />

      {/* Inflammation markers (red particles attacking) */}
      {[0, 30, 60, 120, 150, 210, 240, 300, 330].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const r = 80 + (i % 3) * 25;
        const cx = parseFloat((200 + Math.cos(rad) * r).toFixed(4));
        const cy = parseFloat((180 + Math.sin(rad) * r).toFixed(4));
        return (
          <circle
            key={angle}
            cx={cx}
            cy={cy}
            r="3.5"
            fill="#ff7b85"
            opacity="0.7"
            style={{ animation: `inflam-orbit ${4 + (i % 3)}s linear ${i * 0.2}s infinite` }}
          />
        );
      })}

      {/* Cytokine arrows emanating */}
      {[45, 135, 225, 315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <line
            key={angle}
            x1={parseFloat((200 + Math.cos(rad) * 40).toFixed(4))}
            y1={parseFloat((180 + Math.sin(rad) * 40).toFixed(4))}
            x2={parseFloat((200 + Math.cos(rad) * 90).toFixed(4))}
            y2={parseFloat((180 + Math.sin(rad) * 90).toFixed(4))}
            stroke={`hsla(${hue}, 80%, 65%, 0.5)`}
            strokeWidth="1"
            strokeDasharray="2 3"
            style={{ animation: `cyto-flow 2s linear ${i * 0.3}s infinite` }}
          />
        );
      })}

      <text x="200" y="80" fontSize="9" fill={`hsla(${hue}, 80%, 70%, 0.7)`} fontFamily="ui-monospace, monospace" letterSpacing="1.5" textAnchor="middle">T-CELL · INFLAMMAGING</text>

      <style>{`
        @keyframes inflam-orbit {
          from { transform: rotate(0deg); transform-origin: 200px 180px; }
          to { transform: rotate(360deg); transform-origin: 200px 180px; }
        }
        @keyframes cyto-flow {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: 10; }
        }
      `}</style>
    </svg>
  );
}

/* ── Stress: cortisol wave calming ── */
function StressScene({ hue }: { hue: number }) {
  return (
    <svg viewBox="0 0 400 360" className="w-full max-w-[420px]">
      {/* Wave pattern that goes from chaotic to smooth */}
      <path
        d="M 40 200 Q 80 120 120 200 T 200 200 T 280 200 T 360 200"
        fill="none"
        stroke={`hsla(${hue}, 70%, 55%, 0.3)`}
        strokeWidth="2"
      />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M 40 ${200 - 30 + i * 15} Q 80 ${180 - i * 10} 120 ${220 + i * 10} T 200 ${200 - i * 5} T 280 ${200 + i * 5} T 360 200`}
          fill="none"
          stroke={`hsla(${hue}, 80%, 60%, ${0.6 - i * 0.1})`}
          strokeWidth={2 - i * 0.3}
          strokeLinecap="round"
          style={{ animation: `cortisol-wave ${3 + i * 0.5}s ease-in-out ${i * 0.3}s infinite` }}
        />
      ))}

      {/* Cortisol "level" bar */}
      <g transform="translate(140, 270)">
        <rect x="0" y="0" width="120" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
        <rect x="0" y="0" width="70" height="6" rx="3" fill={`hsl(${hue}, 80%, 60%)`} style={{ animation: "stress-bar 4s ease-in-out infinite" }} />
        <text x="60" y="-8" fontSize="9" fill={`hsla(${hue}, 80%, 70%, 0.7)`} fontFamily="ui-monospace, monospace" letterSpacing="1" textAnchor="middle">CORTISOL</text>
      </g>

      <style>{`
        @keyframes cortisol-wave {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes stress-bar {
          0%, 100% { width: 92px; opacity: 0.9; }
          50% { width: 48px; opacity: 0.6; }
        }
      `}</style>
    </svg>
  );
}

/* ── Post-illness recovery: curve rising ── */
function PostIllnessScene({ hue }: { hue: number }) {
  return (
    <svg viewBox="0 0 400 360" className="w-full max-w-[420px]">
      {/* Recovery curve */}
      <defs>
        <linearGradient id={`recovery-grad-${hue}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ff7b85" />
          <stop offset="100%" stopColor={`hsl(${hue}, 80%, 60%)`} />
        </linearGradient>
      </defs>

      {/* Grid */}
      {[80, 130, 180, 230, 280].map((y) => (
        <line key={y} x1="40" y1={y} x2="360" y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      ))}

      {/* Baseline (where we started) */}
      <line x1="40" y1="260" x2="360" y2="260" stroke="rgba(255,123,133,0.3)" strokeWidth="1" strokeDasharray="4 4" />
      <text x="42" y="275" fontSize="8" fill="rgba(255,123,133,0.7)" fontFamily="ui-monospace, monospace" letterSpacing="1">ILL</text>

      {/* Target (healthy) */}
      <line x1="40" y1="120" x2="360" y2="120" stroke={`hsla(${hue}, 80%, 60%, 0.4)`} strokeWidth="1" strokeDasharray="4 4" />
      <text x="42" y="112" fontSize="8" fill={`hsla(${hue}, 80%, 70%, 0.8)`} fontFamily="ui-monospace, monospace" letterSpacing="1">BASELINE</text>

      {/* Curve */}
      <path
        d="M 40 260 Q 100 250 140 220 T 240 160 T 360 120"
        fill="none"
        stroke={`url(#recovery-grad-${hue})`}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="500"
        style={{ animation: "recovery-draw 3s ease-out 0.3s forwards", strokeDashoffset: 500 }}
      />

      {/* Data points */}
      {[{ x: 40, y: 260 }, { x: 140, y: 220 }, { x: 240, y: 160 }, { x: 360, y: 120 }].map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="5"
          fill={`hsl(${hue}, 80%, 65%)`}
          style={{ animation: `dot-appear 0.4s ease-out ${1 + i * 0.4}s both`, opacity: 0 }}
        />
      ))}

      <text x="200" y="60" fontSize="9" fill={`hsla(${hue}, 80%, 70%, 0.7)`} fontFamily="ui-monospace, monospace" letterSpacing="1.5" textAnchor="middle">RECOVERY TRAJECTORY</text>

      <style>{`
        @keyframes recovery-draw {
          to { stroke-dashoffset: 0; }
        }
        @keyframes dot-appear {
          from { opacity: 0; transform: scale(0); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </svg>
  );
}

/* ── Fatigue: mitochondria / battery ── */
function FatigueScene({ hue }: { hue: number }) {
  return (
    <svg viewBox="0 0 400 360" className="w-full max-w-[420px]">
      {/* Mitochondrion shape (elongated oval) */}
      <ellipse cx="200" cy="180" rx="130" ry="70" fill={`hsla(${hue}, 70%, 40%, 0.2)`} stroke={`hsla(${hue}, 80%, 60%, 0.5)`} strokeWidth="1.5" />
      <ellipse cx="200" cy="180" rx="105" ry="50" fill="none" stroke={`hsla(${hue}, 80%, 65%, 0.3)`} strokeWidth="1" strokeDasharray="2 4" />

      {/* Inner folds (cristae) */}
      {[-80, -55, -30, -5, 20, 45, 70].map((x, i) => (
        <path
          key={x}
          d={`M ${200 + x} ${140} Q ${200 + x - 8} ${180} ${200 + x} ${220}`}
          fill="none"
          stroke={`hsla(${hue}, 70%, 60%, 0.6)`}
          strokeWidth="1.2"
          style={{ animation: `crista-pulse ${2 + (i % 3) * 0.3}s ease-in-out ${i * 0.15}s infinite` }}
        />
      ))}

      {/* ATP molecules flowing out */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle
            cx={320}
            cy={180}
            r="4"
            fill={`hsl(${hue}, 90%, 70%)`}
            opacity="0"
            style={{ animation: `atp-emit 3s ease-out ${i * 0.7}s infinite` }}
          />
        </g>
      ))}

      {/* Energy bar */}
      <g transform="translate(140, 280)">
        <rect x="0" y="0" width="120" height="8" rx="4" fill="rgba(255,255,255,0.06)" />
        <rect x="0" y="0" width="40" height="8" rx="4" fill={`hsl(${hue}, 80%, 55%)`} style={{ animation: "energy-fill 4s ease-in-out infinite" }} />
        <text x="60" y="-8" fontSize="9" fill={`hsla(${hue}, 80%, 70%, 0.7)`} fontFamily="ui-monospace, monospace" letterSpacing="1" textAnchor="middle">ATP OUTPUT</text>
      </g>

      <text x="200" y="80" fontSize="9" fill={`hsla(${hue}, 80%, 70%, 0.7)`} fontFamily="ui-monospace, monospace" letterSpacing="1.5" textAnchor="middle">MITOCHONDRION</text>

      <style>{`
        @keyframes crista-pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }
        @keyframes atp-emit {
          0% { transform: translate(0, 0); opacity: 0; }
          20% { opacity: 1; }
          100% { transform: translate(50px, -20px); opacity: 0; }
        }
        @keyframes energy-fill {
          0%, 100% { width: 35px; }
          50% { width: 95px; }
        }
      `}</style>
    </svg>
  );
}

/* ── Brain fog: synapses firing ── */
function BrainFogScene({ hue }: { hue: number }) {
  const neurons = [
    { x: 120, y: 140 }, { x: 200, y: 100 }, { x: 280, y: 140 },
    { x: 160, y: 180 }, { x: 240, y: 180 },
    { x: 120, y: 220 }, { x: 200, y: 240 }, { x: 280, y: 220 },
  ];
  const connections: Array<[number, number]> = [
    [0, 1], [1, 2], [0, 3], [3, 1], [1, 4], [2, 4],
    [3, 5], [3, 6], [4, 6], [4, 7], [5, 6], [6, 7],
  ];

  return (
    <svg viewBox="0 0 400 360" className="w-full max-w-[420px]">
      {/* Brain outline */}
      <path
        d="M 100 180 Q 100 100 200 80 Q 300 100 300 180 Q 300 260 200 280 Q 100 260 100 180"
        fill={`hsla(${hue}, 70%, 40%, 0.08)`}
        stroke={`hsla(${hue}, 80%, 60%, 0.3)`}
        strokeWidth="1.5"
      />

      {/* Connections (synapses) */}
      {connections.map(([a, b], i) => {
        const na = neurons[a];
        const nb = neurons[b];
        return (
          <line
            key={i}
            x1={na.x}
            y1={na.y}
            x2={nb.x}
            y2={nb.y}
            stroke={`hsla(${hue}, 80%, 65%, 0.4)`}
            strokeWidth="1"
            style={{ animation: `synapse-fire ${2 + (i % 4) * 0.4}s ease-in-out ${i * 0.15}s infinite` }}
          />
        );
      })}

      {/* Neurons */}
      {neurons.map((n, i) => (
        <g key={i}>
          <circle
            cx={n.x}
            cy={n.y}
            r="10"
            fill={`hsla(${hue}, 80%, 65%, 0.15)`}
          />
          <circle
            cx={n.x}
            cy={n.y}
            r="4"
            fill={`hsl(${hue}, 80%, 65%)`}
            style={{ animation: `neuron-fire ${2 + (i % 4) * 0.3}s ease-in-out ${i * 0.12}s infinite` }}
          />
        </g>
      ))}

      <text x="200" y="60" fontSize="9" fill={`hsla(${hue}, 80%, 70%, 0.7)`} fontFamily="ui-monospace, monospace" letterSpacing="1.5" textAnchor="middle">NEURAL NETWORK</text>

      <style>{`
        @keyframes synapse-fire {
          0%, 100% { stroke: hsla(${hue}, 80%, 65%, 0.3); }
          50% { stroke: hsla(${hue}, 90%, 75%, 0.9); }
        }
        @keyframes neuron-fire {
          0%, 100% { opacity: 0.6; transform-origin: center; }
          50% { opacity: 1; filter: drop-shadow(0 0 4px hsl(${hue}, 80%, 65%)); }
        }
      `}</style>
    </svg>
  );
}

/* ── Recovery: muscle fibers rebuilding ── */
function RecoveryScene({ hue }: { hue: number }) {
  return (
    <svg viewBox="0 0 400 360" className="w-full max-w-[420px]">
      {/* Muscle fibers */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <g key={i}>
          <rect
            x={80}
            y={100 + i * 22}
            width={240}
            height={10}
            rx={5}
            fill={`hsla(${hue}, 70%, 45%, 0.15)`}
            stroke={`hsla(${hue}, 80%, 60%, 0.5)`}
            strokeWidth="1"
          />
          {/* Rebuild animation — bar fills from left */}
          <rect
            x={80}
            y={100 + i * 22}
            width={240}
            height={10}
            rx={5}
            fill={`hsl(${hue}, 80%, 60%)`}
            style={{
              transformOrigin: "left center",
              animation: `fiber-repair ${3 + (i % 3) * 0.5}s ease-out ${i * 0.25}s infinite`,
            }}
          />
        </g>
      ))}

      <text x="200" y="80" fontSize="9" fill={`hsla(${hue}, 80%, 70%, 0.7)`} fontFamily="ui-monospace, monospace" letterSpacing="1.5" textAnchor="middle">MUSCLE REPAIR</text>

      <style>{`
        @keyframes fiber-repair {
          0% { transform: scaleX(0); opacity: 0.5; }
          50% { transform: scaleX(1); opacity: 1; }
          100% { transform: scaleX(0); opacity: 0.5; }
        }
      `}</style>
    </svg>
  );
}

/* ── Composite: three bio-age rings ── */
function CompositeScene({ hue }: { hue: number }) {
  const dimensions = [
    { label: "IMMUNE", radius: 120, offset: 0.75 },
    { label: "SKIN", radius: 90, offset: 0.6 },
    { label: "CELLULAR", radius: 60, offset: 0.8 },
  ];
  return (
    <svg viewBox="0 0 400 360" className="w-full max-w-[420px]">
      {dimensions.map((d, i) => {
        const circumference = 2 * Math.PI * d.radius;
        return (
          <g key={d.label}>
            <circle cx="200" cy="180" r={d.radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
            <circle
              cx="200"
              cy="180"
              r={d.radius}
              fill="none"
              stroke={`hsl(${hue + i * 30}, 80%, 60%)`}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={`${circumference * d.offset} ${circumference}`}
              style={{
                transformOrigin: "200px 180px",
                transform: "rotate(-90deg)",
                animation: `ring-draw 2s cubic-bezier(0.2,0.8,0.3,1) ${i * 0.3}s both`,
                filter: `drop-shadow(0 0 4px hsla(${hue + i * 30}, 80%, 55%, 0.5))`,
              }}
            />
          </g>
        );
      })}

      {/* Center */}
      <circle cx="200" cy="180" r="28" fill={`hsla(${hue}, 70%, 50%, 0.2)`} stroke={`hsla(${hue}, 80%, 65%, 0.6)`} strokeWidth="1.5" />
      <text x="200" y="174" fontSize="10" fill="rgba(255,255,255,0.6)" fontFamily="ui-monospace, monospace" letterSpacing="1" textAnchor="middle">BIO</text>
      <text x="200" y="188" fontSize="10" fill={`hsl(${hue}, 80%, 70%)`} fontFamily="ui-monospace, monospace" letterSpacing="1" textAnchor="middle">AGE</text>

      {/* Dimension labels */}
      <text x="200" y="46" fontSize="9" fill={`hsla(${hue}, 80%, 70%, 0.7)`} fontFamily="ui-monospace, monospace" letterSpacing="1.5" textAnchor="middle">IMMUNE</text>
      <text x="200" y="76" fontSize="9" fill={`hsla(${hue + 30}, 80%, 70%, 0.7)`} fontFamily="ui-monospace, monospace" letterSpacing="1.5" textAnchor="middle">SKIN</text>
      <text x="200" y="108" fontSize="9" fill={`hsla(${hue + 60}, 80%, 70%, 0.7)`} fontFamily="ui-monospace, monospace" letterSpacing="1.5" textAnchor="middle">CELLULAR</text>

      <style>{`
        @keyframes ring-draw {
          from { stroke-dashoffset: ${2 * Math.PI * 120}; opacity: 0; }
          to { stroke-dashoffset: 0; opacity: 1; }
        }
      `}</style>
    </svg>
  );
}
