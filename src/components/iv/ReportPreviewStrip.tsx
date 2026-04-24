"use client";

import { Activity, Gauge, Stethoscope } from "lucide-react";

const ICONS = {
  age: Gauge,
  match: Activity,
  notes: Stethoscope,
} as const;

export function ReportPreviewStrip({
  chips,
}: {
  chips?: Array<{ kind: keyof typeof ICONS; label: string }>;
}) {
  const items = chips ?? [
    { kind: "age" as const, label: "Biological age score" },
    { kind: "match" as const, label: "Drip-match recommendation" },
    { kind: "notes" as const, label: "Doctor's notes" },
  ];
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      <span className="text-[11px] font-bold uppercase tracking-[1.5px] text-white/40">
        Your report includes
      </span>
      {items.map((item) => {
        const Icon = ICONS[item.kind];
        return (
          <span
            key={item.label}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[11px] font-semibold text-gold"
          >
            <Icon size={12} className="text-gold" aria-hidden="true" />
            {item.label}
          </span>
        );
      })}
    </div>
  );
}
