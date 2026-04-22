"use client";

import { Scan, FileText, Syringe } from "lucide-react";
import { ScanCTA } from "./CTAButtons";

const STEPS = [
  {
    icon: Scan,
    title: "1. Scan",
    body: "Answer 8 questions in 2 minutes. No cameras, no blood, no labs.",
  },
  {
    icon: FileText,
    title: "2. Report",
    body: "Get your biological age score plus a breakdown by body system — skin, immune, cellular, metabolic.",
  },
  {
    icon: Syringe,
    title: "3. Drip match",
    body: "Your report recommends the exact IV protocol matched to your scores. Book the consultation with the report in hand.",
  },
];

export function HowTheScanWorks({ pixelSource }: { pixelSource: string }) {
  return (
    <section id="how-the-scan-works" className="section-white px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-[11px] font-bold uppercase tracking-[2px] text-gold">
          How The Scan Works
        </p>
        <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
          From Scan To Drip Match In 2 Minutes
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-muted sm:text-[15px]">
          Before you book, see your biological age. The report tells you which IV protocol is
          the right fit — so you&apos;re not paying for a drip you don&apos;t need.
        </p>

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="clinical-card flex flex-col items-center px-6 py-8 text-left"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold/15">
                  <Icon size={22} className="text-gold" aria-hidden="true" />
                </div>
                <p className="font-heading text-[18px] font-bold text-navy">{step.title}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{step.body}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10">
          <ScanCTA pixelSource={pixelSource} variant="lg" />
        </div>
      </div>
    </section>
  );
}
