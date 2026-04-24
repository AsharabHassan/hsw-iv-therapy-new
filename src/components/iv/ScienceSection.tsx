"use client";

import { useEffect, useRef, useState } from "react";
import { useScrollReveal, useStaggerReveal } from "@/hooks/useScrollReveal";
import type { ScienceSectionData } from "@/lib/scienceContent";
import {
  Flame, Shield, Moon, Droplets, Sun, TrendingDown,
  Candy, Syringe, BatteryLow, Dna, Skull, ScanLine,
} from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  flame: Flame,
  shield: Shield,
  moon: Moon,
  droplets: Droplets,
  sun: Sun,
  "trending-down": TrendingDown,
  candy: Candy,
  syringe: Syringe,
  "battery-low": BatteryLow,
  dna: Dna,
  skull: Skull,
  "scan-line": ScanLine,
};

function DNAHelix({ width, height }: { width: number; height: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = width;
    canvas.height = height;

    let time = 0;

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const amplitude = Math.min(width * 0.12, 60);
      const verticalStep = 12;
      const phaseSpeed = 0.015;

      for (let y = -20; y < height + 20; y += verticalStep) {
        const phase = (y * 0.025) + time;

        const x1 = centerX + Math.sin(phase) * amplitude;
        const x2 = centerX - Math.sin(phase) * amplitude;

        const depthFactor1 = (Math.sin(phase) + 1) / 2;
        const depthFactor2 = 1 - depthFactor1;

        // Strand 1
        ctx.beginPath();
        ctx.arc(x1, y, 2 + depthFactor1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(196, 146, 42, ${0.15 + depthFactor1 * 0.25})`;
        ctx.fill();

        // Strand 2
        ctx.beginPath();
        ctx.arc(x2, y, 2 + depthFactor2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(196, 146, 42, ${0.15 + depthFactor2 * 0.25})`;
        ctx.fill();

        // Rungs connecting strands (every 3rd step)
        if (y % (verticalStep * 3) < verticalStep) {
          ctx.beginPath();
          ctx.moveTo(x1, y);
          ctx.lineTo(x2, y);
          ctx.strokeStyle = `rgba(196, 146, 42, ${0.06 + Math.min(depthFactor1, depthFactor2) * 0.08})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      time += phaseSpeed;
      frameRef.current = requestAnimationFrame(draw);
    }

    frameRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frameRef.current);
  }, [width, height]);

  return (
    <canvas
      ref={canvasRef}
      className="science-dna-canvas"
      aria-hidden="true"
    />
  );
}

function FloatingParticles() {
  const [particles, setParticles] = useState<Array<{
    left: string;
    top: string;
    size: number;
    duration: number;
    delay: number;
    color: string;
  }>>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 18 }, (_, i) => ({
        left: `${5 + Math.random() * 90}%`,
        top: `${5 + Math.random() * 90}%`,
        size: 3 + Math.random() * 5,
        duration: 6 + Math.random() * 8,
        delay: Math.random() * 5,
        color: i % 3 === 0
          ? "rgba(196, 146, 42, 0.2)"
          : i % 3 === 1
          ? "rgba(100, 160, 220, 0.12)"
          : "rgba(196, 146, 42, 0.1)",
      })),
    );
  }, []);

  return (
    <>
      {particles.map((p, i) => (
        <div
          key={i}
          className="science-particle"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: p.color,
            animation: `${i % 2 === 0 ? "science-float" : "science-drift"} ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
          aria-hidden="true"
        />
      ))}
    </>
  );
}

export default function ScienceSection({ data }: { data: ScienceSectionData }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [sectionSize, setSectionSize] = useState({ w: 0, h: 0 });
  const { ref: headingRef, isVisible: headingVisible } = useScrollReveal();
  const { ref: cardsRef, visibleItems } = useStaggerReveal(data.cards.length, 150);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ro = new ResizeObserver(([entry]) => {
      setSectionSize({
        w: entry.contentRect.width,
        h: entry.contentRect.height,
      });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="science-section px-4 py-20 sm:py-28">
      {sectionSize.w > 0 && (
        <DNAHelix width={sectionSize.w} height={sectionSize.h} />
      )}
      <FloatingParticles />

      <div className="mx-auto max-w-6xl relative z-10">
        {/* Heading */}
        <div
          ref={headingRef}
          className={`mb-14 text-center transition-all duration-700 ease-out ${
            headingVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[4px] text-gold/60">
            Evidence-Based
          </p>
          <h2 className="font-heading text-[28px] font-bold text-white sm:text-4xl md:text-[42px] leading-tight">
            {data.heading}
          </h2>
          <div
            className={`science-divider mt-5 ${headingVisible ? "is-visible" : ""}`}
            style={{ width: headingVisible ? undefined : 0 }}
          />
          <p className="mt-5 text-[15px] text-white/45 max-w-2xl mx-auto leading-relaxed">
            {data.subheading}
          </p>
        </div>

        {/* Cards Grid */}
        <div ref={cardsRef} className="grid gap-5 sm:gap-6 md:grid-cols-2">
          {data.cards.map((card, i) => {
            const Icon = ICON_MAP[card.icon] ?? Droplets;
            return (
              <div
                key={i}
                className={`science-card p-6 sm:p-7 ${visibleItems[i] ? "is-visible" : ""}`}
                style={{ animationDelay: `${i * 150}ms` }}
              >
                {/* Icon + Number */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="science-icon-wrap flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/15 bg-gold/8">
                    <Icon size={22} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="font-heading text-[17px] font-bold text-white sm:text-lg">
                      {card.title}
                    </h3>
                  </div>
                </div>

                {/* Body */}
                <p className="text-[13px] leading-[1.75] text-white/55 sm:text-sm">
                  {card.description}
                </p>

                {/* Citation */}
                <div className="mt-4 flex items-start gap-2 pt-3 border-t border-white/5">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="shrink-0 mt-0.5 text-gold/30"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <p className="science-citation">{card.citation}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Disclaimer */}
        <p className="mt-10 text-center text-[11px] text-white/25 leading-relaxed max-w-lg mx-auto">
          All claims are supported by peer-reviewed research cited above.
          This is educational content, not medical advice.
        </p>
      </div>
    </section>
  );
}
