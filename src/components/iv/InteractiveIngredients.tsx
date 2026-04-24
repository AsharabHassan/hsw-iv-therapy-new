"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface IngredientItem {
  icon: LucideIcon;
  name: string;
  role: string;
  description: string;
  bioAgeNote: string;
  /** 0-360 — tints particles toward this hue (gold default ~40, blue ~210, green ~140) */
  hue?: number;
  /** Molecular structure style */
  molecule?: "tripeptide" | "ring" | "hub" | "dinucleotide" | "chain" | "branched";
  /** Approximate molecular formula for the HUD */
  formula?: string;
}

export interface InteractiveIngredientsProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  ingredients: IngredientItem[];
  ctaLabel: string;
  ctaHref: string;
}

const AUTO_ADVANCE_MS = 6500;
const MOLECULE_STRUCTURES: Record<NonNullable<IngredientItem["molecule"]>, Array<{ x: number; y: number }>> = {
  // Glutathione-like tripeptide: 3 amino acid backbone
  tripeptide: [
    { x: 50, y: 180 }, { x: 130, y: 140 }, { x: 210, y: 180 },
    { x: 290, y: 140 }, { x: 370, y: 180 },
    { x: 170, y: 80 }, { x: 250, y: 80 },
  ],
  // Vitamin C / Biotin ring
  ring: [
    { x: 210, y: 70 }, { x: 290, y: 110 }, { x: 290, y: 190 },
    { x: 210, y: 230 }, { x: 130, y: 190 }, { x: 130, y: 110 },
    { x: 210, y: 260 }, { x: 210, y: 40 },
  ],
  // Mineral hub (zinc etc.) — central atom with shell
  hub: [
    { x: 210, y: 150 }, { x: 210, y: 60 }, { x: 290, y: 110 },
    { x: 290, y: 190 }, { x: 210, y: 240 }, { x: 130, y: 190 },
    { x: 130, y: 110 },
  ],
  // NAD+ dinucleotide: two rings bridged
  dinucleotide: [
    { x: 100, y: 140 }, { x: 60, y: 100 }, { x: 60, y: 180 },
    { x: 140, y: 180 }, { x: 140, y: 100 },
    { x: 200, y: 150 }, { x: 260, y: 150 },
    { x: 320, y: 140 }, { x: 360, y: 100 }, { x: 360, y: 180 },
    { x: 280, y: 180 },
  ],
  // B-vitamin chain
  chain: [
    { x: 60, y: 150 }, { x: 130, y: 110 }, { x: 200, y: 150 },
    { x: 270, y: 110 }, { x: 340, y: 150 }, { x: 200, y: 220 },
  ],
  // Amino acid branched
  branched: [
    { x: 210, y: 150 }, { x: 130, y: 110 }, { x: 290, y: 110 },
    { x: 170, y: 220 }, { x: 250, y: 220 },
    { x: 60, y: 80 }, { x: 360, y: 80 },
  ],
};

const MOLECULE_BONDS: Record<NonNullable<IngredientItem["molecule"]>, Array<[number, number]>> = {
  tripeptide: [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [3, 6]],
  ring: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [3, 6], [0, 7]],
  hub: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6]],
  dinucleotide: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 7]],
  chain: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5]],
  branched: [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [2, 6]],
};

export default function InteractiveIngredients({
  eyebrow,
  heading,
  subheading,
  ingredients,
  ctaLabel,
  ctaHref,
}: InteractiveIngredientsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Observe viewport entry
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-advance until user interacts
  useEffect(() => {
    if (!inView || userInteracted) return;
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % ingredients.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [inView, userInteracted, ingredients.length]);

  // Keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!inView) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        setActiveIndex((i) => (i + 1) % ingredients.length);
        setUserInteracted(true);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        setActiveIndex((i) => (i - 1 + ingredients.length) % ingredients.length);
        setUserInteracted(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inView, ingredients.length]);

  const select = useCallback((i: number) => {
    setActiveIndex(i);
    setUserInteracted(true);
  }, []);

  const active = ingredients[activeIndex];
  const activeHue = active.hue ?? 40;
  const moleculeStyle = active.molecule ?? "tripeptide";

  return (
    <section
      ref={rootRef}
      className="scan-surface relative overflow-hidden px-4 pt-16 pb-20 sm:pt-20 sm:pb-24"
      onMouseEnter={() => setUserInteracted(true)}
    >
      {/* Canvas particle field */}
      <ParticleField hue={activeHue} running={inView} />

      {/* Grid + HUD corners */}
      <div className="scan-grid" />
      <div className="scan-hud-corner tl" />
      <div className="scan-hud-corner tr" />
      <div className="scan-hud-corner bl" />
      <div className="scan-hud-corner br" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-8 text-center">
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

        {/* Cinematic stage */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.015] backdrop-blur-sm">
          {/* Internal HUD decorations */}
          <div className="pointer-events-none absolute inset-0 z-[1]">
            <div className="absolute left-4 top-4 font-mono text-[9px] tracking-[2px] uppercase text-gold/60">
              <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-gold align-middle" />
              Ingredient Profile · Live
            </div>
            <div className="absolute right-4 top-4 font-mono text-[9px] tracking-[2px] uppercase text-white/40">
              {String(activeIndex + 1).padStart(2, "0")} / {String(ingredients.length).padStart(2, "0")}
            </div>
            <div className="absolute left-4 bottom-4 font-mono text-[9px] tracking-[2px] uppercase text-white/40">
              Spectrum: {active.formula ?? "—"}
            </div>
            <div className="absolute right-4 bottom-4 font-mono text-[9px] tracking-[2px] uppercase text-white/40">
              {active.role}
            </div>
          </div>

          <div className="grid gap-0 lg:grid-cols-[1fr_420px]">
            {/* Molecular stage (LEFT) */}
            <div className="relative flex items-center justify-center" style={{ minHeight: "500px" }}>
              <Molecule
                key={`mol-${activeIndex}`}
                style={moleculeStyle}
                hue={activeHue}
              />

              {/* Streaming data readouts */}
              <DataReadouts active={active} />
            </div>

            {/* Info panel (RIGHT) */}
            <div
              key={`info-${activeIndex}`}
              className="relative border-t border-white/8 bg-[#0a1326]/60 p-6 lg:border-t-0 lg:border-l lg:p-8"
              style={{ animation: "fade-in 0.6s ease-out" }}
            >
              {/* Vertical accent line */}
              <div
                className="absolute left-0 top-0 h-full w-[2px] hidden lg:block"
                style={{
                  background: `linear-gradient(180deg, transparent 0%, hsla(${activeHue}, 70%, 55%, 0.8) 50%, transparent 100%)`,
                  boxShadow: `0 0 12px hsla(${activeHue}, 70%, 55%, 0.6)`,
                }}
              />

              <p
                className="font-mono text-[10px] tracking-[2.5px] uppercase mb-3"
                style={{
                  color: `hsla(${activeHue}, 80%, 60%, 1)`,
                  animation: "fade-in 0.4s ease-out 0.1s both",
                }}
              >
                {active.role}
              </p>
              <h3
                className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl"
                style={{ animation: "fade-in-up 0.5s ease-out 0.15s both" }}
              >
                {active.name}
              </h3>

              {active.formula && (
                <p
                  className="mt-2 font-mono text-[11px] tracking-[1.5px] text-white/35"
                  style={{ animation: "fade-in 0.4s ease-out 0.2s both" }}
                >
                  {active.formula}
                </p>
              )}

              <p
                className="mt-5 text-[14px] leading-relaxed text-white/70"
                style={{ animation: "fade-in-up 0.5s ease-out 0.25s both" }}
              >
                {active.description}
              </p>

              {/* Bio-age callout */}
              <div
                className="mt-6 flex items-start gap-3 rounded-xl border-l-2 bg-white/[0.03] px-4 py-3.5"
                style={{
                  borderColor: `hsla(${activeHue}, 70%, 55%, 0.7)`,
                  animation: "fade-in-up 0.5s ease-out 0.35s both",
                }}
              >
                <div
                  className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                  style={{ background: `hsla(${activeHue}, 70%, 55%, 0.15)` }}
                >
                  <div
                    className="h-1.5 w-1.5 rounded-full animate-pulse"
                    style={{ background: `hsl(${activeHue}, 80%, 60%)` }}
                  />
                </div>
                <div>
                  <p
                    className="font-mono text-[9px] font-semibold tracking-[2px] uppercase"
                    style={{ color: `hsla(${activeHue}, 80%, 60%, 1)` }}
                  >
                    Bio-age Marker
                  </p>
                  <p className="mt-1 text-[12.5px] italic leading-relaxed text-white/70">
                    {active.bioAgeNote}
                  </p>
                </div>
              </div>

              {/* Progress indicator */}
              <div className="mt-7 flex items-center gap-1.5">
                {ingredients.map((_, i) => (
                  <div
                    key={i}
                    className={`h-[3px] rounded-sm transition-all ${
                      i === activeIndex ? "w-8" : "w-2 bg-white/15"
                    }`}
                    style={
                      i === activeIndex
                        ? {
                            background: `linear-gradient(90deg, hsl(${activeHue}, 80%, 55%), hsl(${activeHue}, 70%, 65%))`,
                            boxShadow: `0 0 8px hsla(${activeHue}, 80%, 55%, 0.6)`,
                          }
                        : undefined
                    }
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Ingredient tabs — bottom bar */}
          <div className="relative z-[2] border-t border-white/8 bg-[#07101f]/80 backdrop-blur-md">
            <div className="scrollbar-hide flex items-stretch overflow-x-auto">
              {ingredients.map((ing, i) => {
                const Icon = ing.icon;
                const isActive = i === activeIndex;
                const h = ing.hue ?? 40;
                return (
                  <button
                    key={ing.name}
                    onClick={() => select(i)}
                    className="group relative flex shrink-0 flex-col items-center gap-2 px-5 py-4 transition-all sm:px-7 sm:py-5"
                    style={{
                      opacity: isActive ? 1 : 0.55,
                    }}
                  >
                    {/* Active indicator line */}
                    <div
                      className="absolute left-0 right-0 top-0 h-[2px] transition-all"
                      style={{
                        background: isActive
                          ? `linear-gradient(90deg, transparent, hsl(${h}, 80%, 55%), transparent)`
                          : "transparent",
                        boxShadow: isActive ? `0 0 8px hsla(${h}, 80%, 55%, 0.6)` : undefined,
                      }}
                    />
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg border transition-all"
                      style={{
                        borderColor: isActive
                          ? `hsla(${h}, 70%, 55%, 0.5)`
                          : "rgba(255,255,255,0.08)",
                        background: isActive ? `hsla(${h}, 70%, 55%, 0.1)` : "rgba(255,255,255,0.02)",
                      }}
                    >
                      <Icon
                        size={17}
                        style={{
                          color: isActive ? `hsl(${h}, 80%, 65%)` : "rgba(255,255,255,0.5)",
                        }}
                        strokeWidth={1.6}
                      />
                    </div>
                    <span
                      className={`font-mono text-[9.5px] tracking-[1.5px] uppercase whitespace-nowrap transition-colors ${
                        isActive ? "text-white" : "text-white/45 group-hover:text-white/70"
                      }`}
                    >
                      {ing.name}
                    </span>
                  </button>
                );
              })}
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

/* ═══════════════ Particle Field ═══════════════ */

function ParticleField({ hue, running }: { hue: number; running: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Array<{
    x: number; y: number; vx: number; vy: number; r: number; life: number; maxLife: number;
  }>>([]);
  const rafRef = useRef<number>(0);
  const sizeRef = useRef({ w: 0, h: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !running) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      sizeRef.current = { w: rect.width, h: rect.height };
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    // Seed particles
    const count = window.innerWidth < 640 ? 45 : 80;
    particlesRef.current = Array.from({ length: count }, () => makeParticle(sizeRef.current));

    const draw = () => {
      const { w, h } = sizeRef.current;
      ctx.clearRect(0, 0, w, h);

      const particles = particlesRef.current;

      // Draw connecting lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p = particles[i];
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 130 * 130) {
            const alpha = (1 - Math.sqrt(d2) / 130) * 0.12;
            ctx.strokeStyle = `hsla(${hue}, 60%, 60%, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      // Update + draw particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.life++;
        if (
          p.x < -10 || p.x > w + 10 ||
          p.y < -10 || p.y > h + 10 ||
          p.life > p.maxLife
        ) {
          Object.assign(p, makeParticle({ w, h }));
        }

        const fadeIn = Math.min(p.life / 30, 1);
        const fadeOut = Math.min((p.maxLife - p.life) / 50, 1);
        const alpha = Math.min(fadeIn, fadeOut) * 0.7;

        ctx.fillStyle = `hsla(${hue}, 70%, 65%, ${alpha})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = `hsla(${hue}, 80%, 55%, ${alpha * 0.5})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [running, hue]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    />
  );
}

function makeParticle(size: { w: number; h: number }) {
  return {
    x: Math.random() * size.w,
    y: Math.random() * size.h,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    r: 1 + Math.random() * 2,
    life: 0,
    maxLife: 200 + Math.random() * 200,
  };
}

/* ═══════════════ Molecule ═══════════════ */

function Molecule({
  style,
  hue,
}: {
  style: NonNullable<IngredientItem["molecule"]>;
  hue: number;
}) {
  const atoms = MOLECULE_STRUCTURES[style];
  const bonds = MOLECULE_BONDS[style];
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  // Parallax rotation on mouse move
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      setRotation({ x: dy * 12, y: -dx * 12 });
    };
    const onLeave = () => setRotation({ x: 0, y: 0 });
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  // Continuous auto-rotation
  const [baseRotation, setBaseRotation] = useState(0);
  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      setBaseRotation((r) => (r + dt * 0.015) % 360);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center"
      style={{
        width: "420px",
        height: "320px",
        maxWidth: "100%",
        perspective: "800px",
      }}
    >
      {/* Decorative rings */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ animation: "fade-in 0.8s ease-out" }}
      >
        <div
          className="absolute rounded-full border"
          style={{
            width: 380,
            height: 380,
            borderColor: `hsla(${hue}, 70%, 60%, 0.15)`,
            borderStyle: "dashed",
          }}
        />
        <div
          className="absolute rounded-full border"
          style={{
            width: 280,
            height: 280,
            borderColor: `hsla(${hue}, 70%, 60%, 0.08)`,
          }}
        />
      </div>

      <svg
        width="420"
        height="320"
        viewBox="0 0 420 320"
        className="relative z-10"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y + baseRotation * 0.3}deg)`,
          transformStyle: "preserve-3d",
          transition: "transform 0.2s ease-out",
          filter: `drop-shadow(0 0 16px hsla(${hue}, 70%, 55%, 0.4))`,
        }}
      >
        <defs>
          <radialGradient id="atomGradient">
            <stop offset="0%" stopColor={`hsla(${hue}, 90%, 75%, 1)`} />
            <stop offset="60%" stopColor={`hsla(${hue}, 80%, 55%, 0.9)`} />
            <stop offset="100%" stopColor={`hsla(${hue}, 80%, 35%, 0.3)`} />
          </radialGradient>
          <linearGradient id="bondGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={`hsla(${hue}, 70%, 50%, 0.9)`} />
            <stop offset="100%" stopColor={`hsla(${hue}, 70%, 50%, 0.3)`} />
          </linearGradient>
        </defs>

        {/* Bonds */}
        {bonds.map(([from, to], i) => {
          const a = atoms[from];
          const b = atoms[to];
          if (!a || !b) return null;
          return (
            <g key={`bond-${i}`}>
              <line
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="url(#bondGradient)"
                strokeWidth="1.5"
                strokeLinecap="round"
                style={{
                  animation: `molecule-bond-draw 0.8s ease-out ${i * 80}ms both`,
                }}
              />
              {/* Bond pulse */}
              <line
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={`hsla(${hue}, 90%, 70%, 0.6)`}
                strokeWidth="0.8"
                strokeLinecap="round"
                strokeDasharray="3 6"
                style={{
                  animation: `molecule-bond-pulse ${2 + (i % 3) * 0.4}s linear infinite`,
                }}
              />
            </g>
          );
        })}

        {/* Atoms */}
        {atoms.map((atom, i) => (
          <g key={`atom-${i}`}>
            {/* Outer glow */}
            <circle
              cx={atom.x}
              cy={atom.y}
              r="16"
              fill={`hsla(${hue}, 80%, 55%, 0.15)`}
              style={{
                animation: `molecule-atom-pulse ${2 + (i % 4) * 0.3}s ease-in-out infinite`,
                transformOrigin: `${atom.x}px ${atom.y}px`,
              }}
            />
            {/* Main atom */}
            <circle
              cx={atom.x}
              cy={atom.y}
              r="7"
              fill="url(#atomGradient)"
              style={{
                animation: `molecule-atom-appear 0.6s cubic-bezier(0.2,0.8,0.3,1.2) ${i * 90}ms both`,
                transformOrigin: `${atom.x}px ${atom.y}px`,
              }}
            />
            {/* Highlight */}
            <circle
              cx={atom.x - 2}
              cy={atom.y - 2}
              r="2"
              fill="rgba(255,255,255,0.6)"
              style={{
                animation: `molecule-atom-appear 0.6s cubic-bezier(0.2,0.8,0.3,1.2) ${i * 90}ms both`,
              }}
            />
          </g>
        ))}

        {/* Ambient orbit particles */}
        {[0, 72, 144, 216, 288].map((angle, i) => {
          const rad = ((angle + baseRotation * 2) * Math.PI) / 180;
          const orbitR = 160;
          const x = 210 + Math.cos(rad) * orbitR;
          const y = 160 + Math.sin(rad) * orbitR * 0.5;
          return (
            <circle
              key={`orbit-${i}`}
              cx={x}
              cy={y}
              r="1.5"
              fill={`hsla(${hue}, 80%, 70%, 0.6)`}
            />
          );
        })}
      </svg>
    </div>
  );
}

/* ═══════════════ Data Readouts ═══════════════ */

function DataReadouts({ active }: { active: IngredientItem }) {
  return (
    <>
      {/* Left side streaming data */}
      <div className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 hidden flex-col gap-1 sm:flex">
        <DataLine label="Type" value={active.role} delay={200} />
        <DataLine label="Status" value="Active" delay={350} />
        <DataLine label="Binding" value="High" delay={500} />
        <DataLine label="Uptake" value="IV Direct" delay={650} />
      </div>

      {/* Right side */}
      <div className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 hidden flex-col gap-1 text-right sm:flex lg:hidden">
        {active.formula && (
          <DataLine label="Formula" value={active.formula} delay={300} align="right" />
        )}
      </div>
    </>
  );
}

function DataLine({
  label,
  value,
  delay,
  align = "left",
}: {
  label: string;
  value: string;
  delay: number;
  align?: "left" | "right";
}) {
  return (
    <div
      className={`flex items-baseline gap-2 font-mono text-[9px] tracking-[1.5px] uppercase ${
        align === "right" ? "flex-row-reverse" : ""
      }`}
      style={{
        opacity: 0,
        animation: `fade-in 0.4s ease-out ${delay}ms forwards`,
      }}
    >
      <span className="text-white/30">{label}</span>
      <span className="text-gold/70">{value}</span>
    </div>
  );
}
