"use client";

import { ImageIcon, Camera, User, Building2, Sparkles, type LucideIcon } from "lucide-react";

type PlaceholderVariant = "hero" | "treatment" | "lifestyle" | "portrait" | "clinic" | "default";

const VARIANT_CONFIG: Record<PlaceholderVariant, { icon: LucideIcon; gradient: string }> = {
  hero: {
    icon: Camera,
    gradient: "from-[#0f1729] via-[#1e2d4d] to-[#0f1729]",
  },
  treatment: {
    icon: Sparkles,
    gradient: "from-[#1e2d4d] via-[#2a3a5c] to-[#0f1729]",
  },
  lifestyle: {
    icon: ImageIcon,
    gradient: "from-[#1a2640] via-[#243352] to-[#1a2640]",
  },
  portrait: {
    icon: User,
    gradient: "from-[#1e2d4d] to-[#0f1729]",
  },
  clinic: {
    icon: Building2,
    gradient: "from-[#0f1729] via-[#1a2640] to-[#1e2d4d]",
  },
  default: {
    icon: ImageIcon,
    gradient: "from-[#0f1729] via-[#1e2d4d] to-[#0f1729]",
  },
};

interface ImagePlaceholderProps {
  label: string;
  variant?: PlaceholderVariant;
  aspect?: string;
  className?: string;
  rounded?: string;
}

export function ImagePlaceholder({
  label,
  variant = "default",
  aspect = "aspect-video",
  className = "",
  rounded = "rounded-xl",
}: ImagePlaceholderProps) {
  const config = VARIANT_CONFIG[variant];
  const Icon = config.icon;

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${config.gradient} ${aspect} ${rounded} ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(196,146,42,0.08)_0%,transparent_70%)]" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/20 bg-white/5">
          <Icon size={22} strokeWidth={1.5} className="text-gold/60" />
        </div>
        <p className="max-w-[280px] text-center text-[11px] leading-relaxed tracking-wide text-white/40">
          {label}
        </p>
      </div>
      <div className="absolute bottom-3 right-3 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-medium tracking-wider text-white/25 uppercase">
        AI Image
      </div>
    </div>
  );
}

interface PortraitPlaceholderProps {
  label: string;
  size?: string;
  className?: string;
}

export function PortraitPlaceholder({
  label,
  size = "h-14 w-14",
  className = "",
}: PortraitPlaceholderProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1e2d4d] to-[#0f1729] ${size} ${className}`}
      title={label}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <User size={20} strokeWidth={1.5} className="text-gold/40" />
      </div>
    </div>
  );
}
