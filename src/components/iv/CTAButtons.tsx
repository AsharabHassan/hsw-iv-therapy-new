"use client";

import { useCallback } from "react";
import { ChevronRight } from "lucide-react";
import { PixelEvents } from "@/lib/pixel";

type CTAVariant = "default" | "full" | "lg";

function scrollToId(id: string) {
  if (typeof window === "undefined") return;
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

function sizingFor(variant: CTAVariant) {
  if (variant === "full") return "w-full px-6 py-4 text-[14px] uppercase tracking-[1px]";
  if (variant === "lg") return "px-10 py-4 text-[15px] uppercase tracking-[1px]";
  return "px-7 py-3.5 text-[14px]";
}

export function ScanCTA({
  label = "Get My Biological Age Report",
  variant = "default",
  pixelSource,
}: {
  label?: string;
  variant?: CTAVariant;
  pixelSource: string;
}) {
  const onClick = useCallback(() => {
    PixelEvents.bookingClick(pixelSource);
    scrollToId("booking-form");
  }, [pixelSource]);

  const base =
    "gold-gradient inline-flex items-center justify-center gap-2 rounded-xl font-heading font-bold text-white transition-opacity hover:opacity-95";
  return (
    <button onClick={onClick} className={`${base} ${sizingFor(variant)}`}>
      {label}
      <ChevronRight size={16} aria-hidden="true" />
    </button>
  );
}

export function ConsultCTA({
  label = "Book Free Online Consultation",
  variant = "default",
  pixelSource,
}: {
  label?: string;
  variant?: CTAVariant;
  pixelSource: string;
}) {
  const onClick = useCallback(() => {
    PixelEvents.bookingClick(pixelSource);
  }, [pixelSource]);

  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl border-2 border-gold bg-transparent font-heading font-bold text-white transition-all hover:bg-gold hover:text-navy";
  return (
    <a
      href="https://link.harleystreetmedicalwellness.co.uk/widget/bookings/wellness-consultant-1"
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`${base} ${sizingFor(variant)}`}
    >
      {label}
      <ChevronRight size={16} aria-hidden="true" />
    </a>
  );
}
