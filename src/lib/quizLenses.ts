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
