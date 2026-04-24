"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";

export interface TestimonialItem {
  headline: string;
  body: string;
  initial: string;
  author: string;
  treatment: string;
  month: string;
  rating?: number;
}

export interface CinematicTestimonialsProps {
  eyebrow: string;
  heading: string;
  subheading?: string;
  testimonials: TestimonialItem[];
  aggregateRating?: number;
  reviewCount?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

const AUTO_ADVANCE_MS = 7500;

export default function CinematicTestimonials({
  eyebrow,
  heading,
  subheading,
  testimonials,
  aggregateRating = 4.9,
  reviewCount = "200+",
  ctaLabel,
  ctaHref = "#booking-form",
}: CinematicTestimonialsProps) {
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
      setActiveIndex((i) => (i + 1) % testimonials.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [inView, userInteracted, testimonials.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!inView) return;
      if (e.key === "ArrowRight") {
        setActiveIndex((i) => (i + 1) % testimonials.length);
        setUserInteracted(true);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
        setUserInteracted(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inView, testimonials.length]);

  const goTo = useCallback((i: number) => {
    const n = testimonials.length;
    setActiveIndex(((i % n) + n) % n);
    setUserInteracted(true);
  }, [testimonials.length]);

  const active = testimonials[activeIndex];
  const prevIndex = (activeIndex - 1 + testimonials.length) % testimonials.length;
  const nextIndex = (activeIndex + 1) % testimonials.length;
  const prev = testimonials[prevIndex];
  const next = testimonials[nextIndex];

  return (
    <section
      ref={rootRef}
      className="scan-surface relative overflow-hidden px-4 py-20 sm:py-24"
      onMouseEnter={() => setUserInteracted(true)}
    >
      <GoldParticles running={inView} />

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
          {subheading && (
            <p className="mt-3 text-sm text-white/50 max-w-2xl mx-auto">
              {subheading}
            </p>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:gap-8">
          {/* LEFT: Aggregate rating card */}
          <AggregateCard
            rating={aggregateRating}
            reviewCount={reviewCount}
            inView={inView}
            activeIndex={activeIndex}
            totalCount={testimonials.length}
          />

          {/* RIGHT: Featured testimonial */}
          <div className="relative">
            {/* Decorative large quote marks */}
            <svg
              className="pointer-events-none absolute -left-2 -top-6 h-20 w-20 text-gold/10 sm:-left-4 sm:-top-10 sm:h-32 sm:w-32"
              viewBox="0 0 100 100"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M30 20 Q15 20 15 40 L15 60 Q15 65 20 65 L35 65 Q40 65 40 60 L40 45 Q40 40 35 40 L28 40 Q28 28 36 25 Z M70 20 Q55 20 55 40 L55 60 Q55 65 60 65 L75 65 Q80 65 80 60 L80 45 Q80 40 75 40 L68 40 Q68 28 76 25 Z" />
            </svg>

            <div
              key={`testimonial-${activeIndex}`}
              className="relative rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 sm:p-8 lg:p-10"
              style={{ animation: "fade-in 0.6s ease-out" }}
            >
              {/* Star rating — animated */}
              <div className="mb-6 flex items-center gap-3">
                <StarRating value={active.rating ?? 5} key={`stars-${activeIndex}`} />
                <span className="font-mono text-[10px] tracking-[1.8px] uppercase text-white/40">
                  Google Review
                </span>
              </div>

              {/* Headline */}
              <h3
                className="font-heading text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl"
                style={{ animation: "fade-in-up 0.6s ease-out 0.15s both" }}
                dangerouslySetInnerHTML={{ __html: `&ldquo;${active.headline}&rdquo;` }}
              />

              {/* Body */}
              <p
                className="mt-6 text-[15px] leading-relaxed text-white/65 sm:text-base md:text-[17px] md:leading-[1.75]"
                style={{ animation: "fade-in-up 0.6s ease-out 0.3s both" }}
                dangerouslySetInnerHTML={{ __html: active.body }}
              />

              {/* Author block */}
              <div
                className="mt-8 flex items-center gap-4 border-t border-white/8 pt-6"
                style={{ animation: "fade-in-up 0.6s ease-out 0.45s both" }}
              >
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gradient-to-br from-gold/20 to-gold-dark/10 font-heading text-lg font-bold text-gold"
                  style={{ boxShadow: "0 0 16px rgba(196,146,42,0.2)" }}
                >
                  {active.initial}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-heading text-base font-bold text-white">
                      {active.author}
                    </span>
                    <div className="flex items-center gap-1 rounded-full border border-green-500/20 bg-green-500/5 px-2 py-0.5">
                      <ShieldCheck size={10} className="text-green-500" />
                      <span className="font-mono text-[8.5px] font-semibold tracking-[1px] uppercase text-green-400">
                        Verified
                      </span>
                    </div>
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] tracking-[1.3px] uppercase text-white/40">
                    {active.treatment} · {active.month}
                  </div>
                </div>
              </div>

              {/* Auto-advance progress bar */}
              {!userInteracted && inView && (
                <div className="mt-6 h-[2px] w-full overflow-hidden rounded-full bg-white/5">
                  <div
                    key={`progress-${activeIndex}`}
                    className="h-full bg-gradient-to-r from-gold/40 to-gold"
                    style={{
                      animation: `testimonial-progress ${AUTO_ADVANCE_MS}ms linear forwards`,
                    }}
                  />
                </div>
              )}
            </div>

            {/* Nav + peek cards */}
            <div className="mt-6 flex items-center justify-between gap-4">
              <button
                onClick={() => goTo(activeIndex - 1)}
                className="group flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-sm px-4 py-2.5 text-left transition-all hover:border-gold/40 hover:bg-gold/5"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={16} className="text-white/50 group-hover:text-gold" />
                <div className="hidden min-w-0 sm:block">
                  <div className="font-mono text-[8.5px] tracking-[1.5px] uppercase text-white/30">
                    Previous
                  </div>
                  <div className="truncate text-[11.5px] font-medium text-white/60 group-hover:text-white/80 max-w-[160px]">
                    {prev.author}
                  </div>
                </div>
              </button>

              {/* Progress dots */}
              <div className="flex items-center gap-1.5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`h-[3px] rounded-sm transition-all ${
                      i === activeIndex
                        ? "w-10 bg-gold"
                        : "w-3 bg-white/15 hover:bg-white/30"
                    }`}
                    style={
                      i === activeIndex
                        ? { boxShadow: "0 0 8px rgba(196,146,42,0.5)" }
                        : undefined
                    }
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() => goTo(activeIndex + 1)}
                className="group flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-sm px-4 py-2.5 text-right transition-all hover:border-gold/40 hover:bg-gold/5"
                aria-label="Next testimonial"
              >
                <div className="hidden min-w-0 sm:block">
                  <div className="font-mono text-[8.5px] tracking-[1.5px] uppercase text-white/30">
                    Next
                  </div>
                  <div className="truncate text-[11.5px] font-medium text-white/60 group-hover:text-white/80 max-w-[160px]">
                    {next.author}
                  </div>
                </div>
                <ChevronRight size={16} className="text-white/50 group-hover:text-gold" />
              </button>
            </div>
          </div>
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

/* ═══════════════ Aggregate rating card ═══════════════ */

function AggregateCard({
  rating,
  reviewCount,
  inView,
  activeIndex,
  totalCount,
}: {
  rating: number;
  reviewCount: string;
  inView: boolean;
  activeIndex: number;
  totalCount: number;
}) {
  const [displayRating, setDisplayRating] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 1600;
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplayRating(rating * eased);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, rating]);

  const arcPct = Math.min(displayRating / 5, 1);
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const arcOffset = circumference * (1 - arcPct);

  return (
    <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 sm:p-7">
      <div className="mb-5 flex items-center gap-2">
        <div className="scan-phase-dot" />
        <span className="font-mono text-[9px] tracking-[2px] uppercase text-gold/80">
          Verified Reviews
        </span>
      </div>

      {/* Arc rating */}
      <div className="relative flex flex-col items-center">
        <div className="relative h-[160px] w-[160px]">
          <svg width="160" height="160" viewBox="0 0 160 160" className="-rotate-90">
            <defs>
              <linearGradient id="ratingArc" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#e6c068" />
                <stop offset="100%" stopColor="#b8831e" />
              </linearGradient>
            </defs>
            <circle
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="4"
            />
            <circle
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke="url(#ratingArc)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={arcOffset}
              style={{
                transition: "stroke-dashoffset 0.1s linear",
                filter: "drop-shadow(0 0 6px rgba(196,146,42,0.5))",
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div
              className="font-heading text-[42px] font-bold leading-none text-white"
              style={{ textShadow: "0 0 16px rgba(196,146,42,0.3)" }}
            >
              {displayRating.toFixed(1)}
            </div>
            <div className="mt-1 font-mono text-[9px] tracking-[1.8px] uppercase text-gold/70">
              of 5.0
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-0.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <svg
              key={i}
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill={i < Math.round(displayRating) ? "#e6c068" : "rgba(255,255,255,0.15)"}
            >
              <path d="M7 0.5L8.75 4.75L13.5 5L9.9 8.15L11.2 12.75L7 10.2L2.8 12.75L4.1 8.15L0.5 5L5.25 4.75L7 0.5Z" />
            </svg>
          ))}
        </div>

        <div className="mt-5 font-heading text-lg font-bold text-white">
          {reviewCount} Reviews
        </div>
        <div className="mt-1 font-mono text-[9.5px] tracking-[1.5px] uppercase text-white/40">
          Verified on Google
        </div>
      </div>

      {/* Position indicator */}
      <div className="mt-6 flex items-center justify-between border-t border-white/8 pt-4">
        <span className="font-mono text-[9px] tracking-[1.5px] uppercase text-white/40">
          Now showing
        </span>
        <span className="font-mono text-[10px] tracking-[1.5px] uppercase text-gold">
          {String(activeIndex + 1).padStart(2, "0")} / {String(totalCount).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

/* ═══════════════ Animated star rating ═══════════════ */

function StarRating({ value }: { value: number }) {
  const stars = useMemo(() => [0, 1, 2, 3, 4], []);
  return (
    <div className="flex items-center gap-0.5">
      {stars.map((i) => (
        <svg
          key={i}
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="#e6c068"
          style={{
            opacity: 0,
            transform: "scale(0) rotate(-90deg)",
            animation: `star-pop 0.4s cubic-bezier(0.175,0.885,0.32,1.275) ${200 + i * 80}ms forwards`,
            filter: i < Math.round(value) ? "drop-shadow(0 0 4px rgba(196,146,42,0.6))" : "none",
          }}
        >
          <path d="M9 1L11.2 6.5L17 7L12.6 11L13.9 17L9 14L4.1 17L5.4 11L1 7L6.8 6.5L9 1Z" />
        </svg>
      ))}
    </div>
  );
}

/* ═══════════════ Gold particles ambience ═══════════════ */

function GoldParticles({ running }: { running: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!running) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let size = { w: 0, h: 0 };
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      size = { w: rect.width, h: rect.height };
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    interface P {
      x: number; y: number; vx: number; vy: number; r: number; life: number; max: number;
    }
    const make = (): P => ({
      x: Math.random() * size.w,
      y: size.h + 20,
      vx: (Math.random() - 0.5) * 0.15,
      vy: -(0.2 + Math.random() * 0.4),
      r: 0.8 + Math.random() * 1.6,
      life: 0,
      max: 200 + Math.random() * 150,
    });
    const particles: P[] = Array.from({ length: 40 }, make);

    const draw = () => {
      ctx.clearRect(0, 0, size.w, size.h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.life++;
        if (p.y < -10 || p.life > p.max) Object.assign(p, make());
        const fade = Math.min(p.life / 30, (p.max - p.life) / 50, 1);
        const a = fade * 0.55;
        ctx.fillStyle = `rgba(230, 192, 104, ${a})`;
        ctx.shadowColor = `rgba(230, 192, 104, ${a * 0.7})`;
        ctx.shadowBlur = 6;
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
  }, [running]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    />
  );
}
