# Treatment-Tailored Biological Age Quiz — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the generic quiz with 3 dedicated biological age quizzes (Immune, Skin, Cellular) + 1 composite, each with science-backed questions, per-lens scoring, and landing page science sections.

**Architecture:** New quiz "lenses" plug into the existing ScanFlow component via a third branch alongside generic and goal modes. Each lens has its own question bank (`quizLenses.ts`) and scoring engine (`lensScoring.ts`). The report page detects lens results in sessionStorage and renders dimension-specific biological age. Landing pages get a new `ScienceSection` component with cited research cards.

**Tech Stack:** Next.js 16, React 19, Tailwind CSS 4, TypeScript 5, Lucide icons

**Spec:** `docs/superpowers/specs/2026-04-23-treatment-tailored-bio-age-quiz-design.md`

---

## File Structure

### New Files

| File | Responsibility |
|---|---|
| `src/lib/quizLenses.ts` | Question banks for immunity (8Q), skin (9Q w/ Fitzpatrick), cellular (8Q), composite (12Q) |
| `src/lib/lensScoring.ts` | Per-lens scoring: weighted raw score → age offset → biological age. Fitzpatrick UV modifier. |
| `src/lib/scienceContent.ts` | Science card data for all 3 landing pages (title, description, citation, icon) |
| `src/components/iv/ScienceSection.tsx` | Reusable science section component (dark bg, 4-card grid) |

### Modified Files

| File | Change |
|---|---|
| `src/lib/types.ts` | Add `QuizLens`, `LensQuestion`, `LensResult`, `LensSubScore` types |
| `src/components/quiz/ScanFlow.tsx` | Add lens detection, lens sequence builder, lens scoring branch in handleLeadSubmit |
| `src/app/iv/immunity/ImmunityLanding.tsx` | Import + render `ScienceSection` with immunity data |
| `src/app/iv/beauty/BeautyLanding.tsx` | Import + render `ScienceSection` with beauty data |
| `src/app/iv/nad/NADLanding.tsx` | Import + render `ScienceSection` with NAD+ data |
| `src/app/iv/therapy/IVTherapyLanding.tsx` | Import + render `ScienceSection` with composite data |
| `src/app/report/page.tsx` | Detect `lensType` in sessionStorage, pass to ScoreHero/DimensionBars |
| `src/components/report/ScoreHero.tsx` | Add lens-specific rendering (dimension name + bio-age) |
| `src/components/report/DimensionBars.tsx` | Add sub-score rendering for lens results |
| `src/app/globals.css` | Add science section card styles |

---

### Task 1: Add Lens Types

**Files:**
- Modify: `src/lib/types.ts`

- [ ] **Step 1: Add lens type definitions to types.ts**

Add the following types at the end of `src/lib/types.ts` (after the existing `ChatMessage` interface at line 87):

```typescript
// ── Quiz Lens Types (treatment-tailored biological age) ──

export type QuizLens = "immunity" | "beauty" | "cellular" | "composite";

export interface LensQuestion {
  id: string;
  lens: QuizLens;
  text: string;
  subtext?: string;
  type: "single" | "multi";
  options: QuestionOption[];
  weight: number;
}

export interface LensSubScore {
  label: string;
  questionId: string;
  score: number;
  maxScore: 4;
  status: "optimal" | "good" | "moderate" | "elevated" | "high";
}

export interface LensResult {
  lens: QuizLens;
  lensLabel: string;
  rawScore: number;
  ageOffset: number;
  biologicalAge: number;
  chronologicalAge: number;
  subScores: LensSubScore[];
  treatmentRecommendation: string;
  scienceExplanation: string;
}
```

- [ ] **Step 2: Verify build**

Run: `npx next build`  
Expected: Build succeeds with no type errors.

---

### Task 2: Create Lens Question Banks

**Files:**
- Create: `src/lib/quizLenses.ts`

- [ ] **Step 1: Create the question banks file**

Create `src/lib/quizLenses.ts` with the full question data. This is a data file — all questions, options, and weights from the spec.

```typescript
import type { LensQuestion, QuizLens, Question } from "./types";
import { FIXED_QUESTIONS } from "./questions";

// ── IMMUNITY LENS (8 questions) ─────────────────────────

export const IMMUNITY_QUESTIONS: LensQuestion[] = [
  {
    id: "iq1",
    lens: "immunity",
    text: "How many times per year do you catch colds, flu, or other infections?",
    type: "single",
    weight: 0.15,
    options: [
      { label: "Rarely (0–1 times)", score: 0 },
      { label: "Occasionally (2–3 times)", score: 1 },
      { label: "Frequently (4–5 times)", score: 2 },
      { label: "Very often (6+ times)", score: 3 },
      { label: "Constantly unwell", score: 4 },
    ],
  },
  {
    id: "iq2",
    lens: "immunity",
    text: "When you do get ill, how long does it typically take to fully recover?",
    type: "single",
    weight: 0.12,
    options: [
      { label: "2–3 days", score: 0 },
      { label: "About a week", score: 1 },
      { label: "1–2 weeks", score: 2 },
      { label: "2–3 weeks", score: 3 },
      { label: "Over 3 weeks or never fully recover", score: 4 },
    ],
  },
  {
    id: "iq3",
    lens: "immunity",
    text: "How many hours of sleep do you typically get per night?",
    type: "single",
    weight: 0.15,
    options: [
      { label: "7–9 hours consistently", score: 0 },
      { label: "6–7 hours", score: 1 },
      { label: "5–6 hours", score: 2 },
      { label: "4–5 hours", score: 3 },
      { label: "Under 4 hours", score: 4 },
    ],
  },
  {
    id: "iq4",
    lens: "immunity",
    text: "How would you rate your overall stress level?",
    type: "single",
    weight: 0.20,
    options: [
      { label: "Minimal — I feel calm most days", score: 0 },
      { label: "Mild — occasional stress", score: 1 },
      { label: "Moderate — stressed several days a week", score: 2 },
      { label: "High — stressed most days", score: 3 },
      { label: "Severe — constant overwhelming stress", score: 4 },
    ],
  },
  {
    id: "iq5",
    lens: "immunity",
    text: "How many days per week do you do moderate-to-vigorous exercise (30+ minutes)?",
    type: "single",
    weight: 0.18,
    options: [
      { label: "5+ days", score: 0 },
      { label: "3–4 days", score: 1 },
      { label: "1–2 days", score: 2 },
      { label: "Rarely", score: 3 },
      { label: "Never", score: 4 },
    ],
  },
  {
    id: "iq6",
    lens: "immunity",
    text: "How quickly do minor cuts, bruises, or scratches heal?",
    type: "single",
    weight: 0.05,
    options: [
      { label: "Very quickly (2–3 days)", score: 0 },
      { label: "Normal speed (about a week)", score: 1 },
      { label: "Somewhat slow", score: 2 },
      { label: "Noticeably slow", score: 3 },
      { label: "Very slow or often get infected", score: 4 },
    ],
  },
  {
    id: "iq7",
    lens: "immunity",
    text: "Which of these apply to you?",
    subtext: "Select all that apply",
    type: "multi",
    weight: 0.12,
    options: [
      { label: "Current smoker", score: 2 },
      { label: "Former smoker (quit < 5 years)", score: 1 },
      { label: "Drink alcohol 4+ days/week", score: 1 },
      { label: "BMI over 30", score: 1 },
      { label: "None of the above", score: 0 },
    ],
  },
  {
    id: "iq8",
    lens: "immunity",
    text: "How often do you feel 'run down' — low energy, achy, or unwell — without actually being sick?",
    type: "single",
    weight: 0.03,
    options: [
      { label: "Rarely or never", score: 0 },
      { label: "Once a month", score: 1 },
      { label: "Weekly", score: 2 },
      { label: "Several times a week", score: 3 },
      { label: "Most days", score: 4 },
    ],
  },
];

// ── SKIN / BEAUTY LENS (9 questions: 1 Fitzpatrick modifier + 8 scored) ──

export const SKIN_FITZPATRICK: LensQuestion = {
  id: "sq0",
  lens: "beauty",
  text: "How would you describe your natural skin response to sun?",
  subtext: "This adjusts how UV exposure affects your skin age score",
  type: "single",
  weight: 0,
  options: [
    { label: "Always burns, never tans", score: 0 },
    { label: "Burns first, then tans", score: 1 },
    { label: "Rarely burns, tans easily", score: 2 },
    { label: "Very rarely burns, always tans", score: 3 },
  ],
};

export const SKIN_QUESTIONS: LensQuestion[] = [
  {
    id: "sq1",
    lens: "beauty",
    text: "Over your lifetime, how much sun exposure have you had?",
    type: "single",
    weight: 0.25,
    options: [
      { label: "Minimal — always protected, rarely outdoors", score: 0 },
      { label: "Low — occasional sun, usually wear SPF", score: 1 },
      { label: "Moderate — regular sun, sometimes protected", score: 2 },
      { label: "High — frequent tanning, outdoor work, sunburns", score: 3 },
      { label: "Very high — extensive tanning/sunbed history", score: 4 },
    ],
  },
  {
    id: "sq2",
    lens: "beauty",
    text: "Which of these skin concerns do you currently have?",
    subtext: "Select all that apply",
    type: "multi",
    weight: 0.18,
    options: [
      { label: "Fine lines or wrinkles", score: 1 },
      { label: "Uneven skin tone or dark spots", score: 1 },
      { label: "Dullness or loss of glow", score: 1 },
      { label: "Sagging or loss of firmness", score: 1 },
      { label: "None of the above", score: 0 },
    ],
  },
  {
    id: "sq3",
    lens: "beauty",
    text: "What is your smoking history?",
    type: "single",
    weight: 0.12,
    options: [
      { label: "Never smoked", score: 0 },
      { label: "Quit 5+ years ago", score: 1 },
      { label: "Quit within last 5 years", score: 2 },
      { label: "Social/occasional smoker", score: 3 },
      { label: "Daily smoker", score: 4 },
    ],
  },
  {
    id: "sq4",
    lens: "beauty",
    text: "How often do you consume sugary foods, processed snacks, or refined carbohydrates?",
    type: "single",
    weight: 0.10,
    options: [
      { label: "Rarely (few times a month)", score: 0 },
      { label: "Occasionally (1–2 times/week)", score: 1 },
      { label: "Regularly (most days)", score: 2 },
      { label: "Frequently (multiple times daily)", score: 3 },
      { label: "Very frequently (staple of diet)", score: 4 },
    ],
  },
  {
    id: "sq5",
    lens: "beauty",
    text: "How would you rate your sleep quality?",
    type: "single",
    weight: 0.10,
    options: [
      { label: "Excellent — fall asleep easily, wake refreshed", score: 0 },
      { label: "Good — occasional disruption", score: 1 },
      { label: "Fair — regular disruption, sometimes tired", score: 2 },
      { label: "Poor — difficulty sleeping, often tired", score: 3 },
      { label: "Very poor — chronic insomnia or exhaustion", score: 4 },
    ],
  },
  {
    id: "sq6",
    lens: "beauty",
    text: "How consistently do you wear SPF 30+ on your face?",
    type: "single",
    weight: 0.12,
    options: [
      { label: "Daily, year-round", score: 0 },
      { label: "Most days in summer", score: 1 },
      { label: "Only on sunny/hot days", score: 2 },
      { label: "Rarely", score: 3 },
      { label: "Never", score: 4 },
    ],
  },
  {
    id: "sq7",
    lens: "beauty",
    text: "How would you describe your skin's hydration?",
    type: "single",
    weight: 0.05,
    options: [
      { label: "Well hydrated — supple, no tightness", score: 0 },
      { label: "Mostly fine — occasional dry patches", score: 1 },
      { label: "Somewhat dry — regular tightness after cleansing", score: 2 },
      { label: "Dry — persistent flaking or tightness", score: 3 },
      { label: "Very dry — cracking, irritation, or eczema-prone", score: 4 },
    ],
  },
  {
    id: "sq8",
    lens: "beauty",
    text: "How would you rate your daily stress level?",
    type: "single",
    weight: 0.08,
    options: [
      { label: "Minimal", score: 0 },
      { label: "Mild", score: 1 },
      { label: "Moderate", score: 2 },
      { label: "High", score: 3 },
      { label: "Severe", score: 4 },
    ],
  },
];

// ── CELLULAR / NAD+ LENS (8 questions) ──────────────────

export const CELLULAR_QUESTIONS: LensQuestion[] = [
  {
    id: "cq1",
    lens: "cellular",
    text: "How would you describe your energy levels throughout the day?",
    type: "single",
    weight: 0.18,
    options: [
      { label: "Consistently high — energised from morning to evening", score: 0 },
      { label: "Good — mild dip in the afternoon", score: 1 },
      { label: "Variable — noticeable crashes, rely on caffeine", score: 2 },
      { label: "Low — tired most of the day", score: 3 },
      { label: "Very low — exhausted regardless of rest", score: 4 },
    ],
  },
  {
    id: "cq2",
    lens: "cellular",
    text: "How often do you experience brain fog, poor focus, or difficulty concentrating?",
    type: "single",
    weight: 0.12,
    options: [
      { label: "Rarely or never", score: 0 },
      { label: "Occasionally (few times a month)", score: 1 },
      { label: "Regularly (weekly)", score: 2 },
      { label: "Frequently (most days)", score: 3 },
      { label: "Constantly", score: 4 },
    ],
  },
  {
    id: "cq3",
    lens: "cellular",
    text: "After moderate exercise, how long does it take to fully recover?",
    type: "single",
    weight: 0.18,
    options: [
      { label: "Same day — bounce back quickly", score: 0 },
      { label: "Next day — mild soreness, resolved in 24hrs", score: 1 },
      { label: "2–3 days", score: 2 },
      { label: "4–5 days", score: 3 },
      { label: "A week or more", score: 4 },
    ],
  },
  {
    id: "cq4",
    lens: "cellular",
    text: "How would you rate your sleep quality and how you feel upon waking?",
    type: "single",
    weight: 0.12,
    options: [
      { label: "Excellent — deep sleep, wake refreshed", score: 0 },
      { label: "Good — mostly restful", score: 1 },
      { label: "Fair — disrupted, wake somewhat tired", score: 2 },
      { label: "Poor — fragmented sleep, wake exhausted", score: 3 },
      { label: "Very poor — chronic insomnia, never feel rested", score: 4 },
    ],
  },
  {
    id: "cq5",
    lens: "cellular",
    text: "How often do you drink alcohol?",
    type: "single",
    weight: 0.15,
    options: [
      { label: "Rarely or never", score: 0 },
      { label: "1–2 drinks per week", score: 1 },
      { label: "3–5 drinks per week", score: 2 },
      { label: "Daily drinking", score: 3 },
      { label: "Heavy daily drinking", score: 4 },
    ],
  },
  {
    id: "cq6",
    lens: "cellular",
    text: "Which of these apply to you?",
    subtext: "Select all that apply",
    type: "multi",
    weight: 0.13,
    options: [
      { label: "High-sugar diet", score: 1 },
      { label: "Overweight or obese", score: 1 },
      { label: "Sedentary lifestyle (< 2 days exercise/week)", score: 1 },
      { label: "Chronic inflammatory condition", score: 1 },
      { label: "None of the above", score: 0 },
    ],
  },
  {
    id: "cq7",
    lens: "cellular",
    text: "Compared to others your age, how do you feel you are aging?",
    type: "single",
    weight: 0.07,
    options: [
      { label: "Younger — I feel and look younger than my age", score: 0 },
      { label: "About the same", score: 1 },
      { label: "Slightly older — I feel a bit more worn than peers", score: 2 },
      { label: "Noticeably older", score: 3 },
      { label: "Much older — I feel significantly aged beyond my years", score: 4 },
    ],
  },
  {
    id: "cq8",
    lens: "cellular",
    text: "How reliant are you on caffeine to function?",
    type: "single",
    weight: 0.05,
    options: [
      { label: "Don't need it — choose to have it occasionally", score: 0 },
      { label: "1 cup/day — mild preference", score: 1 },
      { label: "2–3 cups/day — need it to function", score: 2 },
      { label: "4–5 cups/day — dependent", score: 3 },
      { label: "6+ cups/day or still exhausted despite heavy caffeine", score: 4 },
    ],
  },
];

// ── COMPOSITE LENS (12 questions: 4 from each lens) ─────

const COMPOSITE_QUESTION_IDS: Record<QuizLens, string[]> = {
  immunity: ["iq4", "iq5", "iq3", "iq1"],
  beauty: ["sq1", "sq2", "sq6", "sq4"],
  cellular: ["cq5", "cq3", "cq1", "cq6"],
  composite: [],
};

function buildCompositeQuestions(): LensQuestion[] {
  const all = [...IMMUNITY_QUESTIONS, ...SKIN_QUESTIONS, ...CELLULAR_QUESTIONS];
  const ids = [
    ...COMPOSITE_QUESTION_IDS.immunity,
    ...COMPOSITE_QUESTION_IDS.beauty,
    ...COMPOSITE_QUESTION_IDS.cellular,
  ];
  return ids.map((id) => all.find((q) => q.id === id)!);
}

export const COMPOSITE_QUESTIONS = buildCompositeQuestions();

// ── Mapping & Helpers ───────────────────────────────────

const LENS_SLUG_MAP: Record<string, QuizLens> = {
  "immunity-iv": "immunity",
  "beauty-iv": "beauty",
  "nad-iv": "cellular",
  "iv-therapy-general": "composite",
};

export const LENS_SLUGS = Object.keys(LENS_SLUG_MAP);

export function getLensForSlug(slug: string): QuizLens | null {
  return LENS_SLUG_MAP[slug] ?? null;
}

export function getLensLabel(lens: QuizLens): string {
  switch (lens) {
    case "immunity": return "Immune Age";
    case "beauty": return "Skin Age";
    case "cellular": return "Cellular Age";
    case "composite": return "Biological Age";
  }
}

export function getLensQuestions(lens: QuizLens): LensQuestion[] {
  switch (lens) {
    case "immunity": return IMMUNITY_QUESTIONS;
    case "beauty": return [SKIN_FITZPATRICK, ...SKIN_QUESTIONS];
    case "cellular": return CELLULAR_QUESTIONS;
    case "composite": return COMPOSITE_QUESTIONS;
  }
}

/**
 * Build a Question[] sequence for ScanFlow: age → lens questions → location.
 * Converts LensQuestion to the standard Question interface.
 */
export function buildLensSequence(slug: string): Question[] {
  const lens = getLensForSlug(slug);
  if (!lens) return [];

  const lensQs = getLensQuestions(lens);

  const questions: Question[] = lensQs.map((lq) => ({
    id: lq.id,
    phase: 2 as const,
    text: lq.text,
    subtext: lq.subtext,
    type: lq.type,
    options: lq.options,
  }));

  return [
    FIXED_QUESTIONS.find((q) => q.id === "q1")!,
    ...questions,
    FIXED_QUESTIONS.find((q) => q.id === "q16")!,
  ];
}
```

- [ ] **Step 2: Verify build**

Run: `npx next build`  
Expected: Build succeeds. The file is pure data — no side effects.

---

### Task 3: Create Lens Scoring Engine

**Files:**
- Create: `src/lib/lensScoring.ts`

- [ ] **Step 1: Create the scoring engine**

Create `src/lib/lensScoring.ts`:

```typescript
import type { QuizAnswer, LensResult, LensSubScore, QuizLens } from "./types";
import {
  IMMUNITY_QUESTIONS,
  SKIN_QUESTIONS,
  SKIN_FITZPATRICK,
  CELLULAR_QUESTIONS,
  COMPOSITE_QUESTIONS,
  getLensLabel,
  getLensQuestions,
} from "./quizLenses";
import type { LensQuestion } from "./types";

const FITZPATRICK_UV_MULTIPLIER: Record<number, number> = {
  0: 1.3,  // Type I-II: always burns
  1: 1.0,  // Type III: burns first
  2: 0.8,  // Type IV: rarely burns
  3: 0.6,  // Type V-VI: very rarely burns
};

const UV_QUESTION_IDS = new Set(["sq1", "sq6"]);

function getSubScoreStatus(score: number, max: number): LensSubScore["status"] {
  const pct = (score / max) * 100;
  if (pct <= 20) return "optimal";
  if (pct <= 40) return "good";
  if (pct <= 60) return "moderate";
  if (pct <= 80) return "elevated";
  return "high";
}

function getSubScoreLabel(questionId: string): string {
  const labels: Record<string, string> = {
    // Immunity
    iq1: "Infection Resistance",
    iq2: "Recovery Speed",
    iq3: "Sleep & Immunity",
    iq4: "Stress Resilience",
    iq5: "Exercise & Thymic Health",
    iq6: "Wound Healing",
    iq7: "Lifestyle Risk Factors",
    iq8: "Inflammation Level",
    // Skin
    sq1: "UV Damage History",
    sq2: "Visible Aging Signs",
    sq3: "Smoking Impact",
    sq4: "Glycation Risk",
    sq5: "Sleep & Repair",
    sq6: "Sun Protection",
    sq7: "Skin Hydration",
    sq8: "Stress & Collagen",
    // Cellular
    cq1: "Cellular Energy",
    cq2: "Cognitive Function",
    cq3: "Recovery Capacity",
    cq4: "Sleep & NAD+ Cycling",
    cq5: "Alcohol & NAD+ Drain",
    cq6: "Metabolic Stressors",
    cq7: "Perceived Aging",
    cq8: "Caffeine Dependency",
  };
  return labels[questionId] ?? questionId;
}

const TREATMENT_RECS: Record<QuizLens, string> = {
  immunity: "Immunity IV — High-Dose Vitamin C (15g) + Zinc + Glutathione + B-Complex",
  beauty: "Beauty IV — Glutathione + Vitamin C + Biotin + Amino Acids",
  cellular: "NAD+ IV — Direct NAD+ + Glutathione + Vitamin C",
  composite: "",
};

const SCIENCE_EXPLANATIONS: Record<QuizLens, (offset: number) => string> = {
  immunity: (offset) =>
    offset > 5
      ? "Your immune age suggests elevated inflammaging risk factors. Research shows adults with these patterns report significantly more sick days and reduced vaccine response."
      : "Your immune lifestyle factors are within a healthy range. Maintaining sleep, exercise, and stress management will preserve thymic function.",
  beauty: (offset) =>
    offset > 5
      ? "Your skin age reflects cumulative UV exposure and lifestyle accelerators. Photoaging from UV accounts for ~80% of visible aging in lighter skin types."
      : "Your skin age factors are well-managed. Daily sunscreen and antioxidant support are your strongest ongoing protections.",
  cellular: (offset) =>
    offset > 5
      ? "Your cellular age pattern suggests NAD+ depletion risk. NAD+ declines 10–25% per decade from the 30s, impairing mitochondrial energy and DNA repair."
      : "Your cellular health markers are positive. Your lifestyle supports sirtuin activity and mitochondrial function.",
  composite: (offset) =>
    offset > 5
      ? "Your composite biological age shows room for improvement across multiple systems. Your report identifies which dimension to address first."
      : "Your overall biological age is well-managed across immune, skin, and cellular dimensions.",
};

/**
 * Calculate a lens-specific biological age result.
 */
export function calculateLensResult(
  lens: QuizLens,
  answers: Map<string, QuizAnswer>,
  chronologicalAge: number,
): LensResult {
  if (lens === "composite") {
    return calculateCompositeResult(answers, chronologicalAge);
  }

  const questions = lens === "immunity"
    ? IMMUNITY_QUESTIONS
    : lens === "beauty"
    ? SKIN_QUESTIONS
    : CELLULAR_QUESTIONS;

  // Fitzpatrick modifier for skin lens
  let uvMultiplier = 1.0;
  if (lens === "beauty") {
    const fitzAnswer = answers.get("sq0");
    if (fitzAnswer) {
      uvMultiplier = FITZPATRICK_UV_MULTIPLIER[fitzAnswer.score] ?? 1.0;
    }
  }

  let weightedSum = 0;
  let totalWeight = 0;
  const subScores: LensSubScore[] = [];

  for (const q of questions) {
    const answer = answers.get(q.id);
    if (!answer) continue;

    const score = Math.min(answer.score, 4);
    let weight = q.weight;

    // Apply Fitzpatrick modifier to UV-related questions
    if (lens === "beauty" && UV_QUESTION_IDS.has(q.id)) {
      weight *= uvMultiplier;
    }

    weightedSum += score * weight;
    totalWeight += weight;

    subScores.push({
      label: getSubScoreLabel(q.id),
      questionId: q.id,
      score,
      maxScore: 4,
      status: getSubScoreStatus(score, 4),
    });
  }

  // Normalize if Fitzpatrick adjusted total weight
  const rawScore = totalWeight > 0 ? weightedSum / totalWeight : 0;
  const ageOffset = Math.round(rawScore * 5);
  const biologicalAge = chronologicalAge + ageOffset;

  return {
    lens,
    lensLabel: getLensLabel(lens),
    rawScore: Math.round(rawScore * 100) / 100,
    ageOffset,
    biologicalAge,
    chronologicalAge,
    subScores,
    treatmentRecommendation: TREATMENT_RECS[lens],
    scienceExplanation: SCIENCE_EXPLANATIONS[lens](ageOffset),
  };
}

/**
 * Composite: score each sub-lens from its 4 questions, then combine.
 */
function calculateCompositeResult(
  answers: Map<string, QuizAnswer>,
  chronologicalAge: number,
): LensResult {
  const immuneResult = calculateLensResult("immunity", answers, chronologicalAge);
  const skinResult = calculateLensResult("beauty", answers, chronologicalAge);
  const cellularResult = calculateLensResult("cellular", answers, chronologicalAge);

  // Weighted composite: 35% cellular, 35% immune, 30% skin
  const compositeOffset = Math.round(
    cellularResult.ageOffset * 0.35 +
    immuneResult.ageOffset * 0.35 +
    skinResult.ageOffset * 0.30
  );

  // Find worst dimension for recommendation
  const worst = [immuneResult, skinResult, cellularResult].sort(
    (a, b) => b.ageOffset - a.ageOffset
  )[0];

  const subScores: LensSubScore[] = [
    {
      label: "Immune Age",
      questionId: "_immune",
      score: immuneResult.ageOffset,
      maxScore: 4,
      status: getSubScoreStatus(immuneResult.rawScore, 4),
    },
    {
      label: "Skin Age",
      questionId: "_skin",
      score: skinResult.ageOffset,
      maxScore: 4,
      status: getSubScoreStatus(skinResult.rawScore, 4),
    },
    {
      label: "Cellular Age",
      questionId: "_cellular",
      score: cellularResult.ageOffset,
      maxScore: 4,
      status: getSubScoreStatus(cellularResult.rawScore, 4),
    },
  ];

  return {
    lens: "composite",
    lensLabel: "Biological Age",
    rawScore: Math.round(((immuneResult.rawScore + skinResult.rawScore + cellularResult.rawScore) / 3) * 100) / 100,
    ageOffset: compositeOffset,
    biologicalAge: chronologicalAge + compositeOffset,
    chronologicalAge,
    subScores,
    treatmentRecommendation: worst.treatmentRecommendation,
    scienceExplanation: SCIENCE_EXPLANATIONS.composite(compositeOffset),
  };
}
```

- [ ] **Step 2: Verify build**

Run: `npx next build`  
Expected: Build succeeds.

---

### Task 4: Integrate Lenses into ScanFlow

**Files:**
- Modify: `src/components/quiz/ScanFlow.tsx`

- [ ] **Step 1: Add lens imports**

At the top of `ScanFlow.tsx`, add after the existing imports (after line 19):

```typescript
import { LENS_SLUGS, getLensForSlug, buildLensSequence, getLensLabel } from "@/lib/quizLenses";
import { calculateLensResult } from "@/lib/lensScoring";
import type { QuizLens } from "@/lib/types";
```

- [ ] **Step 2: Add lens detection**

Replace lines 100-105 (the `goal` and `quizSequence` useMemo calls):

```typescript
  const goalSlug = initialGoalSlug ?? searchParams.get("goal");
  const isLensQuiz = !!goalSlug && LENS_SLUGS.includes(goalSlug);
  const lensType: QuizLens | null = isLensQuiz ? getLensForSlug(goalSlug)! : null;
  const goal = useMemo(
    () => (!isLensQuiz && goalSlug ? getGoalBySlug(goalSlug) ?? null : null),
    [goalSlug, isLensQuiz],
  );
  const quizSequence = useMemo<Question[]>(
    () =>
      isLensQuiz
        ? buildLensSequence(goalSlug!)
        : goal
        ? buildGoalSequence(goal)
        : GENERIC_QUIZ_SEQUENCE,
    [goal, isLensQuiz, goalSlug],
  );
```

- [ ] **Step 3: Add lens scoring branch in handleLeadSubmit**

Inside `handleLeadSubmit` (around line 265), replace the `if (goal) { ... } else { ... }` block with a three-way branch:

```typescript
        if (isLensQuiz && lensType) {
          // Lens quiz: dimension-specific biological age
          const lensResult = calculateLensResult(lensType, answers, chronologicalAge);
          wellnessScore = Math.round((1 - lensResult.rawScore / 4) * 100);
          dimensions = lensResult.subScores.map((ss) => ({
            name: ss.label,
            score: Math.round((1 - ss.score / 4) * 100),
            weight: 1 / lensResult.subScores.length,
            label:
              ss.status === "optimal" ? "Optimal" as const :
              ss.status === "good" ? "Strong" as const :
              ss.status === "moderate" ? "Average" as const :
              ss.status === "elevated" ? "Below Average" as const :
              "Needs Attention" as const,
            icon: "activity",
          }));
          treatments = recommendTreatments(dimensions, []);
        } else if (goal) {
          const goalQuestionIds = new Set(goal.quizQuestions.map((q) => q.id));
          const scoringAnswers = answersArray.filter((a) => goalQuestionIds.has(a.questionId));
          const pointsArray = scoringAnswers.map((a) => 4 - a.score);
          wellnessScore = calculateImprovementScore(pointsArray);
          dimensions = synthesizeGoalDimensions(goal.slug, wellnessScore);
          const goalRec = recommendForGoal(goal.slug);
          const symptomsAnswer = answers.get("q10");
          const symptoms = Array.isArray(symptomsAnswer?.value) ? symptomsAnswer.value : [];
          treatments = goalRec ?? recommendTreatments(dimensions, symptoms as string[]);
        } else {
          dimensions = calculateDimensionScores(answersArray);
          wellnessScore = calculateWellnessScore(dimensions);
          const symptomsAnswer = answers.get("q10");
          const symptoms = Array.isArray(symptomsAnswer?.value) ? symptomsAnswer.value : [];
          treatments = recommendTreatments(dimensions, symptoms as string[]);
        }
```

- [ ] **Step 4: Store lens metadata in sessionStorage**

In the same function, update the `sessionStorage.setItem` call. Replace the existing setItem block with:

```typescript
        // Build lens result for sessionStorage (if lens quiz)
        const lensResult = isLensQuiz && lensType
          ? calculateLensResult(lensType, answers, chronologicalAge)
          : null;

        sessionStorage.setItem(
          "quizResults",
          JSON.stringify({
            lead: leadData,
            answers: answersArray,
            wellnessScore,
            biologicalAge,
            chronologicalAge,
            ageOffset: biologicalAge - chronologicalAge,
            dimensions,
            treatments,
            goalSlug: goal?.slug ?? goalSlug ?? null,
            goalTitle: goal?.title ?? (lensType ? getLensLabel(lensType) : null),
            mode: isLensQuiz ? "lens" : goal ? "goal" : "generic",
            ...(lensResult && {
              lensType,
              lensResult,
            }),
            scoreLabel:
              wellnessScore >= 90
                ? "Optimal"
                : wellnessScore >= 80
                ? "Strong"
                : wellnessScore >= 70
                ? "Average"
                : wellnessScore >= 60
                ? "Below Average"
                : "Needs Attention",
          })
        );
```

- [ ] **Step 5: Update webhook payload**

In the webhook `fetch` call body, update the `source` and `mode` lines:

```typescript
            source: isLensQuiz ? `lens:${lensType}` : goal ? `goal:${goal.slug}` : "scan-flow",
            mode: isLensQuiz ? "lens" : goal ? "goal" : "generic",
            lensType: lensType ?? null,
```

- [ ] **Step 6: Update useMemo dependencies**

In the `handleLeadSubmit` dependency array, add `isLensQuiz` and `lensType`:

```typescript
    [answers, leadData, router, goal, quizSequence, isLensQuiz, lensType]
```

- [ ] **Step 7: Verify build**

Run: `npx next build`  
Expected: Build succeeds. Lens quizzes now run when entering from IV landing pages.

---

### Task 5: Create Science Content & Component

**Files:**
- Create: `src/lib/scienceContent.ts`
- Create: `src/components/iv/ScienceSection.tsx`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Create science content data**

Create `src/lib/scienceContent.ts`:

```typescript
export interface ScienceCard {
  icon: string;
  title: string;
  description: string;
  citation: string;
}

export interface ScienceSectionData {
  heading: string;
  subheading: string;
  cards: ScienceCard[];
}

export const IMMUNITY_SCIENCE: ScienceSectionData = {
  heading: "The Science Behind Your Immune Age",
  subheading: "Peer-reviewed research on how your immune system ages — and what accelerates or slows it",
  cards: [
    {
      icon: "flame",
      title: "Inflammaging",
      description:
        "Your immune system produces low-level inflammation that increases with age. Elevated IL-6 and CRP — measured in blood tests — are hallmarks of an immune system aging faster than your body. This \"inflammaging\" predicts infection risk, chronic disease, and recovery time.",
      citation: "Franceschi et al., 2000, Annals of the New York Academy of Sciences",
    },
    {
      icon: "shield",
      title: "Thymic Decline",
      description:
        "Your thymus — the organ that trains new immune cells — shrinks with age, reducing thymic output by ~95% between ages 20 and 60. Active adults maintain thymic function comparable to people 20–30 years younger, preserving the supply of naive T-cells that fight new infections.",
      citation: "Duggal et al., 2018, Aging Cell",
    },
    {
      icon: "moon",
      title: "Sleep & Immunity",
      description:
        "Adults sleeping less than 6 hours are 4.2× more likely to catch a cold when exposed to rhinovirus — demonstrated in an experimental infection study. Sleep is when your immune system produces infection-fighting cytokines and consolidates immunological memory.",
      citation: "Prather et al., 2015, Sleep",
    },
    {
      icon: "droplets",
      title: "IV Nutrient Science",
      description:
        "IV Vitamin C at 15,000mg achieves plasma concentrations 30–70× higher than any oral dose. Vitamin C accumulates in immune cells at 10–100× plasma levels. Zinc activates thymulin — the thymic hormone — and reduced infections by 66% in zinc-deficient elderly in a clinical trial.",
      citation: "Padayatty et al., 2004; Barnett et al., 2016",
    },
  ],
};

export const BEAUTY_SCIENCE: ScienceSectionData = {
  heading: "The Science Behind Your Skin Age",
  subheading: "Dermatological research on what ages your skin — and how to measure and slow it",
  cards: [
    {
      icon: "sun",
      title: "UV = ~80% of Visible Aging",
      description:
        "Photoaging from UV exposure accounts for approximately 80% of visible facial aging in lighter skin types — more than genetics, diet, or any other factor. UV activates matrix metalloproteinases (MMPs) that break down collagen fibres. A 4.5-year randomised trial proved daily sunscreen use slowed aging by 24%.",
      citation: "Flament et al., 2013; Hughes et al., 2013",
    },
    {
      icon: "trending-down",
      title: "Collagen Decline",
      description:
        "After age 30, collagen production drops approximately 1% per year. By 50, you've lost roughly 20% of your dermal collagen. This decline accelerates with UV exposure, smoking (which adds ~2.5 years of skin aging per decade), sugar consumption, and chronic stress.",
      citation: "Varani et al., 2006; Morita, 2007",
    },
    {
      icon: "candy",
      title: "Glycation & AGEs",
      description:
        "Sugar molecules bind permanently to collagen and elastin, creating Advanced Glycation End-products (AGEs) that stiffen and yellow the skin. In the Leiden Longevity Study, each 1 mmol/L increase in blood glucose was associated with looking 5 months older.",
      citation: "Danby, 2010; Noordam et al., 2013",
    },
    {
      icon: "syringe",
      title: "IV vs Oral Vitamin C",
      description:
        "IV Vitamin C achieves plasma levels 30–70× higher than maximum oral dosing — the intestine has a saturation limit that IV delivery bypasses. Vitamin C is a required cofactor for prolyl hydroxylase, the enzyme that stabilises the collagen triple helix.",
      citation: "Padayatty et al., 2004; Nusgens et al., 2001",
    },
  ],
};

export const NAD_SCIENCE: ScienceSectionData = {
  heading: "The Science Behind Your Cellular Age",
  subheading: "Published research on NAD+ decline, sirtuin biology, and why your cells age",
  cards: [
    {
      icon: "battery-low",
      title: "The NAD+ Decline",
      description:
        "NAD+ — the coenzyme powering 500+ metabolic reactions — declines approximately 10–25% per decade from your 30s onward. By age 60, cumulative reductions of 40–60% impair DNA repair, mitochondrial energy production, and the sirtuin enzymes that regulate aging.",
      citation: "Massudi et al., 2012; Camacho-Pereira et al., 2016",
    },
    {
      icon: "dna",
      title: "Sirtuins — Your Longevity Regulators",
      description:
        "The 7 sirtuin enzymes (SIRT1–7) regulate DNA repair, inflammation control, and mitochondrial biogenesis. Every sirtuin requires NAD+ as a consumed co-substrate. In animal studies, boosting sirtuin activity extends lifespan and reverses multiple aging markers.",
      citation: "Imai & Guarente, 2014; Kanfi et al., 2012",
    },
    {
      icon: "skull",
      title: "CD38 — The NAD+ Destroyer",
      description:
        "CD38, an enzyme on immune cells with ~100× higher NADase activity than any other consumer, is the primary driver of age-related NAD+ decline. Chronic inflammation upregulates CD38, creating a vicious cycle: inflammation depletes NAD+, depleted NAD+ impairs inflammation control.",
      citation: "Chini et al., 2020; Covarrubias et al., 2020",
    },
    {
      icon: "syringe",
      title: "Why IV, Not Oral",
      description:
        "Oral NAD+ precursors (NMN, NR) face variable bioavailability — partially degraded by gut enzymes and subject to liver first-pass metabolism. Clinical trials show oral NR increases blood NAD+ by ~100% at 1000mg/day. IV NAD+ delivers the molecule directly into circulation.",
      citation: "Airhart et al., 2017; Trammell et al., 2016",
    },
  ],
};

export const COMPOSITE_SCIENCE: ScienceSectionData = {
  heading: "The Science Behind Your Biological Age",
  subheading: "Your body ages across three measurable dimensions — each responding to different interventions",
  cards: [
    IMMUNITY_SCIENCE.cards[0],
    BEAUTY_SCIENCE.cards[0],
    NAD_SCIENCE.cards[0],
    {
      icon: "scan-line",
      title: "Why a Multi-Dimensional Scan",
      description:
        "Biological age isn't a single number — it's a composite of immune resilience, skin health, and cellular energy. Each dimension has distinct biomarkers, distinct accelerators, and responds to a different IV protocol. Your scan identifies which system needs attention first.",
      citation: "Levine et al., 2018; Belsky et al., 2022",
    },
  ],
};

export function getScienceForSlug(slug: string): ScienceSectionData {
  switch (slug) {
    case "immunity-iv": return IMMUNITY_SCIENCE;
    case "beauty-iv": return BEAUTY_SCIENCE;
    case "nad-iv": return NAD_SCIENCE;
    case "iv-therapy-general": return COMPOSITE_SCIENCE;
    default: return COMPOSITE_SCIENCE;
  }
}
```

- [ ] **Step 2: Add science card CSS to globals.css**

Add at the end of `src/app/globals.css`:

```css
/* ── Science Section ────────────────────── */
.science-section {
  background: linear-gradient(180deg, #0f1729 0%, #162040 50%, #0f1729 100%);
  position: relative;
  overflow: hidden;
}

.science-card {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 1rem;
  backdrop-filter: blur(12px);
  transition: border-color 0.3s ease-out, transform 0.3s ease-out;
}

.science-card:hover {
  border-color: rgba(196, 146, 42, 0.3);
  transform: translateY(-2px);
}

.science-citation {
  color: rgba(196, 146, 42, 0.6);
  font-size: 0.75rem;
  font-style: italic;
}
```

- [ ] **Step 3: Create ScienceSection component**

Create `src/components/iv/ScienceSection.tsx`:

```tsx
"use client";

import { useScrollReveal } from "@/components/iv/RevealSection";
import type { ScienceSectionData } from "@/lib/scienceContent";
import {
  Flame, Shield, Moon, Droplets, Sun, TrendingDown,
  Candy, Syringe, BatteryLow, Dna, Skull, ScanLine,
} from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  flame: Flame,
  shield: Shield,
  moon: Moon,
  droplets: Droplets,
  sun: Sun,
  "trending-down": TrendingDown,
  candy: Candy,
  syringe: Syringe,
  "battery-low": BatteryLow,
  dna: Dna,
  skull: Skull,
  "scan-line": ScanLine,
};

export default function ScienceSection({ data }: { data: ScienceSectionData }) {
  const [ref, visible] = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`science-section px-4 py-20 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
            {data.heading}
          </h2>
          <p className="mt-3 text-white/50 max-w-2xl mx-auto">
            {data.subheading}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {data.cards.map((card, i) => {
            const Icon = ICON_MAP[card.icon] ?? Droplets;
            return (
              <div key={i} className="science-card p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/10">
                    <Icon size={20} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">
                      {card.description}
                    </p>
                    <p className="science-citation mt-3">
                      {card.citation}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-white/30">
          All claims are supported by peer-reviewed research. This is educational content, not medical advice.
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Verify build**

Run: `npx next build`  
Expected: Build succeeds.

---

### Task 6: Add Science Section to Immunity Landing Page

**Files:**
- Modify: `src/app/iv/immunity/ImmunityLanding.tsx`

- [ ] **Step 1: Add imports**

At the top of `ImmunityLanding.tsx`, add:

```typescript
import ScienceSection from "@/components/iv/ScienceSection";
import { IMMUNITY_SCIENCE } from "@/lib/scienceContent";
```

- [ ] **Step 2: Insert the science section**

Find the `{/* ── Benefits ── */}` section and the `{/* ── Who Is It For ── */}` section. Insert the science section between them:

```tsx
        {/* ── The Science ── */}
        <ScienceSection data={IMMUNITY_SCIENCE} />
```

- [ ] **Step 3: Verify build**

Run: `npx next build`  
Expected: Build succeeds. Visit `/iv/immunity` to see the science section.

---

### Task 7: Add Science Section to Beauty Landing Page

**Files:**
- Modify: `src/app/iv/beauty/BeautyLanding.tsx`

- [ ] **Step 1: Add imports**

```typescript
import ScienceSection from "@/components/iv/ScienceSection";
import { BEAUTY_SCIENCE } from "@/lib/scienceContent";
```

- [ ] **Step 2: Insert between Benefits and Who Is It For**

```tsx
        {/* ── The Science ── */}
        <ScienceSection data={BEAUTY_SCIENCE} />
```

- [ ] **Step 3: Verify build**

Run: `npx next build`

---

### Task 8: Add Science Section to NAD+ Landing Page

**Files:**
- Modify: `src/app/iv/nad/NADLanding.tsx`

- [ ] **Step 1: Add imports**

```typescript
import ScienceSection from "@/components/iv/ScienceSection";
import { NAD_SCIENCE } from "@/lib/scienceContent";
```

- [ ] **Step 2: Insert between Benefits and Who Is It For**

```tsx
        {/* ── The Science ── */}
        <ScienceSection data={NAD_SCIENCE} />
```

- [ ] **Step 3: Verify build**

Run: `npx next build`

---

### Task 9: Add Science Section to IV Therapy Landing Page

**Files:**
- Modify: `src/app/iv/therapy/IVTherapyLanding.tsx`

- [ ] **Step 1: Add imports**

```typescript
import ScienceSection from "@/components/iv/ScienceSection";
import { COMPOSITE_SCIENCE } from "@/lib/scienceContent";
```

- [ ] **Step 2: Insert after the protocols section or before FAQ**

```tsx
        {/* ── The Science ── */}
        <ScienceSection data={COMPOSITE_SCIENCE} />
```

- [ ] **Step 3: Verify build**

Run: `npx next build`

---

### Task 10: Update Report Page for Lens Results

**Files:**
- Modify: `src/app/report/page.tsx`
- Modify: `src/components/report/ScoreHero.tsx`
- Modify: `src/components/report/DimensionBars.tsx`

- [ ] **Step 1: Pass lens data from report page**

In `src/app/report/page.tsx`, add state for lens data. After line 56 (`const [deepDives, ...`):

```typescript
  const [lensType, setLensType] = useState<string | null>(null);
  const [lensResult, setLensResult] = useState<any>(null);
```

In the `useEffect` that parses sessionStorage (around line 206), after parsing `rec`, add:

```typescript
      // Detect lens quiz results
      if (parsed.lensType && parsed.lensResult) {
        setLensType(parsed.lensType);
        setLensResult(parsed.lensResult);
      }
```

- [ ] **Step 2: Pass lens props to ScoreHero**

Find where `<ScoreHero` is rendered (in the "complete" phase). Add lens props:

```tsx
          <ScoreHero
            wellnessScore={wellnessScore}
            biologicalAge={biologicalAge}
            chronologicalAge={chronologicalAge}
            verdict={reportData?.verdict ?? ""}
            scoreLabel={
              wellnessScore >= 90 ? "Optimal" :
              wellnessScore >= 80 ? "Strong" :
              wellnessScore >= 70 ? "Average" :
              wellnessScore >= 60 ? "Below Average" : "Needs Attention"
            }
            lensLabel={lensResult?.lensLabel ?? null}
            scienceExplanation={lensResult?.scienceExplanation ?? null}
          />
```

- [ ] **Step 3: Update ScoreHero for lens-specific rendering**

In `src/components/report/ScoreHero.tsx`, update the interface and component:

```typescript
interface ScoreHeroProps {
  wellnessScore: number;
  biologicalAge: number;
  chronologicalAge: number;
  verdict: string;
  scoreLabel: string;
  lensLabel?: string | null;
  scienceExplanation?: string | null;
}
```

Update the function signature to accept the new props:

```typescript
export default function ScoreHero({
  wellnessScore,
  biologicalAge,
  chronologicalAge,
  verdict,
  scoreLabel,
  lensLabel,
  scienceExplanation,
}: ScoreHeroProps) {
```

After the biological age comparison section (the "Your real age" / "Your body age" cards), add a lens-specific callout. Find the section that shows the gap badge and add after it:

```tsx
        {lensLabel && (
          <div className="mt-6 rounded-xl border border-gold/20 bg-gold/5 p-4 text-center">
            <p className="text-sm font-medium text-gold">{lensLabel} Assessment</p>
            {scienceExplanation && (
              <p className="mt-1 text-xs text-white/50">{scienceExplanation}</p>
            )}
          </div>
        )}
```

- [ ] **Step 4: Pass lens data to DimensionBars**

In `src/app/report/page.tsx`, find where `<DimensionBars` is rendered. Add a `lensType` prop:

```tsx
          <DimensionBars
            dimensions={dimensions}
            lensType={lensType}
            // ... existing props
          />
```

- [ ] **Step 5: Update DimensionBars for lens sub-scores**

In `src/components/report/DimensionBars.tsx`, update the props interface to accept `lensType`:

```typescript
interface DimensionBarsProps {
  dimensions: DimensionScore[];
  lensType?: string | null;
  // ... existing props
}
```

When `lensType` is set, change the section heading from "Wellness Dimensions" to the lens-specific label. Find the section heading in the component and wrap it:

```tsx
        <h2 className="text-xl font-bold text-white">
          {lensType ? "Assessment Breakdown" : "Your 8 Wellness Dimensions"}
        </h2>
```

- [ ] **Step 6: Add disclaimer for lens reports**

In `src/app/report/page.tsx`, after the DimensionBars section, add a disclaimer when in lens mode:

```tsx
          {lensType && (
            <div className="mx-auto max-w-3xl rounded-xl border border-white/10 bg-white/5 p-4 text-center text-xs text-white/40">
              This assessment evaluates lifestyle and symptom patterns that peer-reviewed research
              has linked to biological aging. It is an indicative wellness assessment, not a clinical
              measurement. For precise assessment, consult your healthcare provider.
            </div>
          )}
```

- [ ] **Step 7: Verify build**

Run: `npx next build`  
Expected: Build succeeds. Report now renders lens-specific data when entering from a lens quiz.

---

### Task 11: Build Verification & Smoke Test

- [ ] **Step 1: Full build**

Run: `npx next build`  
Expected: Build succeeds with 0 errors.

- [ ] **Step 2: Start dev server and smoke test**

Run: `npx next dev`

Test each lens quiz:
1. Navigate to `/iv/immunity` → scroll to ScanFlow → complete the 8 immunity questions → verify lens-specific report
2. Navigate to `/iv/beauty` → scroll to ScanFlow → verify Fitzpatrick question appears first → complete 9 questions → verify skin age report
3. Navigate to `/iv/nad` → complete 8 cellular questions → verify cellular age report
4. Navigate to `/iv/therapy` → complete 12 composite questions → verify composite report with 3 sub-ages

Test science sections:
5. On each landing page, scroll to verify the science section renders between Benefits and Who Is It For
6. Verify 4 cards per page, gold icons, citations visible
7. Verify dark glassmorphic styling matches the pricing section aesthetic

Test backward compatibility:
8. Navigate to `/quiz` → complete the generic 9-question quiz → verify existing report works unchanged
9. If other goal slugs exist (energy-vitality, etc.), verify they still use the old goal-mode path

- [ ] **Step 3: Check mobile responsiveness**

Resize browser to 375px width. Verify:
- Science cards stack to single column
- Quiz questions render with adequate touch targets (44px+ height)
- Report lens callout doesn't overflow

---

## Summary

| Task | Files | Description |
|------|-------|-------------|
| 1 | types.ts | Add QuizLens, LensQuestion, LensResult, LensSubScore types |
| 2 | quizLenses.ts | 24 immunity + 9 skin + 8 cellular + 12 composite questions with weights |
| 3 | lensScoring.ts | Per-lens scoring engine with Fitzpatrick modifier |
| 4 | ScanFlow.tsx | Lens detection, sequence builder, scoring branch |
| 5 | scienceContent.ts, ScienceSection.tsx, globals.css | Science card data + reusable component |
| 6 | ImmunityLanding.tsx | Add science section |
| 7 | BeautyLanding.tsx | Add science section |
| 8 | NADLanding.tsx | Add science section |
| 9 | IVTherapyLanding.tsx | Add science section |
| 10 | report/page.tsx, ScoreHero.tsx, DimensionBars.tsx | Lens-aware report rendering |
| 11 | — | Build + smoke test |
