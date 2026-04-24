import { createHash } from "crypto";

/** SHA-256 hash helper for Meta CAPI user data */
function sha256(value: string): string {
  return createHash("sha256").update(value.trim().toLowerCase()).digest("hex");
}

/** Converts a dimension name to a GHL-friendly snake_case key. e.g. "Sleep Quality" → "dim_sleep_quality" */
function dimKey(name: string): string {
  return "dim_" + name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/_+$/, "");
}

export type PageSource =
  | "iv-therapy"
  | "iv-beauty"
  | "iv-immunity"
  | "iv-nad"
  | "quiz-general";

/** Human-readable title for each page source */
const PAGE_TITLES: Record<PageSource, string> = {
  "iv-therapy":  "IV Therapy — Harley Street & Glasgow",
  "iv-beauty":   "Beauty IV / Skin Glow Drip",
  "iv-immunity": "Immunity IV Drip",
  "iv-nad":      "Advanced NAD+ IV Drip",
  "quiz-general":"Biological Age Scan",
};

export interface WebhookInput {
  lead:                 { firstName: string; email: string; phone: string };
  questionsWithAnswers: Array<{ questionId: string; questionText: string; answer: unknown; score: number }>;
  wellnessScore:        number;
  biologicalAge:        number;
  chronologicalAge:     number;
  dimensions:           Array<{ name: string; score: number; label: string }>;
  treatments?:          { primary?: { name: string; price: number }; supporting?: Array<{ name: string; price: number }> };
  lensType?:            string;
  lensSlug?:            string;
  lensLabel?:           string;
  fbc?:                 string;
  fbp?:                 string;
  page_url?:            string;
  /** The unique identifier for the originating page — used as the GHL custom field `form_source` */
  form_source:          PageSource | string;
  /** Server-side request headers for Meta CAPI */
  clientIp?:            string;
  userAgent?:           string;
}

/**
 * Builds a fully-flat, GHL-mappable payload from quiz submission data.
 *
 * Every key in the returned object can be mapped 1-to-1 to a GHL Custom Field.
 * The `form_source` key identifies which page sent the lead — use it to trigger
 * separate GHL workflows per page.
 */
export function buildWebhookPayload(
  input: WebhookInput,
  eventId: string,
): Record<string, string | number> {
  const {
    lead, questionsWithAnswers, wellnessScore, biologicalAge, chronologicalAge,
    dimensions, treatments, lensType, lensSlug, lensLabel,
    fbc, fbp, page_url, form_source, clientIp, userAgent,
  } = input;

  const eventTime = Math.floor(Date.now() / 1000);

  // ── Score label ──
  const scoreLabel =
    wellnessScore >= 90 ? "Optimal"
    : wellnessScore >= 80 ? "Strong"
    : wellnessScore >= 70 ? "Average"
    : wellnessScore >= 60 ? "Below Average"
    : "Needs Attention";

  // ── Flatten dimensions → dim_*_score / dim_*_label ──
  const dimensionFields: Record<string, string | number> = {};
  for (const d of dimensions ?? []) {
    const key = dimKey(d.name);
    dimensionFields[`${key}_score`] = d.score;
    dimensionFields[`${key}_label`] = d.label;
  }

  // ── Flatten treatments ──
  const primaryTreatment   = treatments?.primary;
  const supportingTreatments = treatments?.supporting ?? [];

  // ── Flatten Q&A → q1_question / q1_answer … ──
  const qaFields: Record<string, string | number> = {};
  for (const qa of questionsWithAnswers ?? []) {
    const qId = qa.questionId ?? "";
    if (!qId) continue;
    const answer = Array.isArray(qa.answer) ? qa.answer.join(", ") : String(qa.answer ?? "");
    qaFields[`${qId}_question`] = qa.questionText ?? "";
    qaFields[`${qId}_answer`]   = answer;
  }

  // ── Preferred location (q16) ──
  const locationAnswer = (questionsWithAnswers ?? []).find(
    (qa) => qa.questionId === "q16",
  )?.answer;
  const preferredLocation =
    Array.isArray(locationAnswer) ? locationAnswer.join(", ") : String(locationAnswer ?? "");

  // ── Page title ──
  const pageTitle = PAGE_TITLES[form_source as PageSource] ?? form_source;

  return {
    // ── Identity ──
    firstName:  lead?.firstName ?? "",
    email:      lead?.email ?? "",
    phone:      lead?.phone ?? "",

    // ── Page / source identification ──
    form_source,          // e.g. "iv-beauty" — use to trigger per-page GHL workflows
    page_url:   page_url ?? "",
    page_title: pageTitle,
    submitted_at: new Date().toISOString(),

    // ── Lens / goal context ──
    lens_type:  lensType  ?? "",
    lens_goal:  lensSlug  ?? "",
    lens_label: lensLabel ?? "",

    // ── Bio-age results ──
    chronological_age: chronologicalAge ?? 0,
    biological_age:    biologicalAge ?? 0,
    age_gap:           (biologicalAge ?? 0) - (chronologicalAge ?? 0),
    wellness_score:    wellnessScore ?? 0,
    score_label:       scoreLabel,

    // ── Preferred clinic ──
    preferred_location: preferredLocation,

    // ── Treatment recommendations ──
    primary_treatment:          primaryTreatment?.name  ?? "",
    primary_treatment_price:    primaryTreatment?.price ?? 0,
    supporting_treatment_1:       supportingTreatments[0]?.name  ?? "",
    supporting_treatment_1_price: supportingTreatments[0]?.price ?? 0,
    supporting_treatment_2:       supportingTreatments[1]?.name  ?? "",
    supporting_treatment_2_price: supportingTreatments[1]?.price ?? 0,

    // ── Flattened Q&A (q1_question, q1_answer … q16_question, q16_answer) ──
    ...qaFields,

    // ── Flattened dimension scores ──
    // e.g. dim_sleep_quality_score, dim_sleep_quality_label
    ...dimensionFields,

    // ── Meta / Facebook CAPI ──
    meta_pixel_id:          "779250835012098",
    meta_event_name:        "Lead",
    meta_event_id:          eventId,
    meta_event_time:        eventTime,
    meta_event_source_url:  page_url ?? "",
    meta_action_source:     "website",
    meta_em:  lead?.email     ? sha256(lead.email)                          : "",
    meta_ph:  lead?.phone     ? sha256(lead.phone.replace(/\D/g, ""))       : "",
    meta_fn:  lead?.firstName ? sha256(lead.firstName)                      : "",
    meta_client_ip: clientIp  ?? "",
    meta_client_ua: userAgent ?? "",
    meta_fbc: fbc ?? "",
    meta_fbp: fbp ?? "",
  };
}
