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

  // Sub-scores use rawScore (0-4 severity) so downstream dimension bars render correctly.
  // The visible age offset is still available via the ageOffset field on each child result.
  const subScores: LensSubScore[] = [
    {
      label: "Immune Age",
      questionId: "_immune",
      score: Math.min(Math.round(immuneResult.rawScore), 4),
      maxScore: 4,
      status: getSubScoreStatus(immuneResult.rawScore, 4),
    },
    {
      label: "Skin Age",
      questionId: "_skin",
      score: Math.min(Math.round(skinResult.rawScore), 4),
      maxScore: 4,
      status: getSubScoreStatus(skinResult.rawScore, 4),
    },
    {
      label: "Cellular Age",
      questionId: "_cellular",
      score: Math.min(Math.round(cellularResult.rawScore), 4),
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
