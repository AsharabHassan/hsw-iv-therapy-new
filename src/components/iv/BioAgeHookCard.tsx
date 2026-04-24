"use client";

import Image from "next/image";
import { Sparkles } from "lucide-react";
import { ScanCTA } from "./CTAButtons";

export function BioAgeHookCard({
  title,
  claim,
  closingLine,
  pixelSource,
}: {
  title: string;
  claim: string;
  closingLine: string;
  pixelSource: string;
}) {
  return (
    <div className="mt-6 relative overflow-hidden rounded-2xl bg-navy shadow-[0_8px_32px_rgba(10,20,40,0.22)]">
      <Image
        src="/images/clinic/treatment-suite.png"
        alt=""
        fill
        className="object-cover opacity-[0.12]"
        sizes="(max-width: 768px) 100vw, 600px"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/80" />
      <div className="relative z-10 p-6 sm:p-7">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1 border border-gold/20">
          <Sparkles size={12} className="text-gold" aria-hidden="true" />
          <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-gold">
            Biological Age Scan
          </span>
        </div>
        <p className="font-heading text-[22px] font-bold leading-tight text-white sm:text-[26px]">
          {title}
        </p>
        <p className="mt-3 text-[14px] leading-relaxed text-white/80 sm:text-[15px]">
          {claim}
        </p>
        <p className="mt-3 text-[13px] font-semibold uppercase tracking-[1.5px] text-gold">
          {closingLine}
        </p>
        <div className="mt-5">
          <ScanCTA pixelSource={pixelSource} />
        </div>
      </div>
    </div>
  );
}
