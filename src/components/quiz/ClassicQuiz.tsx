"use client";

import { useCallback, useEffect, useRef, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronRight, ArrowLeft, Zap, Brain, Clock, Shield, Droplets,
  Sparkles, Activity, Target, Lock,
} from "lucide-react";
import { FIXED_QUESTIONS } from "@/lib/questions";
import type { QuizAnswer, LeadData, Question } from "@/lib/types";
import {
  calculateDimensionScores,
  calculateWellnessScore,
  calculateBiologicalAge,
  calculateImprovementScore,
  synthesizeGoalDimensions,
} from "@/lib/scoring";
import { recommendTreatments, recommendForGoal } from "@/lib/treatments";
import { PixelEvents, getMetaCookies } from "@/lib/pixel";
import { getGoalBySlug, type GoalData, type QuizQuestion as GoalQuizQuestion } from "@/lib/goalData";

// Generic 9-question curated sequence — covers all wellness dimensions
const GENERIC_SEQUENCE: Question[] = [
  FIXED_QUESTIONS.find((q) => q.id === "q1")!,
  FIXED_QUESTIONS.find((q) => q.id === "q3")!,
  FIXED_QUESTIONS.find((q) => q.id === "q4")!,
  {
    id: "q5",
    phase: 2,
    text: "How would you describe your sleep?",
    subtext: "Think about a typical week",
    type: "single",
    options: [
      { label: "Terrible — under 6 hours, wake frequently", score: 0 },
      { label: "Poor — light, restless, not refreshing", score: 1 },
      { label: "Okay — 6-7 hours, some disruptions", score: 2 },
      { label: "Good — 7-8 hours, mostly solid", score: 3 },
      { label: "Great — wake refreshed and energised", score: 4 },
    ],
  },
  FIXED_QUESTIONS.find((q) => q.id === "q7")!,
  FIXED_QUESTIONS.find((q) => q.id === "q8")!,
  FIXED_QUESTIONS.find((q) => q.id === "q9")!,
  FIXED_QUESTIONS.find((q) => q.id === "q10")!,
  FIXED_QUESTIONS.find((q) => q.id === "q16")!,
];

// Goal quizzes use {label, points} where 0=best, 4=worst.
// Invert to {label, score} where 0=worst, 4=best for the shared UI.
function goalQuestionToQuestion(gq: GoalQuizQuestion): Question {
  return {
    id: gq.id,
    phase: 2,
    text: gq.question,
    type: "single",
    options: gq.options.map((o) => ({ label: o.label, score: 4 - o.points })),
  };
}

function buildGoalSequence(goal: GoalData): Question[] {
  return [
    FIXED_QUESTIONS.find((q) => q.id === "q1")!,
    ...goal.quizQuestions.map(goalQuestionToQuestion),
    FIXED_QUESTIONS.find((q) => q.id === "q16")!,
  ];
}

type Phase = "quiz" | "lead" | "processing";

interface ClassicQuizProps {
  goalSlug: string | null;
}

export default function ClassicQuiz({ goalSlug }: ClassicQuizProps) {
  const router = useRouter();
  const goal = useMemo(() => (goalSlug ? getGoalBySlug(goalSlug) ?? null : null), [goalSlug]);
  const sequence = useMemo(() => (goal ? buildGoalSequence(goal) : GENERIC_SEQUENCE), [goal]);

  const [phase, setPhase] = useState<Phase>("quiz");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Map<string, QuizAnswer>>(new Map());
  const [multi, setMulti] = useState<string[]>([]);
  const [numeric, setNumeric] = useState("");
  const [lead, setLead] = useState<LeadData>({ firstName: "", email: "", phone: "" });
  const firedStart = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!firedStart.current) {
      PixelEvents.startQuiz();
      firedStart.current = true;
    }
    // Clear any stale quiz results from a prior session
    try {
      sessionStorage.removeItem("quizResults");
      sessionStorage.removeItem("deepDives");
    } catch { /* ignore */ }
  }, []);

  const question = sequence[index];
  const total = sequence.length;
  const progress = (index / total) * 100;

  useEffect(() => {
    if (question?.type === "numeric" && inputRef.current) {
      inputRef.current.focus();
    }
  }, [question]);

  const record = useCallback(
    (id: string, value: string | string[] | number, score: number) => {
      setAnswers((prev) => {
        const next = new Map(prev);
        next.set(id, { questionId: id, value, score });
        return next;
      });
      if (index < total - 1) {
        setIndex((i) => i + 1);
        setMulti([]);
        setNumeric("");
      } else {
        PixelEvents.quizComplete();
        setPhase("lead");
      }
    },
    [index, total],
  );

  const goBack = useCallback(() => {
    if (index > 0) {
      setIndex((i) => i - 1);
      setMulti([]);
      setNumeric("");
    }
  }, [index]);

  const submitLead = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!lead.firstName || !lead.email || !lead.phone) return;
      setPhase("processing");
      PixelEvents.lead();

      try {
        const answersArray = Array.from(answers.values());
        const ageAnswer = answers.get("q1");
        const chronologicalAge =
          typeof ageAnswer?.value === "number"
            ? ageAnswer.value
            : parseInt(String(ageAnswer?.value ?? "35"));

        let wellnessScore: number;
        let dimensions: ReturnType<typeof calculateDimensionScores>;
        let treatments: ReturnType<typeof recommendTreatments>;

        if (goal) {
          const goalIds = new Set(goal.quizQuestions.map((q) => q.id));
          const scoringAnswers = answersArray.filter((a) => goalIds.has(a.questionId));
          const points = scoringAnswers.map((a) => 4 - a.score);
          wellnessScore = calculateImprovementScore(points);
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

        const biologicalAge = calculateBiologicalAge(chronologicalAge, wellnessScore);

        const questionsWithAnswers = answersArray.map((a) => {
          const q = sequence.find((sq) => sq.id === a.questionId);
          return {
            questionId: a.questionId,
            questionText: q?.text ?? "",
            answer: a.value,
            score: a.score,
          };
        });

        const { fbc, fbp } = getMetaCookies();

        await fetch("/api/webhook", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lead,
            answers: answersArray,
            questionsWithAnswers,
            wellnessScore,
            biologicalAge,
            chronologicalAge,
            dimensions,
            treatments,
            source: goal ? `goal:${goal.slug}` : "scan-flow",
            goalSlug: goal?.slug ?? null,
            goalTitle: goal?.title ?? null,
            mode: goal ? "goal" : "generic",
            fbc,
            fbp,
            page_url: window.location.href,
          }),
        }).catch(() => {});

        const scoreLabel =
          wellnessScore >= 90 ? "Optimal"
          : wellnessScore >= 80 ? "Strong"
          : wellnessScore >= 70 ? "Average"
          : wellnessScore >= 60 ? "Below Average"
          : "Needs Attention";

        sessionStorage.setItem(
          "quizResults",
          JSON.stringify({
            lead,
            answers: answersArray,
            wellnessScore,
            biologicalAge,
            chronologicalAge,
            ageOffset: biologicalAge - chronologicalAge,
            dimensions,
            treatments,
            goalSlug: goal?.slug ?? null,
            goalTitle: goal?.title ?? null,
            mode: goal ? "goal" : "generic",
            scoreLabel,
          }),
        );

        router.push("/report");
      } catch (err) {
        console.error("Submission error:", err);
        setPhase("lead");
      }
    },
    [answers, lead, router, goal, sequence],
  );

  // ── PROCESSING ───────────────────────────────
  if (phase === "processing") {
    return (
      <div className="flex min-h-[var(--quiz-min-h,calc(100dvh-48px))] flex-col items-center justify-center px-6 py-8">
        <div className="w-full max-w-md animate-fade-in text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
          </div>
          <p className="font-heading text-base font-bold text-navy">
            Analyzing your answers...
          </p>
          <p className="mt-1.5 text-xs text-muted">Generating your report</p>
        </div>
      </div>
    );
  }

  // ── LEAD CAPTURE ─────────────────────────────
  if (phase === "lead") {
    return (
      <div className="flex min-h-[var(--quiz-min-h,calc(100dvh-48px))] flex-col items-center justify-center px-6 py-8">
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

          <form onSubmit={submitLead} className="space-y-3">
            <input
              type="text"
              placeholder="First name"
              value={lead.firstName}
              onChange={(e) => setLead((p) => ({ ...p, firstName: e.target.value }))}
              required
              autoFocus
              className="w-full rounded-xl border border-border bg-white px-4 py-3.5 text-sm text-navy placeholder:text-muted/50 outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all"
            />
            <input
              type="email"
              placeholder="Email address"
              value={lead.email}
              onChange={(e) => setLead((p) => ({ ...p, email: e.target.value }))}
              required
              className="w-full rounded-xl border border-border bg-white px-4 py-3.5 text-sm text-navy placeholder:text-muted/50 outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all"
            />
            <input
              type="tel"
              placeholder="Phone number"
              value={lead.phone}
              onChange={(e) => setLead((p) => ({ ...p, phone: e.target.value }))}
              required
              className="w-full rounded-xl border border-border bg-white px-4 py-3.5 text-sm text-navy placeholder:text-muted/50 outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all"
            />
            <button
              type="submit"
              disabled={!lead.firstName || !lead.email || !lead.phone}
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

  // ── QUIZ QUESTIONS ───────────────────────────
  if (!question) return null;

  return (
    <div className="flex min-h-[var(--quiz-min-h,calc(100dvh-48px))] flex-col px-5 py-6">
      {/* Top bar */}
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={goBack}
          disabled={index === 0}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-all hover:border-gold hover:text-navy disabled:opacity-0"
          aria-label="Go back"
        >
          <ArrowLeft size={14} />
        </button>
        <div className="flex-1 h-1.5 overflow-hidden rounded-full bg-border-light">
          <div
            className="h-full rounded-full bg-gradient-to-r from-gold-dark to-gold-light transition-all duration-500 ease-out"
            style={{ width: `${Math.max(progress, 2)}%` }}
          />
        </div>
        <span className="text-[10px] text-muted tabular-nums shrink-0">
          {index + 1}/{total}
        </span>
      </div>

      {/* Question */}
      <div className="flex flex-1 flex-col justify-center" key={index} style={{ animation: "fade-in 0.25s ease-out" }}>
        <h2 className="font-heading text-2xl font-bold text-navy leading-tight mb-2">
          {question.text}
        </h2>
        {question.subtext ? (
          <p className="text-sm text-muted mb-6">{question.subtext}</p>
        ) : (
          <div className="mb-6" />
        )}

        {question.type === "numeric" && (
          <div className="space-y-4">
            <input
              ref={inputRef}
              type="number"
              value={numeric}
              onChange={(e) => setNumeric(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && numeric) {
                  const v = parseInt(numeric);
                  if (v >= (question.min ?? 0) && v <= (question.max ?? 999)) {
                    record(question.id, v, 0);
                  }
                }
              }}
              placeholder="Enter a number"
              min={question.min}
              max={question.max}
              className="w-full rounded-xl border border-border bg-bg px-5 py-4 font-heading text-2xl font-bold text-navy text-center outline-none focus:border-gold transition-colors placeholder:text-muted/50"
            />
            <button
              onClick={() => {
                if (!numeric) return;
                const v = parseInt(numeric);
                if (v >= (question.min ?? 0) && v <= (question.max ?? 999)) {
                  record(question.id, v, 0);
                }
              }}
              disabled={!numeric}
              className="gold-gradient w-full rounded-xl px-6 py-3.5 font-heading text-sm font-bold text-white disabled:opacity-30 transition-opacity"
            >
              Continue →
            </button>
          </div>
        )}

        {(question.type === "single" || question.type === "scale") && (
          <div className="space-y-2.5">
            {question.options?.map((opt) => (
              <button
                key={opt.label}
                onClick={() => record(question.id, opt.label, opt.score)}
                className="group w-full text-left rounded-xl border border-border bg-white px-5 py-4 transition-all duration-200 hover:border-gold hover:bg-[rgba(212,168,83,0.04)] active:scale-[0.98]"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[15px] font-medium text-navy">{opt.label}</span>
                    {opt.description && (
                      <p className="text-[12px] text-muted mt-0.5">{opt.description}</p>
                    )}
                  </div>
                  <ChevronRight size={16} className="text-muted/50 group-hover:text-gold transition-colors shrink-0" />
                </div>
              </button>
            ))}
          </div>
        )}

        {question.type === "multi" && (
          <div className="space-y-2.5">
            {question.options?.map((opt) => {
              const selected = multi.includes(opt.label);
              return (
                <button
                  key={opt.label}
                  onClick={() => {
                    if (opt.label === "None of the above") {
                      setMulti(["None of the above"]);
                      return;
                    }
                    setMulti((prev) => {
                      const filtered = prev.filter((l) => l !== "None of the above");
                      return filtered.includes(opt.label)
                        ? filtered.filter((l) => l !== opt.label)
                        : [...filtered, opt.label];
                    });
                  }}
                  className={`w-full text-left rounded-xl border px-5 py-4 transition-all duration-200 active:scale-[0.98] ${
                    selected ? "border-gold bg-[rgba(212,168,83,0.08)]" : "border-border bg-white hover:border-gold"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-all ${
                      selected ? "border-gold bg-gold" : "border-border bg-white"
                    }`}>
                      {selected && (
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M3 6L5.5 8.5L9.5 4" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                    <span className="text-[15px] font-medium text-navy">{opt.label}</span>
                  </div>
                </button>
              );
            })}
            {multi.length > 0 && (
              <button
                onClick={() => {
                  const score = multi.includes("None of the above")
                    ? 4
                    : Math.max(0, 4 - multi.length);
                  record(question.id, multi, score);
                }}
                className="gold-gradient w-full mt-3 rounded-xl px-6 py-3.5 font-heading text-sm font-bold text-white animate-fade-in"
              >
                Continue with {multi.length} selected →
              </button>
            )}
          </div>
        )}

        {question.type === "image-cards" && (
          <div className="grid grid-cols-2 gap-2.5">
            {question.options?.map((opt) => (
              <button
                key={opt.label}
                onClick={() => record(question.id, opt.label, opt.score)}
                className="flex flex-col items-center gap-2 rounded-xl border border-border bg-white px-3 py-5 transition-all duration-200 hover:border-gold hover:bg-[rgba(212,168,83,0.04)] active:scale-[0.97]"
              >
                <span className="text-xl flex items-center justify-center">
                  {opt.icon === "zap" && <Zap size={22} strokeWidth={1.5} className="text-gold" />}
                  {opt.icon === "brain" && <Brain size={22} strokeWidth={1.5} className="text-gold" />}
                  {opt.icon === "clock" && <Clock size={22} strokeWidth={1.5} className="text-gold" />}
                  {opt.icon === "shield" && <Shield size={22} strokeWidth={1.5} className="text-gold" />}
                  {opt.icon === "droplets" && <Droplets size={22} strokeWidth={1.5} className="text-gold" />}
                  {opt.icon === "sparkles" && <Sparkles size={22} strokeWidth={1.5} className="text-gold" />}
                  {opt.icon === "activity" && <Activity size={22} strokeWidth={1.5} className="text-gold" />}
                  {opt.icon === "target" && <Target size={22} strokeWidth={1.5} className="text-gold" />}
                </span>
                <span className="text-sm font-semibold text-navy">{opt.label}</span>
                {opt.description && (
                  <span className="text-[11px] text-muted text-center">{opt.description}</span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
