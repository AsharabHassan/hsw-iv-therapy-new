"use client";

interface PhaseLabelProps {
  phase: 1 | 2 | 3;
  label: string;
  position?: "top-left" | "top-center";
}

export default function PhaseLabel({ phase, label, position = "top-left" }: PhaseLabelProps) {
  const phaseStr = String(phase).padStart(2, "0");

  return (
    <div
      className={`absolute top-4 z-10 flex items-center gap-3 ${
        position === "top-center"
          ? "left-1/2 -translate-x-1/2"
          : "left-5"
      }`}
    >
      <div className="scan-phase-dot" />
      <span className="font-mono text-[10px] tracking-[2.5px] uppercase text-gold/90">
        Phase {phaseStr} · {label}
      </span>

      <div className="ml-3 flex gap-1">
        {([1, 2, 3] as const).map((p) => {
          const isDone = p < phase;
          const isActive = p === phase;
          return (
            <div
              key={p}
              className={`h-[2px] rounded-sm transition-all ${
                isActive ? "w-5" : "w-3.5"
              }`}
              style={{
                background: isDone
                  ? "rgba(196,146,42,0.5)"
                  : isActive
                  ? "#e6c068"
                  : "rgba(255,255,255,0.15)",
                boxShadow: isActive ? "0 0 6px rgba(196,146,42,0.6)" : undefined,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
