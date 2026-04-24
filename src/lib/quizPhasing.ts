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
