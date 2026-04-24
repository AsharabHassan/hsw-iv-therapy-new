"use client";

interface DNAHelixProps {
  size?: number;
  speed?: "slow" | "normal" | "fast";
  opacity?: number;
  className?: string;
}

export default function DNAHelix({
  size = 130,
  speed = "normal",
  opacity = 1,
  className = "",
}: DNAHelixProps) {
  const height = Math.round(size * 1.23);
  const speedClass =
    speed === "slow" ? "scan-helix-slow" : speed === "fast" ? "scan-helix-fast" : "";

  return (
    <svg
      width={size}
      height={height}
      viewBox={`0 0 ${size} ${height}`}
      className={`scan-helix ${speedClass} ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="helix-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e6c068" />
          <stop offset="100%" stopColor="#b8831e" />
        </linearGradient>
        <filter id="helix-glow">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
      </defs>

      <path
        d={`M ${size * 0.19} 0 Q ${size * 0.81} ${height * 0.125} ${size * 0.19} ${height * 0.25} Q ${size * 0.81} ${height * 0.375} ${size * 0.19} ${height * 0.5} Q ${size * 0.81} ${height * 0.625} ${size * 0.19} ${height * 0.75} Q ${size * 0.81} ${height * 0.875} ${size * 0.19} ${height}`}
        fill="none"
        stroke="url(#helix-gold)"
        strokeWidth="1"
        opacity="0.5"
      />
      <path
        d={`M ${size * 0.81} 0 Q ${size * 0.19} ${height * 0.125} ${size * 0.81} ${height * 0.25} Q ${size * 0.19} ${height * 0.375} ${size * 0.81} ${height * 0.5} Q ${size * 0.19} ${height * 0.625} ${size * 0.81} ${height * 0.75} Q ${size * 0.19} ${height * 0.875} ${size * 0.81} ${height}`}
        fill="none"
        stroke="url(#helix-gold)"
        strokeWidth="1"
        opacity="0.5"
      />

      {[0.0625, 0.1875, 0.3125, 0.4375, 0.5625, 0.6875, 0.8125, 0.9375].map((pct, i) => (
        <line
          key={i}
          x1={size * 0.19}
          y1={height * pct}
          x2={size * 0.81}
          y2={height * pct}
          stroke="rgba(196,146,42,0.3)"
          strokeWidth="1"
        />
      ))}

      {[
        { x: 0.23, y: 0.0625, r: 2.4, glow: true },
        { x: 0.77, y: 0.0625, r: 1.8, glow: false },
        { x: 0.46, y: 0.1875, r: 2.2, glow: true },
        { x: 0.54, y: 0.1875, r: 1.8, glow: false },
        { x: 0.77, y: 0.3125, r: 2.4, glow: true },
        { x: 0.23, y: 0.3125, r: 1.8, glow: false },
        { x: 0.5, y: 0.4375, r: 2.6, glow: true },
        { x: 0.23, y: 0.5625, r: 2.4, glow: true },
        { x: 0.77, y: 0.5625, r: 1.8, glow: false },
        { x: 0.46, y: 0.6875, r: 2.2, glow: true },
        { x: 0.54, y: 0.6875, r: 1.8, glow: false },
        { x: 0.77, y: 0.8125, r: 2.4, glow: true },
        { x: 0.23, y: 0.8125, r: 1.8, glow: false },
        { x: 0.23, y: 0.9375, r: 2.4, glow: true },
        { x: 0.77, y: 0.9375, r: 1.8, glow: false },
      ].map((n, i) => (
        <circle
          key={i}
          cx={size * n.x}
          cy={height * n.y}
          r={n.r}
          fill={n.glow ? "#e6c068" : "#b8831e"}
          filter={n.glow ? "url(#helix-glow)" : undefined}
          style={{
            animation: `scan-nuc-blink 3s ease-in-out ${(i % 3) * 0.3}s infinite`,
          }}
        />
      ))}
    </svg>
  );
}
