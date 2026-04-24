# Cinematic Quiz Flow Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor ScanFlow.tsx from a 3-phase state machine into a 9-stage cinematic "biological scan" experience with segmented question phases, scanning interludes, and a dramatic final convergence — while preserving all existing scoring/answer logic.

**Architecture:** New `src/components/quiz/flow/` directory holds all cinematic primitives (DNAHelix, ScanParticles, BiomarkerReadout) and composite stages (OpeningCeremony, PhaseBackground, PhaseLabel, ScanInterlude, ReportTransition). Segmentation logic lives in `src/lib/quizPhasing.ts`. ScanFlow.tsx is refactored to orchestrate the new 9-stage state machine and delegate visual rendering.

**Tech Stack:** Next.js 16 (Turbopack), React 19, Tailwind CSS 4, TypeScript 5, Lucide icons. **Project is NOT a git repository** — no git commit steps.

**Spec:** `docs/superpowers/specs/2026-04-23-cinematic-quiz-flow-redesign.md`

---

## File Structure

### New files

| File | Responsibility |
|---|---|
| `src/lib/quizPhasing.ts` | Segmentation logic: maps quiz mode → phase questions, phase labels, findings, biomarkers |
| `src/components/quiz/flow/DNAHelix.tsx` | Reusable rotating DNA helix (SVG-based, props for speed + opacity + size) |
| `src/components/quiz/flow/ScanParticles.tsx` | Ambient floating particles (props for count + colors + intensity) |
| `src/components/quiz/flow/BiomarkerReadout.tsx` | Single biomarker row with animated bar fill |
| `src/components/quiz/flow/PhaseLabel.tsx` | Top-left phase indicator + progress dots |
| `src/components/quiz/flow/PhaseBackground.tsx` | Ambient background for question phases (drifting helix + particles) |
| `src/components/quiz/flow/OpeningCeremony.tsx` | Stage 1 — particle assembly + title reveal |
| `src/components/quiz/flow/ScanInterlude.tsx` | Stages 3/5/7 — cinematic scanning moment (variants: `interlude` / `final`) |
| `src/components/quiz/flow/ReportTransition.tsx` | Stage 9 — data stream transition to /report |

### Modified files

| File | Change |
|---|---|
| `src/components/quiz/ScanFlow.tsx` | Refactor 3-stage `Phase` state machine to 9-stage `FlowStage` state machine. Delegate rendering. Remove MICRO_REVEALS and case study branches (replaced by interludes). |
| `src/app/globals.css` | Add keyframes: `helixRotate`, `beamSweep`, `pulseRing`, `particleFloat`, `gridPan`, `barFill`, `progFill`, `labelCycle`, `dataStream`, `phasePulse`, plus reduced-motion overrides and the `scan-*` class library. |

---

### Task 1: Create quizPhasing types and getPhaseQuestions

**Files:**
- Create: `src/lib/quizPhasing.ts`

- [ ] **Step 1: Create quizPhasing.ts with types and getPhaseQuestions**

```typescript
import type { QuizAnswer } from "./types";

export type QuizMode = "immunity" | "beauty" | "cellular" | "composite" | "generic" | "goal";

export type PhaseIndex = 1 | 2 | 3;

export type FlowStage =
  | "opening"
  | "phase-1"
  | "interlude-1"
  | "phase-2"
  | "interlude-2"
  | "phase-3"
  | "final-scan"
  | "lead-capture"
  | "generating";

export interface Biomarker {
  key: string;
  value: string;
  status: "normal" | "elevated" | "low";
  fillPct: number; // 0–100
}

// ── Phase question IDs by mode ───────────────────────────

// Phase assignments MUST preserve natural question-sequence order so the user
// never sees phase boundaries cross backwards. Each lens's questions are split
// into thirds following their definition order in quizLenses.ts.
const PHASE_QUESTIONS: Record<Exclude<QuizMode, "goal">, Record<PhaseIndex, string[]>> = {
  immunity: {
    1: ["iq1", "iq2", "iq3"],      // infection/recovery/sleep
    2: ["iq4", "iq5", "iq6"],      // stress/exercise/wound-healing
    3: ["iq7", "iq8"],             // lifestyle/run-down
  },
  beauty: {
    1: ["sq0", "sq1", "sq2"],      // Fitzpatrick/UV/concerns
    2: ["sq3", "sq4", "sq5"],      // smoking/sugar/sleep
    3: ["sq6", "sq7", "sq8"],      // SPF/hydration/stress
  },
  cellular: {
    1: ["cq1", "cq2", "cq3"],      // energy/focus/recovery
    2: ["cq4", "cq5", "cq6"],      // sleep/alcohol/lifestyle
    3: ["cq7", "cq8"],             // perceived-aging/caffeine
  },
  composite: {
    1: ["iq4", "iq5", "iq3", "iq1"],   // Immune Signature (first 4 in composite sequence)
    2: ["sq1", "sq2", "sq6", "sq4"],   // Skin Signature (next 4)
    3: ["cq5", "cq3", "cq1", "cq6"],   // Cellular Signature (last 4)
  },
  generic: {
    1: ["q1", "q3", "q4"],
    2: ["q5", "q7", "q8"],
    3: ["q9", "q10", "q16"],
  },
};

// Questions that are wrappers (age/location) — excluded from severity calculations
// because their "score" is always 0 and would skew averages downward.
const WRAPPER_QUESTION_IDS = new Set(["q1", "q16"]);

export function getPhaseQuestions(
  mode: QuizMode,
  phase: PhaseIndex,
  allQuestionIds?: string[],
): string[] {
  if (mode === "goal" && allQuestionIds) {
    const n = allQuestionIds.length;
    if (n <= 2) return phase === 1 ? allQuestionIds : [];
    if (n <= 5) {
      const mid = Math.ceil(n / 2);
      if (phase === 1) return allQuestionIds.slice(0, mid);
      if (phase === 3) return allQuestionIds.slice(mid);
      return [];
    }
    const third = Math.ceil(n / 3);
    if (phase === 1) return allQuestionIds.slice(0, third);
    if (phase === 2) return allQuestionIds.slice(third, third * 2);
    return allQuestionIds.slice(third * 2);
  }
  if (mode === "goal") return [];
  return PHASE_QUESTIONS[mode][phase];
}

/**
 * Returns the phase that contains the given question ID.
 * Returns null if the question isn't part of any phase (e.g., age/location wrappers).
 */
export function getPhaseForQuestion(
  mode: QuizMode,
  questionId: string,
  allQuestionIds?: string[],
): PhaseIndex | null {
  for (const phase of [1, 2, 3] as const) {
    if (getPhaseQuestions(mode, phase, allQuestionIds).includes(questionId)) {
      return phase;
    }
  }
  return null;
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `cd "D:/Games/Glasgow Application/Glasgow Application" && npx tsc --noEmit 2>&1 | head -20`
Expected: No errors related to `quizPhasing.ts`.

---

### Task 2: Add phase labels and findings to quizPhasing

**Files:**
- Modify: `src/lib/quizPhasing.ts`

- [ ] **Step 1: Add phase labels and findings**

Append to `src/lib/quizPhasing.ts`:

```typescript
// ── Phase labels ─────────────────────────────────────────

const PHASE_LABELS: Record<QuizMode, Record<PhaseIndex, string>> = {
  immunity: { 1: "Foundation", 2: "Lifestyle", 3: "Deep Markers" },
  beauty: { 1: "Foundation", 2: "Lifestyle", 3: "Deep Markers" },
  cellular: { 1: "Foundation", 2: "Lifestyle", 3: "Deep Markers" },
  composite: { 1: "Immune Signature", 2: "Skin Signature", 3: "Cellular Signature" },
  generic: { 1: "Foundation", 2: "Lifestyle", 3: "Deep Markers" },
  goal: { 1: "Foundation", 2: "Lifestyle", 3: "Deep Markers" },
};

export function getPhaseLabel(mode: QuizMode, phase: PhaseIndex): string {
  return PHASE_LABELS[mode][phase];
}

// ── Findings (shown in scan interludes) ──────────────────
// Keyed by mode × phase × severity. Severity = avg answer score in phase.

type Severity = "low" | "moderate" | "high";

const FINDINGS: Record<QuizMode, Record<PhaseIndex, Record<Severity, string>>> = {
  immunity: {
    1: {
      low: "Baseline resilience · Strong",
      moderate: "Infection resistance · Moderate",
      high: "Elevated inflammaging risk · 3 markers detected",
    },
    2: {
      low: "Recovery pathways · Healthy",
      moderate: "Stress-immune axis · Mild strain",
      high: "Cortisol-immune pathway flagged",
    },
    3: {
      low: "Lifestyle signature · Clean",
      moderate: "Risk factors · Moderate load",
      high: "Cumulative load signature · High priority",
    },
  },
  beauty: {
    1: {
      low: "Photodamage risk · Low",
      moderate: "Photoaging pattern · Early",
      high: "Photoaging pattern · Advanced",
    },
    2: {
      low: "Collagen support · Optimal",
      moderate: "Collagen turnover · Moderate",
      high: "Collagen depletion signature",
    },
    3: {
      low: "Skin markers · Clear",
      moderate: "Glycation risk · Elevated",
      high: "Multi-factor skin aging detected",
    },
  },
  cellular: {
    1: {
      low: "Cellular energy · Robust",
      moderate: "Energy patterns · Moderate",
      high: "NAD+ depletion risk · Elevated",
    },
    2: {
      low: "Mitochondrial signals · Healthy",
      moderate: "Recovery capacity · Moderate",
      high: "Cellular recovery deficit flagged",
    },
    3: {
      low: "Cellular stressors · Low",
      moderate: "Metabolic load · Moderate",
      high: "Compound cellular strain detected",
    },
  },
  composite: {
    1: {
      low: "Immune signature · Strong",
      moderate: "Immune signature · Moderate",
      high: "Immune signature · Under stress",
    },
    2: {
      low: "Skin signature · Youthful",
      moderate: "Skin signature · Aging pattern",
      high: "Skin signature · Accelerated",
    },
    3: {
      low: "Cellular signature · Optimal",
      moderate: "Cellular signature · Moderate",
      high: "Cellular signature · Depleted",
    },
  },
  generic: {
    1: {
      low: "Foundation markers · Strong",
      moderate: "Foundation markers · Moderate",
      high: "Foundation markers · Under strain",
    },
    2: {
      low: "Lifestyle signature · Clean",
      moderate: "Lifestyle signature · Moderate",
      high: "Lifestyle drivers flagged",
    },
    3: {
      low: "Deep markers · Clear",
      moderate: "Deep markers · Moderate",
      high: "Compound aging signature",
    },
  },
  goal: {
    1: {
      low: "Initial markers · Strong",
      moderate: "Initial markers · Moderate",
      high: "Priority pattern detected",
    },
    2: {
      low: "Secondary markers · Clean",
      moderate: "Secondary markers · Moderate",
      high: "Secondary load elevated",
    },
    3: {
      low: "Deep markers · Clear",
      moderate: "Deep markers · Moderate",
      high: "Compound signature detected",
    },
  },
};

export function getPhaseFinding(
  mode: QuizMode,
  phase: PhaseIndex,
  answers: Map<string, QuizAnswer>,
  allQuestionIds?: string[],
): string {
  const phaseQs = getPhaseQuestions(mode, phase, allQuestionIds);
  // Exclude wrapper questions (age, location) since their score is always 0
  const scoringQs = phaseQs.filter((qid) => !WRAPPER_QUESTION_IDS.has(qid));
  if (scoringQs.length === 0) return FINDINGS[mode][phase].moderate;

  const scores = scoringQs.map((qid) => answers.get(qid)?.score ?? 0);
  const avg = scores.reduce((s, x) => s + x, 0) / scores.length;

  const severity: Severity = avg >= 2.5 ? "high" : avg >= 1.25 ? "moderate" : "low";
  return FINDINGS[mode][phase][severity];
}
```

- [ ] **Step 2: Verify build**

Run: `cd "D:/Games/Glasgow Application/Glasgow Application" && npx tsc --noEmit 2>&1 | head -10`
Expected: No errors.

---

### Task 3: Add biomarker generation to quizPhasing

**Files:**
- Modify: `src/lib/quizPhasing.ts`

- [ ] **Step 1: Add getPhaseBiomarkers**

Append to `src/lib/quizPhasing.ts`:

```typescript
// ── Biomarkers (illustrative, deterministic from answers) ─

interface BiomarkerTemplate {
  key: string;
  base: number;
  unit: string;
  elevatedThreshold: number;
}

const BIOMARKER_TEMPLATES: Record<QuizMode, Record<PhaseIndex, BiomarkerTemplate[]>> = {
  immunity: {
    1: [
      { key: "IL-6", base: 1.2, unit: "pg/mL", elevatedThreshold: 2.0 },
      { key: "CRP", base: 1.5, unit: "mg/L", elevatedThreshold: 3.0 },
      { key: "WBC", base: 6.0, unit: "×10⁹/L", elevatedThreshold: 9.5 },
    ],
    2: [
      { key: "Cortisol", base: 12, unit: "µg/dL", elevatedThreshold: 20 },
      { key: "HRV", base: 55, unit: "ms", elevatedThreshold: 30 },
      { key: "NK cells", base: 12, unit: "%", elevatedThreshold: 8 },
    ],
    3: [
      { key: "Neutrophils", base: 60, unit: "%", elevatedThreshold: 75 },
      { key: "Lymphocytes", base: 30, unit: "%", elevatedThreshold: 20 },
      { key: "Inflamm. load", base: 15, unit: "idx", elevatedThreshold: 35 },
    ],
  },
  beauty: {
    1: [
      { key: "Photo-dmg", base: 10, unit: "idx", elevatedThreshold: 40 },
      { key: "MMP-1", base: 0.4, unit: "rel.", elevatedThreshold: 0.9 },
      { key: "Elastin", base: 85, unit: "%", elevatedThreshold: 60 },
    ],
    2: [
      { key: "Collagen I", base: 85, unit: "%", elevatedThreshold: 65 },
      { key: "Hydration", base: 62, unit: "AU", elevatedThreshold: 42 },
      { key: "TEWL", base: 10, unit: "g/m²h", elevatedThreshold: 16 },
    ],
    3: [
      { key: "AGEs", base: 2.0, unit: "AU", elevatedThreshold: 3.5 },
      { key: "Glycation", base: 1.8, unit: "idx", elevatedThreshold: 3.2 },
      { key: "Oxid. stress", base: 1.2, unit: "rel.", elevatedThreshold: 2.4 },
    ],
  },
  cellular: {
    1: [
      { key: "NAD+", base: 0.75, unit: "rel.", elevatedThreshold: 0.55 },
      { key: "ATP", base: 1.0, unit: "rel.", elevatedThreshold: 0.7 },
      { key: "SIRT3", base: 1.0, unit: "rel.", elevatedThreshold: 0.6 },
    ],
    2: [
      { key: "Mito eff.", base: 85, unit: "%", elevatedThreshold: 65 },
      { key: "CoQ10", base: 0.9, unit: "rel.", elevatedThreshold: 0.6 },
      { key: "Lactate", base: 1.2, unit: "mmol/L", elevatedThreshold: 2.2 },
    ],
    3: [
      { key: "CD38", base: 1.0, unit: "rel.", elevatedThreshold: 1.8 },
      { key: "Sirtuins", base: 1.0, unit: "rel.", elevatedThreshold: 0.6 },
      { key: "ROS", base: 1.2, unit: "rel.", elevatedThreshold: 2.5 },
    ],
  },
  composite: {
    1: [
      { key: "IL-6", base: 1.2, unit: "pg/mL", elevatedThreshold: 2.0 },
      { key: "Cortisol", base: 12, unit: "µg/dL", elevatedThreshold: 20 },
      { key: "HRV", base: 55, unit: "ms", elevatedThreshold: 30 },
    ],
    2: [
      { key: "Photo-dmg", base: 10, unit: "idx", elevatedThreshold: 40 },
      { key: "Collagen I", base: 85, unit: "%", elevatedThreshold: 65 },
      { key: "AGEs", base: 2.0, unit: "AU", elevatedThreshold: 3.5 },
    ],
    3: [
      { key: "NAD+", base: 0.75, unit: "rel.", elevatedThreshold: 0.55 },
      { key: "SIRT3", base: 1.0, unit: "rel.", elevatedThreshold: 0.6 },
      { key: "CD38", base: 1.0, unit: "rel.", elevatedThreshold: 1.8 },
    ],
  },
  generic: {
    1: [
      { key: "Baseline idx", base: 70, unit: "AU", elevatedThreshold: 50 },
      { key: "Vitality", base: 75, unit: "%", elevatedThreshold: 55 },
      { key: "Reserve", base: 65, unit: "%", elevatedThreshold: 45 },
    ],
    2: [
      { key: "Sleep idx", base: 80, unit: "AU", elevatedThreshold: 55 },
      { key: "Stress idx", base: 25, unit: "AU", elevatedThreshold: 60 },
      { key: "Activity", base: 70, unit: "AU", elevatedThreshold: 50 },
    ],
    3: [
      { key: "Load idx", base: 20, unit: "AU", elevatedThreshold: 55 },
      { key: "Symptom idx", base: 15, unit: "AU", elevatedThreshold: 50 },
      { key: "Recovery", base: 80, unit: "AU", elevatedThreshold: 55 },
    ],
  },
  goal: {
    1: [
      { key: "Marker A", base: 70, unit: "AU", elevatedThreshold: 50 },
      { key: "Marker B", base: 75, unit: "%", elevatedThreshold: 55 },
      { key: "Marker C", base: 65, unit: "%", elevatedThreshold: 45 },
    ],
    2: [
      { key: "Load idx", base: 25, unit: "AU", elevatedThreshold: 60 },
      { key: "Reserve", base: 70, unit: "%", elevatedThreshold: 50 },
      { key: "Recovery", base: 80, unit: "AU", elevatedThreshold: 55 },
    ],
    3: [
      { key: "Deep idx", base: 20, unit: "AU", elevatedThreshold: 55 },
      { key: "Stressors", base: 15, unit: "AU", elevatedThreshold: 50 },
      { key: "Signature", base: 60, unit: "AU", elevatedThreshold: 40 },
    ],
  },
};

export function getPhaseBiomarkers(
  mode: QuizMode,
  phase: PhaseIndex,
  answers: Map<string, QuizAnswer>,
  allQuestionIds?: string[],
): Biomarker[] {
  const templates = BIOMARKER_TEMPLATES[mode][phase];
  const phaseQs = getPhaseQuestions(mode, phase, allQuestionIds);
  // Exclude wrapper questions from average severity calculation
  const scoringQs = phaseQs.filter((qid) => !WRAPPER_QUESTION_IDS.has(qid));
  const scoringScores = scoringQs.map((qid) => answers.get(qid)?.score ?? 0);
  const avg = scoringScores.length
    ? scoringScores.reduce((s, x) => s + x, 0) / scoringScores.length
    : 0;
  const severity = Math.min(avg / 4, 1); // 0–1

  return templates.map((t, i) => {
    // Deterministic variation by answer pattern — use i-th scoring question's score,
    // falling back to average if fewer scoring questions than templates
    const answerFor = scoringScores[i] ?? avg;
    const severityMix = Math.min((answerFor / 4) * 0.7 + severity * 0.3, 1);
    const elevated = severityMix > 0.5;

    const num = elevated
      ? t.elevatedThreshold + (severityMix - 0.5) * t.elevatedThreshold * 0.6
      : t.base + (severityMix - 0.25) * t.base * 0.4;

    const value = num < 10 ? num.toFixed(1) : Math.round(num).toString();

    return {
      key: t.key,
      value: `${value} ${t.unit}`,
      status: elevated ? "elevated" : severityMix < 0.2 ? "low" : "normal",
      fillPct: Math.round(severityMix * 100),
    };
  });
}
```

- [ ] **Step 2: Verify build**

Run: `cd "D:/Games/Glasgow Application/Glasgow Application" && npx tsc --noEmit 2>&1 | head -10`
Expected: No errors.

---

### Task 4: Add CSS keyframes and scan classes to globals.css

**Files:**
- Modify: `src/app/globals.css`

- [ ] **Step 1: Append flow animation classes**

Append to the end of `src/app/globals.css` (after the existing Science Section block):

```css
/* ═══════ CINEMATIC QUIZ FLOW ═══════ */

/* Background surfaces */
.scan-surface {
  background: radial-gradient(ellipse at 50% 0%, #1a2955 0%, #0f1729 45%, #080d1a 100%);
  position: relative;
  overflow: hidden;
}

.scan-surface-void {
  background: #050812;
  position: relative;
  overflow: hidden;
}

/* Grid overlay */
.scan-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(196, 146, 42, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196, 146, 42, 0.04) 1px, transparent 1px);
  background-size: 24px 24px;
  mask-image: radial-gradient(ellipse at center, #000 0%, #000 50%, transparent 80%);
  animation: scan-grid-pan 18s linear infinite;
  pointer-events: none;
}

@keyframes scan-grid-pan {
  from { background-position: 0 0; }
  to { background-position: 48px 48px; }
}

/* HUD corner brackets */
.scan-hud-corner {
  position: absolute;
  width: 14px;
  height: 14px;
  border: 1.5px solid rgba(196, 146, 42, 0.35);
  z-index: 3;
}
.scan-hud-corner.tl { top: 16px; left: 16px; border-right: none; border-bottom: none; }
.scan-hud-corner.tr { top: 16px; right: 16px; border-left: none; border-bottom: none; }
.scan-hud-corner.bl { bottom: 16px; left: 16px; border-right: none; border-top: none; }
.scan-hud-corner.br { bottom: 16px; right: 16px; border-left: none; border-top: none; }

/* Particles */
.scan-particle {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}

@keyframes scan-particle-float {
  0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
  50% { transform: translate(15px, -25px) scale(1.4); opacity: 0.8; }
}

/* DNA helix */
.scan-helix {
  animation: scan-helix-rotate 6s linear infinite;
  transform-origin: center;
  transform-style: preserve-3d;
}

@keyframes scan-helix-rotate {
  from { transform: rotateY(0deg); }
  to { transform: rotateY(360deg); }
}

.scan-helix-slow { animation-duration: 12s; }
.scan-helix-fast { animation-duration: 3.5s; }

@keyframes scan-nuc-blink {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
}

/* Scanning beam */
.scan-beam {
  position: absolute;
  left: -10px;
  right: -10px;
  height: 1.5px;
  background: linear-gradient(90deg, transparent, #e6c068 50%, transparent);
  box-shadow: 0 0 16px 2px rgba(196, 146, 42, 0.8);
  animation: scan-beam-sweep 2.8s ease-in-out infinite;
  pointer-events: none;
}

@keyframes scan-beam-sweep {
  0%, 100% { top: 0; opacity: 0.4; }
  50% { top: 100%; opacity: 1; }
}

/* Pulse rings */
.scan-pulse-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border: 1px solid rgba(196, 146, 42, 0.3);
  border-radius: 50%;
  animation: scan-pulse-ring 3s ease-out infinite;
  pointer-events: none;
}

@keyframes scan-pulse-ring {
  0% { transform: translate(-50%, -50%) scale(0.6); opacity: 0.6; }
  100% { transform: translate(-50%, -50%) scale(1.8); opacity: 0; }
}

/* Phase label pulsing dot */
.scan-phase-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #e6c068;
  box-shadow: 0 0 10px #e6c068;
  animation: scan-phase-pulse 1.4s ease-in-out infinite;
}

@keyframes scan-phase-pulse {
  0%, 100% { opacity: 0.4; transform: scale(0.8); }
  50% { opacity: 1; transform: scale(1.2); }
}

/* Biomarker bar fill */
@keyframes scan-bar-fill {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}

@keyframes scan-bio-reveal {
  from { opacity: 0; transform: translateX(-12px); }
  to { opacity: 1; transform: translateX(0); }
}

/* Progress bar fill */
@keyframes scan-prog-fill {
  from { width: 0; }
}

/* Label cycle */
@keyframes scan-label-cycle {
  0% { opacity: 0; transform: translateY(8px); }
  5%, 30% { opacity: 1; transform: translateY(0); }
  35%, 100% { opacity: 0; transform: translateY(-8px); }
}

/* Data stream (report transition) */
@keyframes scan-data-stream {
  from { transform: translateY(100%); opacity: 0; }
  15% { opacity: 1; }
  85% { opacity: 1; }
  to { transform: translateY(-100%); opacity: 0; }
}

/* Opening ceremony: particles converge into helix */
@keyframes scan-converge {
  from {
    transform: translate(var(--start-x, 0), var(--start-y, 0)) scale(0.5);
    opacity: 0;
  }
  60% {
    transform: translate(calc(var(--start-x, 0) * 0.3), calc(var(--start-y, 0) * 0.3)) scale(1);
    opacity: 1;
  }
  to {
    transform: translate(0, 0) scale(1);
    opacity: 1;
  }
}

@keyframes scan-title-reveal {
  0% { opacity: 0; transform: translateY(20px); letter-spacing: 0.3em; }
  100% { opacity: 1; transform: translateY(0); letter-spacing: normal; }
}

/* Reduced motion overrides */
@media (prefers-reduced-motion: reduce) {
  .scan-grid,
  .scan-helix,
  .scan-beam,
  .scan-pulse-ring,
  .scan-phase-dot,
  .scan-particle {
    animation: none !important;
  }
  .scan-particle { display: none; }
  .scan-pulse-ring { display: none; }
  .scan-beam { display: none; }
}
```

- [ ] **Step 2: Verify build**

Run: `cd "D:/Games/Glasgow Application/Glasgow Application" && npx next build 2>&1 | tail -10`
Expected: Build succeeds.

---

### Task 5: Create DNAHelix primitive

**Files:**
- Create: `src/components/quiz/flow/DNAHelix.tsx`

- [ ] **Step 1: Create DNAHelix component**

Create `src/components/quiz/flow/DNAHelix.tsx`:

```tsx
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
```

- [ ] **Step 2: Verify build**

Run: `cd "D:/Games/Glasgow Application/Glasgow Application" && npx next build 2>&1 | tail -10`
Expected: Build succeeds.

---

### Task 6: Create ScanParticles primitive

**Files:**
- Create: `src/components/quiz/flow/ScanParticles.tsx`

- [ ] **Step 1: Create ScanParticles component**

Create `src/components/quiz/flow/ScanParticles.tsx`:

```tsx
"use client";

import { useMemo } from "react";

interface ScanParticlesProps {
  count?: number;
  intensity?: "low" | "medium" | "high";
  className?: string;
}

interface ParticleSpec {
  left: string;
  top: string;
  size: number;
  color: string;
  delay: number;
  duration: number;
}

export default function ScanParticles({
  count = 12,
  intensity = "medium",
  className = "",
}: ScanParticlesProps) {
  const particles = useMemo<ParticleSpec[]>(() => {
    const opacityBase = intensity === "low" ? 0.3 : intensity === "high" ? 0.6 : 0.45;
    return Array.from({ length: count }, (_, i) => {
      const isGold = i % 3 === 0;
      return {
        left: `${4 + Math.random() * 92}%`,
        top: `${4 + Math.random() * 92}%`,
        size: 2 + Math.random() * 4,
        color: isGold
          ? `rgba(196, 146, 42, ${opacityBase})`
          : `rgba(100, 160, 220, ${opacityBase * 0.7})`,
        delay: Math.random() * 5,
        duration: 5 + Math.random() * 6,
      };
    });
  }, [count, intensity]);

  return (
    <div className={`pointer-events-none absolute inset-0 z-[1] ${className}`} aria-hidden="true">
      {particles.map((p, i) => (
        <div
          key={i}
          className="scan-particle"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            animation: `scan-particle-float ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `cd "D:/Games/Glasgow Application/Glasgow Application" && npx next build 2>&1 | tail -10`
Expected: Build succeeds.

---

### Task 7: Create BiomarkerReadout primitive

**Files:**
- Create: `src/components/quiz/flow/BiomarkerReadout.tsx`

- [ ] **Step 1: Create BiomarkerReadout component**

Create `src/components/quiz/flow/BiomarkerReadout.tsx`:

```tsx
"use client";

import type { Biomarker } from "@/lib/quizPhasing";

interface BiomarkerReadoutProps {
  biomarker: Biomarker;
  delay?: number;
}

export default function BiomarkerReadout({ biomarker, delay = 0 }: BiomarkerReadoutProps) {
  const color =
    biomarker.status === "elevated"
      ? "#ff7b85"
      : biomarker.status === "low"
      ? "#64a0dc"
      : "#e6c068";

  const valueDisplay =
    biomarker.status === "elevated"
      ? `↑ ${biomarker.value}`
      : biomarker.status === "low"
      ? `↓ ${biomarker.value}`
      : biomarker.value;

  return (
    <div
      style={{
        opacity: 0,
        transform: "translateX(-12px)",
        animation: `scan-bio-reveal 0.6s ease-out ${delay}ms forwards`,
      }}
    >
      <div className="flex items-center justify-between font-mono text-[10px] mb-1">
        <span className="text-white/40 tracking-wider">{biomarker.key}</span>
        <span style={{ color }}>{valueDisplay}</span>
      </div>
      <div className="h-[2px] bg-white/5 rounded-sm overflow-hidden">
        <div
          style={{
            height: "100%",
            width: `${biomarker.fillPct}%`,
            background: color,
            transformOrigin: "left",
            transform: "scaleX(0)",
            animation: `scan-bar-fill 1.4s cubic-bezier(0.2,0.8,0.3,1) ${delay + 200}ms forwards`,
          }}
        />
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `cd "D:/Games/Glasgow Application/Glasgow Application" && npx next build 2>&1 | tail -10`
Expected: Build succeeds.

---

### Task 8: Create PhaseLabel component

**Files:**
- Create: `src/components/quiz/flow/PhaseLabel.tsx`

- [ ] **Step 1: Create PhaseLabel component**

Create `src/components/quiz/flow/PhaseLabel.tsx`:

```tsx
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
```

- [ ] **Step 2: Verify build**

Run: `cd "D:/Games/Glasgow Application/Glasgow Application" && npx next build 2>&1 | tail -10`
Expected: Build succeeds.

---

### Task 9: Create PhaseBackground component

**Files:**
- Create: `src/components/quiz/flow/PhaseBackground.tsx`

- [ ] **Step 1: Create PhaseBackground component**

Create `src/components/quiz/flow/PhaseBackground.tsx`:

```tsx
"use client";

import DNAHelix from "./DNAHelix";
import ScanParticles from "./ScanParticles";

interface PhaseBackgroundProps {
  phase: 1 | 2 | 3;
}

export default function PhaseBackground({ phase }: PhaseBackgroundProps) {
  const particleCount = phase === 1 ? 8 : phase === 2 ? 14 : 18;
  const particleIntensity: "low" | "medium" | "high" =
    phase === 1 ? "low" : phase === 2 ? "medium" : "high";
  const helixSpeed: "slow" | "normal" | "fast" =
    phase === 1 ? "slow" : phase === 2 ? "normal" : "fast";
  const helixOpacity = phase === 1 ? 0.15 : phase === 2 ? 0.2 : 0.28;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="scan-surface absolute inset-0" />
      <div className="scan-grid" />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ opacity: helixOpacity }}
      >
        <DNAHelix size={260} speed={helixSpeed} />
      </div>

      <ScanParticles count={particleCount} intensity={particleIntensity} />
    </div>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `cd "D:/Games/Glasgow Application/Glasgow Application" && npx next build 2>&1 | tail -10`
Expected: Build succeeds.

---

### Task 10: Create OpeningCeremony component

**Files:**
- Create: `src/components/quiz/flow/OpeningCeremony.tsx`

- [ ] **Step 1: Create OpeningCeremony component**

Create `src/components/quiz/flow/OpeningCeremony.tsx`:

```tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import DNAHelix from "./DNAHelix";

interface OpeningCeremonyProps {
  onComplete: () => void;
  durationMs?: number;
}

export default function OpeningCeremony({ onComplete, durationMs = 4000 }: OpeningCeremonyProps) {
  const [phase, setPhase] = useState<"converging" | "helix" | "title">("converging");

  const particles = useMemo(() => {
    return Array.from({ length: 24 }, () => ({
      startX: (Math.random() - 0.5) * 500,
      startY: (Math.random() - 0.5) * 500,
      delay: Math.random() * 400,
      size: 3 + Math.random() * 4,
    }));
  }, []);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("helix"), 1200);
    const t2 = setTimeout(() => setPhase("title"), 2200);
    const t3 = setTimeout(onComplete, durationMs);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete, durationMs]);

  const handleSkip = () => onComplete();

  return (
    <div
      className="scan-surface-void relative flex min-h-[var(--quiz-min-h,calc(100dvh-48px))] flex-col items-center justify-center overflow-hidden"
      onClick={handleSkip}
      role="button"
      tabIndex={0}
      aria-label="Skip opening"
    >
      {phase === "converging" && (
        <div className="relative w-[260px] h-[320px]">
          {particles.map((p, i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 rounded-full"
              style={{
                width: p.size,
                height: p.size,
                background: "rgba(196,146,42,0.8)",
                boxShadow: "0 0 10px rgba(196,146,42,0.7)",
                "--start-x": `${p.startX}px`,
                "--start-y": `${p.startY}px`,
                animation: `scan-converge 1.2s cubic-bezier(0.2,0.8,0.3,1) ${p.delay}ms forwards`,
              } as React.CSSProperties}
            />
          ))}
        </div>
      )}

      {(phase === "helix" || phase === "title") && (
        <div
          className="flex flex-col items-center gap-8"
          style={{
            opacity: 0,
            animation: "fade-in 0.6s ease-out forwards",
          }}
        >
          <DNAHelix size={200} speed="normal" />

          {phase === "title" && (
            <div
              className="text-center"
              style={{
                animation: "scan-title-reveal 0.8s cubic-bezier(0.2,0.8,0.3,1) forwards",
              }}
            >
              <p className="font-mono text-[10px] tracking-[4px] uppercase text-gold/60 mb-3">
                Preparing
              </p>
              <h1 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                Your biological scan
              </h1>
            </div>
          )}
        </div>
      )}

      <div className="absolute bottom-8 text-[9px] tracking-[3px] uppercase text-white/25">
        Tap to skip
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `cd "D:/Games/Glasgow Application/Glasgow Application" && npx next build 2>&1 | tail -10`
Expected: Build succeeds.

---

### Task 11: Create ScanInterlude component

**Files:**
- Create: `src/components/quiz/flow/ScanInterlude.tsx`

- [ ] **Step 1: Create ScanInterlude component**

Create `src/components/quiz/flow/ScanInterlude.tsx`:

```tsx
"use client";

import { useEffect, useState } from "react";
import DNAHelix from "./DNAHelix";
import ScanParticles from "./ScanParticles";
import BiomarkerReadout from "./BiomarkerReadout";
import type { Biomarker } from "@/lib/quizPhasing";

interface ScanInterludeProps {
  variant: "interlude" | "final";
  phase: 1 | 2 | 3;
  phaseLabel: string;
  finding: string;
  biomarkers: Biomarker[];
  targetPct: number;
  onComplete: () => void;
}

export default function ScanInterlude({
  variant,
  phase,
  phaseLabel,
  finding,
  biomarkers,
  targetPct,
  onComplete,
}: ScanInterludeProps) {
  const durationMs = variant === "final" ? 5000 : 3000;
  const canSkip = variant !== "final";
  const [displayPct, setDisplayPct] = useState(0);

  // Auto-advance
  useEffect(() => {
    const t = setTimeout(onComplete, durationMs);
    return () => clearTimeout(t);
  }, [onComplete, durationMs]);

  // Count up
  useEffect(() => {
    const startTs = performance.now();
    const dur = durationMs - 400;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - startTs) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplayPct(Math.round(eased * targetPct));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [targetPct, durationMs]);

  const phaseStr = String(phase).padStart(2, "0");

  return (
    <div
      className="scan-surface relative flex min-h-[var(--quiz-min-h,calc(100dvh-48px))] items-center justify-center overflow-hidden"
      onClick={canSkip ? onComplete : undefined}
      role={canSkip ? "button" : undefined}
      tabIndex={canSkip ? 0 : undefined}
    >
      <div className="scan-grid" />
      <ScanParticles count={10} intensity="medium" />

      <div className="scan-hud-corner tl" />
      <div className="scan-hud-corner tr" />
      <div className="scan-hud-corner bl" />
      <div className="scan-hud-corner br" />

      {/* Top bar */}
      <div className="absolute top-4 left-5 right-5 z-10 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="scan-phase-dot" />
          <span className="font-mono text-[10px] tracking-[2.5px] uppercase text-gold/90">
            Phase {phaseStr} · {variant === "final" ? "Finalizing" : "Scanning"}
          </span>
        </div>
        <div className="flex gap-1">
          {([1, 2, 3] as const).map((p) => {
            const isDone = p < phase || variant === "final";
            const isActive = p === phase && variant !== "final";
            return (
              <div
                key={p}
                className={`h-[2px] rounded-sm ${isActive ? "w-5" : "w-3.5"}`}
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

      {/* Center — DNA + label */}
      <div className="relative z-[4] flex flex-col items-center gap-4">
        <div className="relative">
          <DNAHelix size={variant === "final" ? 160 : 130} speed="normal" />
          <div className="scan-beam" style={{ top: 0, height: "1.5px", bottom: "auto" }} />
          <div className="scan-pulse-ring" style={{ width: 130, height: 130 }} />
          <div
            className="scan-pulse-ring"
            style={{ width: 130, height: 130, animationDelay: "1.5s" }}
          />
        </div>

        <div className="text-center min-w-[240px]">
          <p className="font-heading text-base font-semibold text-white sm:text-lg">
            {variant === "final" ? "Biological signature complete" : finding}
          </p>
          <p className="mt-1 font-mono text-[10px] tracking-widest uppercase text-gold/60">
            {phaseLabel}
          </p>
        </div>
      </div>

      {/* Left — biomarkers */}
      <div className="absolute left-5 bottom-16 z-10 flex min-w-[140px] flex-col gap-2">
        {biomarkers.slice(0, 3).map((b, i) => (
          <BiomarkerReadout key={b.key} biomarker={b} delay={i * 200} />
        ))}
      </div>

      {/* Right — progress */}
      <div className="absolute right-5 bottom-16 z-10 flex w-[140px] flex-col gap-1.5">
        <div className="font-mono text-[9px] tracking-[1.8px] uppercase text-white/40">
          Scan progress
        </div>
        <div className="font-heading text-[32px] font-bold leading-none text-white">
          {displayPct}
          <span className="ml-0.5 text-sm text-white/40">%</span>
        </div>
        <div className="h-[3px] overflow-hidden rounded-sm bg-white/5">
          <div
            className="h-full"
            style={{
              width: `${displayPct}%`,
              background: "linear-gradient(90deg,#b8831e,#e6c068)",
              boxShadow: "0 0 8px rgba(196,146,42,0.6)",
              transition: "width 60ms linear",
            }}
          />
        </div>
      </div>

      {/* Bottom hint */}
      <div className="absolute bottom-4 left-0 right-0 z-10 text-center">
        <div className="font-mono text-[9px] tracking-[2.5px] uppercase text-white/25">
          {variant === "final" ? "Finalizing..." : "Tap to continue"}
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `cd "D:/Games/Glasgow Application/Glasgow Application" && npx next build 2>&1 | tail -10`
Expected: Build succeeds.

---

### Task 12: Create ReportTransition component

**Files:**
- Create: `src/components/quiz/flow/ReportTransition.tsx`

- [ ] **Step 1: Create ReportTransition component**

Create `src/components/quiz/flow/ReportTransition.tsx`:

```tsx
"use client";

import { useEffect, useMemo, useState } from "react";

interface ReportTransitionProps {
  onComplete: () => void;
  durationMs?: number;
}

const STREAM_TOKENS = [
  "IL-6 · 2.4",
  "CRP · elev",
  "SIRT3 · 0.8",
  "NAD+ · 0.72",
  "Cortisol · 18.2",
  "Collagen · 82%",
  "HRV · 47 ms",
  "CD38 · 1.1",
  "TEWL · 12",
  "Mito eff · 78%",
  "Photo-dmg · 28",
  "Glycation · 2.1",
  "ATP · 0.91",
  "MMP-1 · 0.6",
  "Oxid · 1.4",
];

export default function ReportTransition({ onComplete, durationMs = 3000 }: ReportTransitionProps) {
  const [showFinal, setShowFinal] = useState(false);

  const streams = useMemo(() => {
    const cols = 5;
    return Array.from({ length: cols }, (_, col) => {
      const tokens = Array.from({ length: 8 }, () => STREAM_TOKENS[Math.floor(Math.random() * STREAM_TOKENS.length)]);
      return { tokens, delay: col * 150 };
    });
  }, []);

  useEffect(() => {
    const tFinal = setTimeout(() => setShowFinal(true), durationMs - 800);
    const tDone = setTimeout(onComplete, durationMs);
    return () => {
      clearTimeout(tFinal);
      clearTimeout(tDone);
    };
  }, [onComplete, durationMs]);

  return (
    <div className="scan-surface-void relative flex min-h-[var(--quiz-min-h,calc(100dvh-48px))] items-center justify-center overflow-hidden">
      <div className="absolute inset-0 grid grid-cols-5 gap-0">
        {streams.map((stream, i) => (
          <div key={i} className="relative overflow-hidden">
            {stream.tokens.map((token, j) => (
              <div
                key={j}
                className="absolute left-0 right-0 text-center font-mono text-[10px] text-gold/50"
                style={{
                  top: `${j * 14}%`,
                  animation: `scan-data-stream 2.2s ease-out ${stream.delay + j * 120}ms forwards`,
                  opacity: 0,
                }}
              >
                {token}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="relative z-10 text-center">
        {!showFinal ? (
          <>
            <p className="font-mono text-[10px] tracking-[4px] uppercase text-gold/80 mb-2">
              Compiling
            </p>
            <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">
              Generating your report
            </h2>
          </>
        ) : (
          <div style={{ animation: "scan-title-reveal 0.5s ease-out forwards" }}>
            <p className="font-mono text-[10px] tracking-[4px] uppercase text-gold/80 mb-2">
              Complete
            </p>
            <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">
              Report compiled
            </h2>
          </div>
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `cd "D:/Games/Glasgow Application/Glasgow Application" && npx next build 2>&1 | tail -10`
Expected: Build succeeds.

---

### Task 13: Refactor ScanFlow state machine

**Files:**
- Modify: `src/components/quiz/ScanFlow.tsx`

This task introduces the new `FlowStage` state and phase detection, but keeps existing rendering logic working so the app compiles at every step. Task 14 will replace rendering.

- [ ] **Step 1: Add flow imports**

At the top of `src/components/quiz/ScanFlow.tsx`, after the existing import `import type { QuizLens } from "@/lib/types";`, add:

```typescript
import type { FlowStage, PhaseIndex, QuizMode } from "@/lib/quizPhasing";
import {
  getPhaseQuestions,
  getPhaseLabel,
  getPhaseFinding,
  getPhaseBiomarkers,
  getPhaseForQuestion,
} from "@/lib/quizPhasing";
```

- [ ] **Step 2: Remove old Phase type and add FlowStage state**

Find this line:
```typescript
type Phase = "quiz" | "lead_capture" | "processing";
```

Replace with:
```typescript
// FlowStage is imported from @/lib/quizPhasing
```

Find this line (inside `export default function ScanFlow(...)`):
```typescript
  const [phase, setPhase] = useState<Phase>("quiz");
```

Replace with:
```typescript
  const [phase, setPhase] = useState<FlowStage>("opening");
```

- [ ] **Step 3: Compute quizMode from props**

Immediately after the `quizSequence` useMemo (around line 117), add:

```typescript
  const quizMode: QuizMode = isLensQuiz
    ? (lensType as QuizMode)
    : goal
    ? "goal"
    : "generic";

  const allQuestionIds = useMemo(() => quizSequence.map((q) => q.id), [quizSequence]);
```

- [ ] **Step 4: Compute current phase index for a given question**

After the `allQuestionIds` line, add:

```typescript
  const currentPhaseIndex: PhaseIndex | null = useMemo(() => {
    if (!question) return null;
    return getPhaseForQuestion(quizMode, question.id, allQuestionIds);
  }, [question, quizMode, allQuestionIds]);
```

Note: `question` is defined later in the function (line 151). Move this computation to AFTER `const question = quizSequence[currentIndex];`.

The fix: find this block (around line 149):
```typescript
  const totalQuestions = quizSequence.length;
  const progress = ((currentIndex) / totalQuestions) * 100;
  const question = quizSequence[currentIndex];
```

Immediately after, add:
```typescript
  const quizMode: QuizMode = isLensQuiz
    ? (lensType as QuizMode)
    : goal
    ? "goal"
    : "generic";

  const allQuestionIds = useMemo(() => quizSequence.map((q) => q.id), [quizSequence]);

  const currentPhaseIndex: PhaseIndex | null = useMemo(() => {
    if (!question) return null;
    return getPhaseForQuestion(quizMode, question.id, allQuestionIds);
  }, [question, quizMode, allQuestionIds]);
```

- [ ] **Step 5: Replace advanceToNext to emit phase transitions**

Find the current `advanceToNext` (around line 184):
```typescript
  const advanceToNext = useCallback(() => {
    setDirection("forward");
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedMulti([]);
      setNumericValue("");
    } else {
      PixelEvents.quizComplete();
      setPhase("lead_capture");
    }
  }, [currentIndex, totalQuestions]);
```

Replace with:
```typescript
  const advanceToNext = useCallback(() => {
    setDirection("forward");

    const nextIndex = currentIndex + 1;
    if (nextIndex >= totalQuestions) {
      PixelEvents.quizComplete();
      setPhase("final-scan");
      return;
    }

    const nextQ = quizSequence[nextIndex];
    const currentPhase = question
      ? getPhaseForQuestion(quizMode, question.id, allQuestionIds)
      : null;
    const nextPhase = getPhaseForQuestion(quizMode, nextQ.id, allQuestionIds);

    // Phase boundary crossed → emit interlude
    if (currentPhase !== null && nextPhase !== null && nextPhase > currentPhase) {
      const interludeStage: FlowStage =
        currentPhase === 1 ? "interlude-1" : "interlude-2";
      setPhase(interludeStage);
      setCurrentIndex(nextIndex);
      setSelectedMulti([]);
      setNumericValue("");
      return;
    }

    setCurrentIndex(nextIndex);
    setSelectedMulti([]);
    setNumericValue("");
  }, [currentIndex, totalQuestions, quizSequence, question, quizMode, allQuestionIds]);
```

- [ ] **Step 6: Update recordAndAdvance to skip MICRO_REVEALS and case studies**

Find the current `recordAndAdvance` (around line 154) and replace the body with:
```typescript
  const recordAndAdvance = useCallback(
    (questionId: string, value: string | string[] | number, score: number) => {
      setAnswers((prev) => {
        const next = new Map(prev);
        next.set(questionId, { questionId, value, score });
        return next;
      });
      advanceToNext();
    },
    [advanceToNext],
  );
```

This removes the MICRO_REVEALS and case study branches — these UX moments are replaced by scan interludes.

- [ ] **Step 7: Update phase-driven quiz initialization**

Find:
```typescript
  const [phase, setPhase] = useState<FlowStage>("opening");
```

Add a `useEffect` directly after it:
```typescript
  // When opening ceremony completes, transition to phase-1
  // (The OpeningCeremony component calls the setter directly — no effect needed)
```

(This is just a comment clarifying that the Opening component handles its own completion callback — no additional state is needed.)

- [ ] **Step 8: Verify build**

Run: `cd "D:/Games/Glasgow Application/Glasgow Application" && npx next build 2>&1 | tail -15`
Expected: Build succeeds. The quiz will still render the existing UI for every stage (because rendering hasn't been updated yet) — this is intentional. Task 14 wires up the new components.

**Note:** The app may not render correctly at this step because `phase` starts at `"opening"` but the rendering still checks for `"quiz" | "lead_capture" | "processing"`. This is expected — the next task fixes the rendering.

---

### Task 14: Wire flow components into ScanFlow rendering

**Files:**
- Modify: `src/components/quiz/ScanFlow.tsx`

- [ ] **Step 1: Add flow component imports**

After the existing lens/scoring imports (around line 22), add:

```typescript
import OpeningCeremony from "./flow/OpeningCeremony";
import PhaseBackground from "./flow/PhaseBackground";
import PhaseLabel from "./flow/PhaseLabel";
import ScanInterlude from "./flow/ScanInterlude";
import ReportTransition from "./flow/ReportTransition";
```

- [ ] **Step 2: Add Opening Ceremony render branch**

Find the existing render branch structure (starts around line 360 with the case study card). Immediately before the first conditional render (`if (pendingCaseStudy)`), add:

```typescript
  // ── OPENING CEREMONY ────────────────────
  if (phase === "opening") {
    return <OpeningCeremony onComplete={() => setPhase("phase-1")} />;
  }

  // ── SCAN INTERLUDES ─────────────────────
  if (phase === "interlude-1" || phase === "interlude-2") {
    const phaseIndex: PhaseIndex = phase === "interlude-1" ? 1 : 2;
    const finding = getPhaseFinding(quizMode, phaseIndex, answers, allQuestionIds);
    const biomarkers = getPhaseBiomarkers(quizMode, phaseIndex, answers, allQuestionIds);
    const nextStage: FlowStage = phase === "interlude-1" ? "phase-2" : "phase-3";
    const targetPct = phase === "interlude-1" ? 35 : 68;

    return (
      <ScanInterlude
        variant="interlude"
        phase={phaseIndex}
        phaseLabel={getPhaseLabel(quizMode, phaseIndex)}
        finding={finding}
        biomarkers={biomarkers}
        targetPct={targetPct}
        onComplete={() => setPhase(nextStage)}
      />
    );
  }

  // ── FINAL SCAN ──────────────────────────
  if (phase === "final-scan") {
    const finding = getPhaseFinding(quizMode, 3, answers, allQuestionIds);
    const biomarkers = getPhaseBiomarkers(quizMode, 3, answers, allQuestionIds);

    return (
      <ScanInterlude
        variant="final"
        phase={3}
        phaseLabel={getPhaseLabel(quizMode, 3)}
        finding={finding}
        biomarkers={biomarkers}
        targetPct={100}
        onComplete={() => setPhase("lead-capture")}
      />
    );
  }
```

- [ ] **Step 3: Remove MICRO_REVEAL and CASE_STUDY render branches**

Find and DELETE these entire blocks:

Block 1 — the case study card (starts with `if (pendingCaseStudy)`, ends with the closing `}` and `);`):
```typescript
  if (pendingCaseStudy) {
    // ... case study UI ...
  }
```

Block 2 — the micro-reveal overlay (starts with `if (showReveal && pendingReveal)`):
```typescript
  if (showReveal && pendingReveal) {
    // ... micro-reveal UI ...
  }
```

- [ ] **Step 4: Update lead-capture condition**

Find:
```typescript
  if (phase === "lead_capture") {
```

Replace with:
```typescript
  if (phase === "lead-capture") {
```

- [ ] **Step 5: Replace processing branch with ReportTransition**

Find the block that starts with:
```typescript
  if (phase === "processing") {
```

Replace the ENTIRE branch (including its closing `}`) with:
```typescript
  if (phase === "generating") {
    return (
      <ReportTransition onComplete={() => router.push("/report")} />
    );
  }
```

- [ ] **Step 6: Update handleLeadSubmit to use "generating"**

Inside `handleLeadSubmit`, find:
```typescript
      setPhase("processing");
```

Replace with:
```typescript
      setPhase("generating");
```

Also find this line near the end of handleLeadSubmit:
```typescript
        router.push("/report");
```

Remove it (the ReportTransition component now handles routing on complete).

Find this line near the catch block:
```typescript
        setPhase("lead_capture");
```

Replace with:
```typescript
        setPhase("lead-capture");
```

- [ ] **Step 7: Wrap quiz question render in PhaseBackground**

Find the question-rendering branch (starts with `if (!question) return null;` followed by the main return). Replace this entire block:

```typescript
  // ── QUIZ QUESTIONS ────────────────────
  if (!question) return null;

  return (
    <div
      ref={containerRef}
      className="flex min-h-[var(--quiz-min-h,calc(100dvh-48px))] flex-col px-5 py-6"
    >
```

With:

```typescript
  // ── QUIZ QUESTIONS ────────────────────
  if (!question) return null;

  const phaseIdx: PhaseIndex = currentPhaseIndex ?? 1;

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-[var(--quiz-min-h,calc(100dvh-48px))] flex-col px-5 py-6"
    >
      <PhaseBackground phase={phaseIdx} />
      <PhaseLabel
        phase={phaseIdx}
        label={getPhaseLabel(quizMode, phaseIdx)}
      />
      <div className="relative z-[5] flex flex-1 flex-col pt-14">
```

And find the matching closing `</div>` of the outer container (at the very end of the main return, just before the closing `);`). Before the original closing `</div>`, add one more `</div>` to close the new inner wrapper. The structure should end:

```typescript
      </div>{/* end inner z-[5] wrapper */}
    </div>{/* end outer container */}
  );
}
```

- [ ] **Step 8: Update question text for dark background**

Inside the question-render branch, the question text and options use `text-navy` classes which are dark. On the new dark background, they need to be white.

Find:
```typescript
        <h2 className="font-heading text-2xl font-bold text-navy leading-tight mb-2">
```
Replace with:
```typescript
        <h2 className="font-heading text-2xl font-bold text-white leading-tight mb-2">
```

Find:
```typescript
          <p className="text-sm text-muted mb-6">{question.subtext}</p>
```
Replace with:
```typescript
          <p className="text-sm text-white/50 mb-6">{question.subtext}</p>
```

For the single-select buttons, find:
```typescript
                className="group w-full text-left rounded-xl border border-border bg-white px-5 py-4 transition-all duration-200 hover:border-gold hover:bg-[rgba(212,168,83,0.04)] active:scale-[0.98]"
```
Replace with:
```typescript
                className="group w-full text-left rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-4 transition-all duration-200 hover:border-gold/40 hover:bg-white/10 active:scale-[0.98]"
```

Find:
```typescript
                    <span className="text-[15px] font-medium text-navy">
                      {opt.label}
                    </span>
                    {opt.description && (
                      <p className="text-[12px] text-muted mt-0.5">
```
Replace with:
```typescript
                    <span className="text-[15px] font-medium text-white">
                      {opt.label}
                    </span>
                    {opt.description && (
                      <p className="text-[12px] text-white/50 mt-0.5">
```

For the numeric input, find:
```typescript
              className="w-full rounded-xl border border-border bg-bg px-5 py-4 font-heading text-2xl font-bold text-navy text-center outline-none focus:border-gold transition-colors placeholder:text-muted/50"
```
Replace with:
```typescript
              className="w-full rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-4 font-heading text-2xl font-bold text-white text-center outline-none focus:border-gold/60 transition-colors placeholder:text-white/30"
```

For multi-select buttons, find:
```typescript
                  className={`w-full text-left rounded-xl border px-5 py-4 transition-all duration-200 active:scale-[0.98] ${
                    isSelected
                      ? "border-gold bg-[rgba(212,168,83,0.08)]"
                      : "border-border bg-white hover:border-gold"
                  }`}
```
Replace with:
```typescript
                  className={`w-full text-left rounded-xl border backdrop-blur-sm px-5 py-4 transition-all duration-200 active:scale-[0.98] ${
                    isSelected
                      ? "border-gold/60 bg-gold/10"
                      : "border-white/10 bg-white/5 hover:border-gold/40"
                  }`}
```

Find the multi-select checkbox:
```typescript
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-all ${
                        isSelected
                          ? "border-gold bg-gold"
                          : "border-border bg-white"
                      }`}
```
Replace with:
```typescript
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-all ${
                        isSelected
                          ? "border-gold bg-gold"
                          : "border-white/30 bg-white/10"
                      }`}
```

Find the multi-select label text:
```typescript
                    <span className="text-[15px] font-medium text-navy">
                      {opt.label}
                    </span>
```
(There are TWO instances of this — one is for single-select already handled. For multi, it's the second one — the one inside the flex with checkbox.) Replace with:
```typescript
                    <span className="text-[15px] font-medium text-white">
                      {opt.label}
                    </span>
```

For the image-cards buttons, find:
```typescript
                className="flex flex-col items-center gap-2 rounded-xl border border-border bg-white px-3 py-5 transition-all duration-200 hover:border-gold hover:bg-[rgba(212,168,83,0.04)] active:scale-[0.97]"
```
Replace with:
```typescript
                className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm px-3 py-5 transition-all duration-200 hover:border-gold/40 hover:bg-white/10 active:scale-[0.97]"
```

Find (inside image-cards):
```typescript
                <span className="text-sm font-semibold text-navy">
                  {opt.label}
                </span>
                {opt.description && (
                  <span className="text-[11px] text-muted text-center">
```
Replace with:
```typescript
                <span className="text-sm font-semibold text-white">
                  {opt.label}
                </span>
                {opt.description && (
                  <span className="text-[11px] text-white/50 text-center">
```

- [ ] **Step 9: Update back button styling**

Find:
```typescript
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-all hover:border-gold hover:text-navy disabled:opacity-0"
```
Replace with:
```typescript
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/60 transition-all hover:border-gold hover:text-white disabled:opacity-0"
```

Find:
```typescript
        <div className="flex-1 h-1.5 overflow-hidden rounded-full bg-border-light">
```
Replace with:
```typescript
        <div className="flex-1 h-1.5 overflow-hidden rounded-full bg-white/10">
```

Find:
```typescript
        <span className="text-[10px] text-muted tabular-nums shrink-0">
```
Replace with:
```typescript
        <span className="text-[10px] text-white/50 tabular-nums shrink-0">
```

- [ ] **Step 10: Restyle lead capture branch for dark background**

Find the ENTIRE lead-capture branch (starts with `if (phase === "lead-capture")` — note: lead-capture not lead_capture because Step 4 renamed it):

```typescript
  if (phase === "lead-capture") {
    return (
      <div className="relative flex min-h-[var(--quiz-min-h,calc(100dvh-48px))] flex-col items-center justify-center px-6 py-8">
        <div className="w-full max-w-md animate-fade-in">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[rgba(212,168,83,0.1)] border border-gold/20">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M14 2L4 7V14C4 21 8.5 26.5 14 28C19.5 26.5 24 21 24 14V7L14 2Z" stroke="#D4A853" strokeWidth="1.5" />
              <path d="M10 14L13 17L19 11" stroke="#D4A853" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <h2 className="font-heading text-2xl font-bold text-navy text-center mb-1">
            Your scan is complete
          </h2>
          <p className="text-center text-sm text-muted mb-6">
            Enter your details to unlock your personalized{" "}
            <span className="text-gold font-medium">Longevity Report</span>
          </p>

          <form onSubmit={handleLeadSubmit} className="space-y-3">
            <div>
              <label htmlFor="lead-name" className="sr-only">First name</label>
              <input
                id="lead-name"
                type="text"
                placeholder="First name"
                value={leadData.firstName}
                onChange={(e) => setLeadData((p) => ({ ...p, firstName: e.target.value }))}
                required
                autoFocus
                className="w-full rounded-xl border border-border bg-white px-4 py-3.5 text-sm text-navy placeholder:text-muted/50 outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all"
              />
            </div>
            <div>
              <label htmlFor="lead-email" className="sr-only">Email address</label>
              <input
                id="lead-email"
                type="email"
                placeholder="Email address"
                value={leadData.email}
                onChange={(e) => setLeadData((p) => ({ ...p, email: e.target.value }))}
                required
                className="w-full rounded-xl border border-border bg-white px-4 py-3.5 text-sm text-navy placeholder:text-muted/50 outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all"
              />
            </div>
            <div>
              <label htmlFor="lead-phone" className="sr-only">Phone number</label>
              <input
                id="lead-phone"
                type="tel"
                placeholder="Phone number"
                value={leadData.phone}
                onChange={(e) => setLeadData((p) => ({ ...p, phone: e.target.value }))}
                required
                className="w-full rounded-xl border border-border bg-white px-4 py-3.5 text-sm text-navy placeholder:text-muted/50 outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={!leadData.firstName || !leadData.email || !leadData.phone}
              className="gold-gradient gold-glow w-full mt-2 rounded-xl px-6 py-4 font-heading text-sm font-bold tracking-[1.5px] text-white uppercase disabled:opacity-30 transition-opacity"
            >
              Reveal My Longevity Gap →
            </button>
          </form>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[10px] text-muted/50">
            <Lock size={10} strokeWidth={2} className="shrink-0" />
            Encrypted &middot; Never shared &middot; GDPR compliant
          </p>
        </div>
      </div>
    );
  }
```

Replace the ENTIRE block with:

```typescript
  if (phase === "lead-capture") {
    return (
      <div className="scan-surface relative flex min-h-[var(--quiz-min-h,calc(100dvh-48px))] flex-col items-center justify-center overflow-hidden px-6 py-8">
        <div className="scan-grid" />
        <div className="scan-hud-corner tl" />
        <div className="scan-hud-corner tr" />
        <div className="scan-hud-corner bl" />
        <div className="scan-hud-corner br" />

        <div className="relative z-10 w-full max-w-md animate-fade-in">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/10 border border-gold/30 backdrop-blur-sm">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M14 2L4 7V14C4 21 8.5 26.5 14 28C19.5 26.5 24 21 24 14V7L14 2Z" stroke="#D4A853" strokeWidth="1.5" />
              <path d="M10 14L13 17L19 11" stroke="#D4A853" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <p className="font-mono text-[10px] tracking-[3px] uppercase text-gold/70 text-center mb-2">
            Scan complete · 100%
          </p>
          <h2 className="font-heading text-2xl font-bold text-white text-center mb-2">
            Your biological scan is ready
          </h2>
          <p className="text-center text-sm text-white/50 mb-7">
            Where should we send your{" "}
            <span className="text-gold font-medium">Longevity Report</span>?
          </p>

          <form onSubmit={handleLeadSubmit} className="space-y-3">
            <div>
              <label htmlFor="lead-name" className="sr-only">First name</label>
              <input
                id="lead-name"
                type="text"
                placeholder="First name"
                value={leadData.firstName}
                onChange={(e) => setLeadData((p) => ({ ...p, firstName: e.target.value }))}
                required
                autoFocus
                className="w-full rounded-xl border border-white/15 bg-white/5 backdrop-blur-sm px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-gold/60 focus:bg-white/10 focus:ring-1 focus:ring-gold/20 transition-all"
              />
            </div>
            <div>
              <label htmlFor="lead-email" className="sr-only">Email address</label>
              <input
                id="lead-email"
                type="email"
                placeholder="Email address"
                value={leadData.email}
                onChange={(e) => setLeadData((p) => ({ ...p, email: e.target.value }))}
                required
                className="w-full rounded-xl border border-white/15 bg-white/5 backdrop-blur-sm px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-gold/60 focus:bg-white/10 focus:ring-1 focus:ring-gold/20 transition-all"
              />
            </div>
            <div>
              <label htmlFor="lead-phone" className="sr-only">Phone number</label>
              <input
                id="lead-phone"
                type="tel"
                placeholder="Phone number"
                value={leadData.phone}
                onChange={(e) => setLeadData((p) => ({ ...p, phone: e.target.value }))}
                required
                className="w-full rounded-xl border border-white/15 bg-white/5 backdrop-blur-sm px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-gold/60 focus:bg-white/10 focus:ring-1 focus:ring-gold/20 transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={!leadData.firstName || !leadData.email || !leadData.phone}
              className="gold-gradient gold-glow w-full mt-2 rounded-xl px-6 py-4 font-heading text-sm font-bold tracking-[1.5px] text-white uppercase disabled:opacity-30 transition-opacity"
            >
              Reveal My Report →
            </button>
          </form>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[10px] text-white/30">
            <Lock size={10} strokeWidth={2} className="shrink-0" />
            Encrypted &middot; Never shared &middot; GDPR compliant
          </p>
        </div>
      </div>
    );
  }
```

- [ ] **Step 11: Remove unused MICRO_REVEALS constant and case study imports**

Find:
```typescript
// ── Micro-reveals injected after specific questions ──────
const MICRO_REVEALS: Record<string, { title: string; text: string }> = {
  q1: { ... },
  q6: { ... },
  q9: { ... },
  q10: { ... },
};
```

Delete the entire `MICRO_REVEALS` constant.

Find:
```typescript
import { findCaseStudy, type CaseStudy } from "@/lib/caseStudies";
```

Remove this import (case studies are no longer shown inline in the quiz).

Find and remove these state declarations:
```typescript
  const [showReveal, setShowReveal] = useState(false);
  const [pendingReveal, setPendingReveal] = useState<{ title: string; text: string } | null>(null);
  const [pendingCaseStudy, setPendingCaseStudy] = useState<CaseStudy | null>(null);
  const [shownCaseStudyIds] = useState<Set<string>>(new Set());
```

Find and remove the `dismissReveal` callback:
```typescript
  const dismissReveal = useCallback(() => {
    setShowReveal(false);
    setPendingReveal(null);
    setPendingCaseStudy(null);
    advanceToNext();
  }, [advanceToNext]);
```

- [ ] **Step 12: Verify build**

Run: `cd "D:/Games/Glasgow Application/Glasgow Application" && npx next build 2>&1 | tail -20`
Expected: Build succeeds with 0 errors. All 17 routes compile.

---

### Task 15: Build verification and smoke test

- [ ] **Step 1: Full build**

Run: `cd "D:/Games/Glasgow Application/Glasgow Application" && npx next build 2>&1 | tail -30`
Expected: Build succeeds. All routes listed, no errors.

- [ ] **Step 2: Start dev server**

The dev server should already be running on port 3000 (from earlier work). If not:
Run: `cd "D:/Games/Glasgow Application/Glasgow Application" && npx next dev --port 3000`

- [ ] **Step 3: Manual smoke test — lens quiz flow**

Open `http://localhost:3000/iv/immunity`. The quiz appears in the hero's QuizPanel. Test flow:

1. **Opening ceremony**: Black screen → particles converge → DNA helix → title "Your biological scan" → auto-advance to Phase 1. (Should last ~4s. Clicking anywhere should skip it.)
2. **Phase 1 (Foundation)**: 3 questions appear over dark background with drifting DNA + particles. Top-left shows "Phase 01 · Foundation" + 3 progress dots (first active). Questions: iq1, iq2, iq8.
3. **Interlude 1**: After 3rd phase-1 question answered, cinematic scan appears for 3s. Shows DNA rotating, scanning beam, biomarker readouts (IL-6, CRP, WBC) animating in, counter ticking to 35%, finding text like "Infection resistance · Moderate". Clicking advances immediately.
4. **Phase 2 (Lifestyle)**: Background shows more particles, helix rotating normally. Questions: iq3, iq4, iq5.
5. **Interlude 2**: Second scan, shows phase-2 biomarkers (Cortisol, HRV, NK cells), counter to 68%, finding like "Stress signature identified".
6. **Phase 3 (Deep Markers)**: Background intensifies — more particles, faster helix. Questions: iq6, iq7.
7. **Final Scan**: After last question, the "final" variant scan appears for 5s. No skip. Counter ticks to 100%. Text: "Biological signature complete".
8. **Lead capture**: Form appears on dark background with subtle scan backdrop. Fill in name, email, phone.
9. **Generating report**: Data-stream transition plays for 3s with biomarker tokens scrolling. Then auto-navigates to `/report`.

- [ ] **Step 4: Test other quiz modes**

1. `http://localhost:3000/iv/beauty` — lens should start with Fitzpatrick question (sq0) in Phase 1. Total 9 questions, 3+3+3.
2. `http://localhost:3000/iv/nad` — cellular lens, 8 questions, 3+3+2.
3. `http://localhost:3000/iv/therapy` — composite lens, 12 questions, phases named "Immune Signature", "Skin Signature", "Cellular Signature".
4. `http://localhost:3000/quiz` — generic quiz, 9 questions.

- [ ] **Step 5: Test reduced-motion**

In Chrome DevTools → Rendering → Emulate CSS media feature `prefers-reduced-motion: reduce`. Reload and re-run the quiz. Verify:
- Particles are not visible
- DNA helix does not rotate
- Scanning beam is hidden
- Pulse rings are hidden
- Biomarker bars appear instantly (no fill animation)
- Interludes still advance (via timer), but with no visible motion

- [ ] **Step 6: Mobile responsive check**

In DevTools, switch to mobile viewport (iPhone 12 Pro, 390×844). Verify:
- Opening ceremony fits the viewport
- Quiz questions render without horizontal scroll
- Interludes fill viewport cleanly
- Lead capture form readable, tap targets ≥44px
- Final scan + report transition responsive

- [ ] **Step 7: Check for console errors**

Open DevTools console. Run through a full quiz. Expected: no React errors, no unhandled promise rejections, no missing-dependency warnings.

---

## Summary

| Task | Files | Description |
|------|-------|-------------|
| 1 | quizPhasing.ts | Types (`FlowStage`, `Biomarker`, `QuizMode`, `PhaseIndex`) + `getPhaseQuestions` + `getPhaseForQuestion` |
| 2 | quizPhasing.ts | `getPhaseLabel` + findings lookup + `getPhaseFinding` |
| 3 | quizPhasing.ts | Biomarker templates + `getPhaseBiomarkers` |
| 4 | globals.css | Keyframes (scan-*) + base classes + reduced-motion overrides |
| 5 | DNAHelix.tsx | Rotating double helix SVG primitive |
| 6 | ScanParticles.tsx | Floating particles primitive |
| 7 | BiomarkerReadout.tsx | Single biomarker row with bar fill |
| 8 | PhaseLabel.tsx | Top-left phase indicator + progress dots |
| 9 | PhaseBackground.tsx | Ambient background for question phases |
| 10 | OpeningCeremony.tsx | Particle convergence → DNA → title reveal |
| 11 | ScanInterlude.tsx | Cinematic scan moment (interlude + final variants) |
| 12 | ReportTransition.tsx | Data-stream transition to /report |
| 13 | ScanFlow.tsx | State machine refactor: add FlowStage, phase detection, transitions |
| 14 | ScanFlow.tsx | Rendering refactor: wire components, restyle questions for dark bg |
| 15 | — | Build + smoke test all quiz modes |
