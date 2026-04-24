"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ChevronRight, Lock } from "lucide-react";
import type { QuizAnswer, LeadData, Question, QuizLens } from "@/lib/types";
import { FIXED_QUESTIONS } from "@/lib/questions";
import {
  getLensForSlug,
  getLensLabel,
  getLensQuestions,
} from "@/lib/quizLenses";
import { calculateLensResult } from "@/lib/lensScoring";
import { recommendForGoal } from "@/lib/treatments";
import {
  getPhaseQuestions,
  getPhaseLabel,
  getPhaseFinding,
  getPhaseBiomarkers,
  getPhaseForQuestion,
  type FlowStage,
  type PhaseIndex,
  type QuizMode,
} from "@/lib/quizPhasing";
import { PixelEvents, getMetaCookies } from "@/lib/pixel";
import OpeningCeremony from "./flow/OpeningCeremony";
import PhaseBackground from "./flow/PhaseBackground";
import PhaseLabel from "./flow/PhaseLabel";
import ScanInterlude from "./flow/ScanInterlude";
import ReportTransition from "./flow/ReportTransition";

interface CinematicLensFlowProps {
  lensSlug: string;
  /** Which page embedded this quiz — stamped on the GHL webhook as `form_source` */
  pageSource?: string;
}

/**
 * Build the quiz sequence for a given lens, ordered so phase-1 questions come first,
 * then phase-2, then phase-3. q1 (age) stays at the start; q16 (location) at the end.
 */
function buildOrderedLensSequence(
  lensType: QuizLens,
  lensSlug: string,
): Question[] {
  const lensQuestions = getLensQuestions(lensType);
  const lensQs: Question[] = lensQuestions.map((lq) => ({
    id: lq.id,
    phase: 2 as const,
    text: lq.text,
    subtext: lq.subtext,
    type: lq.type,
    options: lq.options,
  }));

  const allIds = lensQs.map((q) => q.id);
  const byPhase: Question[][] = [[], [], []];
  for (const q of lensQs) {
    const p = getPhaseForQuestion(lensType, q.id, allIds);
    if (p !== null) {
      byPhase[p - 1].push(q);
    } else {
      // Safety: questions not in any phase go to phase 1
      byPhase[0].push(q);
    }
  }

  return [
    FIXED_QUESTIONS.find((q) => q.id === "q1")!,
    ...byPhase[0],
    ...byPhase[1],
    ...byPhase[2],
    FIXED_QUESTIONS.find((q) => q.id === "q16")!,
  ];
}

export default function CinematicLensFlow({ lensSlug, pageSource }: CinematicLensFlowProps) {
  const router = useRouter();

  const lensType = useMemo<QuizLens>(() => {
    const t = getLensForSlug(lensSlug);
    if (!t) throw new Error(`Unknown lens slug: ${lensSlug}`);
    return t;
  }, [lensSlug]);

  const sequence = useMemo(() => buildOrderedLensSequence(lensType, lensSlug), [lensType, lensSlug]);
  const allQuestionIds = useMemo(() => sequence.map((q) => q.id), [sequence]);

  const [stage, setStage] = useState<FlowStage>("opening");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Map<string, QuizAnswer>>(new Map());
  const [multi, setMulti] = useState<string[]>([]);
  const [numeric, setNumeric] = useState("");
  const [lead, setLead] = useState<LeadData>({ firstName: "", email: "", phone: "" });
  const firedStart = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!firedStart.current && stage !== "opening") {
      PixelEvents.startQuiz();
      firedStart.current = true;
    }
  }, [stage]);

  // Clear any stale quiz results from a prior session when this flow mounts.
  // Guarantees the /report page shows data from THIS run, not a previous one.
  useEffect(() => {
    try {
      sessionStorage.removeItem("quizResults");
      sessionStorage.removeItem("deepDives");
    } catch { /* ignore */ }
  }, []);

  const question = sequence[index];
  const currentPhase: PhaseIndex | null = question
    ? getPhaseForQuestion(lensType as QuizMode, question.id, allQuestionIds)
    : null;

  useEffect(() => {
    if (question?.type === "numeric" && inputRef.current) {
      inputRef.current.focus();
    }
  }, [question]);

  const totalCount = sequence.length;

  // Advance logic: records answer, handles phase-boundary interludes, triggers final scan at end
  const record = useCallback(
    (id: string, value: string | string[] | number, score: number) => {
      setAnswers((prev) => {
        const next = new Map(prev);
        next.set(id, { questionId: id, value, score });
        return next;
      });

      const nextIndex = index + 1;
      if (nextIndex >= totalCount) {
        PixelEvents.quizComplete();
        setStage("final-scan");
        return;
      }

      const nextQ = sequence[nextIndex];
      const curPhase = getPhaseForQuestion(lensType as QuizMode, id, allQuestionIds);
      const nextPhase = getPhaseForQuestion(lensType as QuizMode, nextQ.id, allQuestionIds);

      if (curPhase !== null && nextPhase !== null && nextPhase > curPhase) {
        const interludeStage: FlowStage = curPhase === 1 ? "interlude-1" : "interlude-2";
        setStage(interludeStage);
        setIndex(nextIndex);
        setMulti([]);
        setNumeric("");
        return;
      }

      setIndex(nextIndex);
      setMulti([]);
      setNumeric("");
    },
    [index, totalCount, sequence, lensType, allQuestionIds],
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
      setStage("generating");
      PixelEvents.lead();

      try {
        const answersArray = Array.from(answers.values());
        const ageAnswer = answers.get("q1");
        const chronologicalAge =
          typeof ageAnswer?.value === "number"
            ? ageAnswer.value
            : parseInt(String(ageAnswer?.value ?? "35"));

        // Score with the lens engine — SINGLE source of truth for biological age
        const lensResult = calculateLensResult(lensType, answers, chronologicalAge);

        // Derive wellness score from raw severity (0 = worst, 100 = best)
        const wellnessScore = Math.max(
          0,
          Math.min(100, Math.round((1 - lensResult.rawScore / 4) * 100)),
        );

        // Use lens's own biological age (chronological + ageOffset)
        const biologicalAge = lensResult.biologicalAge;

        // Build dimension cards from sub-scores — each sub-score is already 0-4 severity
        const dimensions = lensResult.subScores.map((ss) => ({
          name: ss.label,
          score: Math.max(0, Math.min(100, Math.round((1 - ss.score / ss.maxScore) * 100))),
          weight: 1 / lensResult.subScores.length,
          label:
            ss.status === "optimal" ? ("Optimal" as const)
            : ss.status === "good" ? ("Strong" as const)
            : ss.status === "moderate" ? ("Average" as const)
            : ss.status === "elevated" ? ("Below Average" as const)
            : ("Needs Attention" as const),
          icon: "activity",
        }));

        // Lens treatment comes from the goal's highlighted treatment list
        const treatments = recommendForGoal(lensSlug)!;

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
            // ── Page identification for GHL custom field mapping ──
            form_source: pageSource ?? "quiz-general",
            source: `lens:${lensType}`,
            goalSlug: lensSlug,
            goalTitle: getLensLabel(lensType),
            mode: "lens",
            lensType,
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
            goalSlug: lensSlug,
            goalTitle: getLensLabel(lensType),
            mode: "lens",
            lensType,
            lensResult,
            scoreLabel,
            form_source: pageSource ?? "quiz-general",
          }),
        );
      } catch (err) {
        console.error("Submission error:", err);
        setStage("lead-capture");
      }
    },
    [answers, lead, sequence, lensType, lensSlug],
  );

  // ── STAGE: Opening Ceremony ──────────────────
  if (stage === "opening") {
    return <OpeningCeremony onComplete={() => setStage("phase-1")} />;
  }

  // ── STAGE: Scan Interludes ───────────────────
  if (stage === "interlude-1" || stage === "interlude-2") {
    const phaseIndex: PhaseIndex = stage === "interlude-1" ? 1 : 2;
    const finding = getPhaseFinding(lensType as QuizMode, phaseIndex, answers, allQuestionIds);
    const biomarkers = getPhaseBiomarkers(lensType as QuizMode, phaseIndex, answers, allQuestionIds);
    const nextStage: FlowStage = stage === "interlude-1" ? "phase-2" : "phase-3";
    const targetPct = stage === "interlude-1" ? 35 : 68;

    return (
      <ScanInterlude
        variant="interlude"
        phase={phaseIndex}
        phaseLabel={getPhaseLabel(lensType as QuizMode, phaseIndex)}
        finding={finding}
        biomarkers={biomarkers}
        targetPct={targetPct}
        onComplete={() => setStage(nextStage)}
      />
    );
  }

  // ── STAGE: Final Scan ────────────────────────
  if (stage === "final-scan") {
    const finding = getPhaseFinding(lensType as QuizMode, 3, answers, allQuestionIds);
    const biomarkers = getPhaseBiomarkers(lensType as QuizMode, 3, answers, allQuestionIds);

    return (
      <ScanInterlude
        variant="final"
        phase={3}
        phaseLabel={getPhaseLabel(lensType as QuizMode, 3)}
        finding={finding}
        biomarkers={biomarkers}
        targetPct={100}
        onComplete={() => setStage("lead-capture")}
      />
    );
  }

  // ── STAGE: Generating Report ─────────────────
  if (stage === "generating") {
    return <ReportTransition onComplete={() => router.push("/report")} />;
  }

  // ── STAGE: Lead Capture ──────────────────────
  if (stage === "lead-capture") {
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
            Your {getLensLabel(lensType)} scan is ready
          </h2>
          <p className="text-center text-sm text-white/50 mb-7">
            Where should we send your{" "}
            <span className="text-gold font-medium">Longevity Report</span>?
          </p>

          <form onSubmit={submitLead} className="space-y-3">
            <input
              type="text"
              placeholder="First name"
              value={lead.firstName}
              onChange={(e) => setLead((p) => ({ ...p, firstName: e.target.value }))}
              required
              autoFocus
              className="w-full rounded-xl border border-white/15 bg-white/5 backdrop-blur-sm px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-gold/60 focus:bg-white/10 focus:ring-1 focus:ring-gold/20 transition-all"
            />
            <input
              type="email"
              placeholder="Email address"
              value={lead.email}
              onChange={(e) => setLead((p) => ({ ...p, email: e.target.value }))}
              required
              className="w-full rounded-xl border border-white/15 bg-white/5 backdrop-blur-sm px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-gold/60 focus:bg-white/10 focus:ring-1 focus:ring-gold/20 transition-all"
            />
            <input
              type="tel"
              placeholder="Phone number"
              value={lead.phone}
              onChange={(e) => setLead((p) => ({ ...p, phone: e.target.value }))}
              required
              className="w-full rounded-xl border border-white/15 bg-white/5 backdrop-blur-sm px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-gold/60 focus:bg-white/10 focus:ring-1 focus:ring-gold/20 transition-all"
            />
            <button
              type="submit"
              disabled={!lead.firstName || !lead.email || !lead.phone}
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

  // ── STAGE: Quiz Questions (phase-1, phase-2, phase-3) ────────
  if (!question) return null;

  const phaseIdx: PhaseIndex = currentPhase ?? 1;
  const progress = (index / totalCount) * 100;

  return (
    <div className="relative flex min-h-[var(--quiz-min-h,calc(100dvh-48px))] flex-col px-5 py-6">
      <PhaseBackground phase={phaseIdx} />
      <PhaseLabel phase={phaseIdx} label={getPhaseLabel(lensType as QuizMode, phaseIdx)} />

      <div className="relative z-[5] flex flex-1 flex-col pt-14">
        {/* Progress bar */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={goBack}
            disabled={index === 0}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/60 transition-all hover:border-gold hover:text-white disabled:opacity-0"
            aria-label="Go back"
          >
            <ArrowLeft size={14} />
          </button>
          <div className="flex-1 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold-dark to-gold-light transition-all duration-500 ease-out"
              style={{ width: `${Math.max(progress, 2)}%` }}
            />
          </div>
          <span className="text-[10px] text-white/50 tabular-nums shrink-0">
            {index + 1}/{totalCount}
          </span>
        </div>

        {/* Question */}
        <div className="flex flex-1 flex-col justify-center" key={index} style={{ animation: "fade-in 0.25s ease-out" }}>
          <h2 className="font-heading text-2xl font-bold text-white leading-tight mb-2">
            {question.text}
          </h2>
          {question.subtext ? (
            <p className="text-sm text-white/50 mb-6">{question.subtext}</p>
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
                className="w-full rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-4 font-heading text-2xl font-bold text-white text-center outline-none focus:border-gold/60 transition-colors placeholder:text-white/30"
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
                  className="group w-full text-left rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-4 transition-all duration-200 hover:border-gold/40 hover:bg-white/10 active:scale-[0.98]"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[15px] font-medium text-white">{opt.label}</span>
                      {opt.description && (
                        <p className="text-[12px] text-white/50 mt-0.5">{opt.description}</p>
                      )}
                    </div>
                    <ChevronRight size={16} className="text-white/40 group-hover:text-gold transition-colors shrink-0" />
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
                    className={`w-full text-left rounded-xl border backdrop-blur-sm px-5 py-4 transition-all duration-200 active:scale-[0.98] ${
                      selected ? "border-gold/60 bg-gold/10" : "border-white/10 bg-white/5 hover:border-gold/40"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-all ${
                        selected ? "border-gold bg-gold" : "border-white/30 bg-white/10"
                      }`}>
                        {selected && (
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M3 6L5.5 8.5L9.5 4" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </div>
                      <span className="text-[15px] font-medium text-white">{opt.label}</span>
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
        </div>
      </div>
    </div>
  );
}
