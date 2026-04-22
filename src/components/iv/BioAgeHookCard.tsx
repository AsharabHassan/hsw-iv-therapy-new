"use client";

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
    <div className="mt-6 overflow-hidden rounded-2xl bg-navy p-6 shadow-[0_8px_24px_rgba(10,20,40,0.18)] sm:p-7">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1">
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
  );
}
