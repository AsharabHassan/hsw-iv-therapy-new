import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { buildWebhookPayload } from "@/lib/webhookPayload";

/**
 * Returns the correct GHL webhook URL for the given form_source.
 * Each page has its own dedicated webhook so you can build
 * separate GHL automations per traffic source.
 */
function getWebhookUrl(formSource: string): string | null {
  switch (formSource) {
    case "iv-therapy":
      return process.env.GHL_WEBHOOK_URL_IV_THERAPY ?? null;
    case "iv-beauty":
      return process.env.GHL_WEBHOOK_URL_IV_BEAUTY ?? null;
    case "iv-immunity":
      return process.env.GHL_WEBHOOK_URL_IV_IMMUNITY ?? null;
    case "iv-nad":
      return process.env.GHL_WEBHOOK_URL_IV_NAD ?? null;
    case "quiz-general":
      return process.env.GHL_WEBHOOK_URL_QUIZ_GENERAL ?? null;
    default:
      // Fallback: try quiz-general if an unknown source is sent
      return process.env.GHL_WEBHOOK_URL_QUIZ_GENERAL ?? null;
  }
}

async function sendWebhook(
  url: string,
  payload: Record<string, unknown>,
  attempt = 1,
): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`Webhook returned ${res.status}`);
    return true;
  } catch (error) {
    console.error(`Webhook attempt ${attempt} failed (source: ${payload.form_source}):`, error);
    if (attempt < 3) {
      await new Promise((r) => setTimeout(r, Math.pow(2, attempt) * 1000));
      return sendWebhook(url, payload, attempt + 1);
    }
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const formSource: string = body.form_source ?? body.source ?? "quiz-general";

    // Pick the correct webhook URL for this page
    const webhookUrl = getWebhookUrl(formSource);

    if (!webhookUrl || webhookUrl.startsWith("PASTE_")) {
      console.warn(
        `GHL webhook URL not configured for form_source="${formSource}" — skipping webhook`,
      );
      // Still return success to the client so the user flow isn't interrupted
      return NextResponse.json({ queued: false, reason: "webhook_not_configured" });
    }

    // Unique event ID for deduplication between browser pixel & CAPI
    const eventId = randomUUID();

    // Server-side client info for Meta CAPI
    const clientIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
    const userAgent = req.headers.get("user-agent") ?? "";

    // Build the fully-flat, GHL-mappable payload
    const flatPayload = buildWebhookPayload(
      {
        lead:                 body.lead,
        questionsWithAnswers: body.questionsWithAnswers,
        wellnessScore:        body.wellnessScore,
        biologicalAge:        body.biologicalAge,
        chronologicalAge:     body.chronologicalAge,
        dimensions:           body.dimensions,
        treatments:           body.treatments,
        lensType:             body.lensType,
        lensSlug:             body.goalSlug,
        lensLabel:            body.goalTitle,
        fbc:                  body.fbc,
        fbp:                  body.fbp,
        page_url:             body.page_url,
        form_source:          formSource,
        clientIp,
        userAgent,
      },
      eventId,
    );

    // Fire-and-forget to the page-specific webhook — don't block the response
    sendWebhook(webhookUrl, flatPayload).catch((err) =>
      console.error(`Webhook ultimately failed for form_source="${formSource}":`, err),
    );

    console.log(`✓ Webhook queued → form_source="${formSource}" → ${webhookUrl.substring(0, 60)}...`);

    return NextResponse.json({ queued: true, event_id: eventId, form_source: formSource });
  } catch (error) {
    console.error("Webhook route error:", error);
    return NextResponse.json({ queued: false }, { status: 500 });
  }
}
