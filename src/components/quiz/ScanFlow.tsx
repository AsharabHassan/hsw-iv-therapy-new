"use client";

import { useSearchParams } from "next/navigation";
import { LENS_SLUGS } from "@/lib/quizLenses";
import CinematicLensFlow from "./CinematicLensFlow";
import ClassicQuiz from "./ClassicQuiz";
import GoalRouter from "./GoalRouter";

/**
 * Top-level quiz dispatcher.
 *
 * Routes into one of three flows based on the goal slug:
 * - Lens quizzes (`immunity-iv`, `beauty-iv`, `nad-iv`, `iv-therapy-general`)
 *   → CinematicLensFlow: 9-stage cinematic biological scan experience
 * - Specific non-lens goal slugs (e.g., `energy-vitality` via goalData)
 *   → ClassicQuiz: simple light-themed question stepper
 * - No goal slug (e.g., generic `/quiz` visit or `/iv/therapy`)
 *   → GoalRouter: user picks their focus, then routes into the matching lens flow
 *
 * Each flow owns its own state, scoring, and sessionStorage payload.
 * This file only decides which flow to render.
 *
 * @param pageSource  Identifies the originating page for per-page GHL webhook
 *                    tagging. Stamped on every submission as `form_source`.
 */
export default function ScanFlow({
  initialGoalSlug,
  pageSource,
}: {
  initialGoalSlug?: string;
  pageSource?: string;
} = {}) {
  const searchParams = useSearchParams();
  const goalSlug = initialGoalSlug ?? searchParams.get("goal");

  if (goalSlug && LENS_SLUGS.includes(goalSlug)) {
    return <CinematicLensFlow lensSlug={goalSlug} pageSource={pageSource} />;
  }

  if (goalSlug) {
    return <ClassicQuiz goalSlug={goalSlug} />;
  }

  return <GoalRouter pageSource={pageSource} />;
}
