# IV Pages — Biological Age Restructure

**Date:** 2026-04-22
**Scope:** Content and CTA restructure of the four IV drip landing pages so that the biological age scan becomes the primary value-hook and call-to-action, while each page remains credible and ad-relevant for its specific drip (Google Search ads campaign).

**Pages in scope:**
- `src/app/iv/beauty/BeautyLanding.tsx` (Glutathione IV)
- `src/app/iv/immunity/ImmunityLanding.tsx` (Immunity Mega Boost)
- `src/app/iv/nad/NADLanding.tsx` (NAD+ IV)
- `src/app/iv/therapy/IVTherapyLanding.tsx` (General IV Therapy — pillar page)

---

## 1. Funnel logic

**Campaign model — "A":** The biological age scan is the lead magnet. The drip is the product the user ultimately books. The scan report's job is to make the drip feel prescriptive ("your scan shows X → this drip is indicated for you"), not optional.

**New user journey (same shape on all 4 pages):**
1. User lands from a Google Search ad for a specific drip keyword.
2. H1 confirms ad-match in <1 second (drip-focused headline preserved).
3. A large biological-age hook card reframes the problem: *before you book, see your biological age*.
4. `ScanFlow` is already present in the hero's right column — user can scan without leaving the page.
5. Scan report reveals the user's biological age, system-level breakdown, and a recommendation for the specific drip they landed on.
6. Consultation booking becomes the final-mile CTA that appears after the report.

**Funnel implication:** the drip pages do not need to sell the drip from the top; they need to sell the scan. The drip-level detail below the hero exists to (a) keep the page legitimate for Google Ads Quality Score and (b) support the "why this drip matches my report" moment once the user has scanned.

---

## 2. CTA hierarchy

**Primary CTA (replaces ~10 of ~12 current `Book Free Consultation` buttons):**
> `Get My Biological Age Report`

- On desktop: scrolls to the in-hero `ScanFlow` panel.
- On mobile or when the hero is off-screen: routes to `/quiz?goal=<slug>` with the correct `initialGoalSlug` value (`beauty-iv`, `immunity-iv`, `nad-iv`, `iv-therapy`).

**Secondary CTA (kept in 2 strategic spots — Pricing section, final FAQ):**
> `Skip the scan — Book a Consultation`

Rationale: a minority of visitors (users who already have intent — e.g. repeat patients, gift-card buyers) convert directly. Removing the consultation CTA entirely would lose them. Two placements is enough; 12 repetitions of the same CTA is not.

**Sticky mobile bar:** primary CTA only.

---

## 3. Hero redesign (template — applied to all 4 pages)

**What stays:**
- Two-column layout (copy left, `ScanFlow` panel right).
- Drip-focused H1 (preserved verbatim for ad relevance).
- Eyebrow tag, trust pills, GMC/clinic assurance row, price line.

**What changes:**

### 3.1 Bio-age hook card (replaces current small gold `assessment` paragraph)

Becomes the visual center of gravity of the hero. Larger, higher-contrast (navy background with gold accent, or solid gold with navy type). Testable-claim format. Template:

> **Your [skin|immunity|cells] [has|have] a biological age.**
> [Per-drip specific claim — see §5.]
> See your number in 2 minutes.
>
> `[Get My Biological Age Report]`

### 3.2 Subhead paragraph rewrite

Currently describes the drip. Rewrite to tee up the bio-age lens. Template:

> *"[Drip ingredients] are proven to [drip benefit] — but only for the right [body-system] profile. Before you book, see your biological age."*

### 3.3 Report-preview strip

A small new strip below the hook card: three tiny badges/chips showing what the scan produces, so the CTA feels concrete:
- `Biological age score`
- `Drip-match recommendation`
- `Doctor's notes`

### 3.4 ScanFlow panel (right column)

No component change. Copy update only:
- Header: `Free Beauty IV Assessment` → `Biological Age Scan · Free`
- Subtitle: `Glutathione protocol match` → `2 min · Biological age score · Drip recommendation`
- (Equivalent copy on the other three pages.)

---

## 4. Section-by-section changes (below the hero)

Every section below keeps its existing layout and components. Changes are copy-level plus CTA swaps, except one new section (§4.2).

### 4.1 StatHook (navy band under hero)

Swap the headline stat from `<20%` to a bio-age framing.
- Template: **"73% of adults scan biologically older than their birth certificate."**
- Subline ties to the drip (per-drip specific).

### 4.2 NEW section — "How the scan works"

Insert between StatHook and Ingredients. Three-step explainer with icons:
1. **Scan** (2 minutes)
2. **Report** (biological age + system breakdown)
3. **Drip-match recommendation**

Include a small mock/illustration of the report so the CTA feels tangible. Section CTA: `Get My Biological Age Report`.

### 4.3 Ingredients

Grid layout preserved. Each ingredient card gets one additional line tying it to a bio-age mechanism (per-drip specific — see §5 for examples). Section CTA switches from `Book Free Online Consultation` → primary scan CTA.

### 4.4 Benefits

Rewrite benefit statements in bio-age units wherever defensible. Template:
- *"Skin clarity equivalent to ~4 years younger at the 6-week mark."*

All bio-age benefit statements require a footnote disclaimer ("representative outcome based on patient data — individual results vary").

### 4.5 Who It's For

Reframe as **bio-age personas** from the report. Template:
- *"If your scan shows skin aging 5+ years ahead → recommended drip: Beauty IV"*
- *"If your oxidative stress score is high → ..."*
- *"If your collagen turnover is low → ..."*

Makes the scan report feel prescriptive.

### 4.6 Comparison

Table preserved. Add one new row: **"Personalized via biological age scan"** — ✅ us, ❌ competitors. This becomes the headline differentiator row.

### 4.7 Protocol

Currently `From Consultation to Visible Results in 4 Steps`. Rewrite the 4 steps so the scan is step 1:
1. **Scan** — 2-minute biological age assessment
2. **Report** — your bio-age + system breakdown + drip recommendation
3. **Consultation** — doctor reviews your report and tailors the protocol
4. **Drip session** — administered at the clinic

Headline becomes: `From Scan to Visible Results in 4 Steps`.

### 4.8 Pricing

Price rows unchanged. Add above the price:
> *"Includes your free biological age report (£149 value)"*

This is one of the two escape-hatch spots: section CTA stays `Book a Consultation`.

### 4.9 Case Studies

Rewrite each case around a bio-age arc. Template:
> **"Sarah, 38. Skin age at scan: 46. After 6 sessions: 39."**

Numbers must be flagged as "representative" if not backed by real patient data.

### 4.10 Testimonials / Payments / Doctors / Heritage

Leave content as-is. Only change: the trailing CTA at the bottom of each section switches from `Book Free Online Consultation` → primary scan CTA.

### 4.11 FAQ

Keep existing drip FAQs. Add 4 bio-age FAQs:
1. *What's in the biological age report?*
2. *How accurate is the scan?*
3. *Does the scan cost extra?* ("No — it's free and takes 2 minutes.")
4. *Do I have to book the drip after the scan?* ("No — the report is yours to keep.")

Final CTA after FAQ is the second escape-hatch spot: `Skip the scan — Book a Consultation`.

### 4.12 Contact

Unchanged.

---

## 5. Per-drip biological age angles

Each page needs a specific science hook so the bio-age angle feels native to the drip, not bolted on.

### 5.1 `/iv/beauty` — Glutathione IV
- **Bio-age lens:** skin age / oxidative stress age
- **Hero hook claim:** *"Glutathione is the body's master antioxidant. Oxidative stress is the #1 driver of skin aging faster than chronological age."*
- **Report ties to:** skin-age score, oxidative stress marker, collagen turnover
- **Ingredient bio-age lines:** Glutathione → oxidative aging reversal; Vitamin C → collagen synthesis rate; Biotin → keratin turnover

### 5.2 `/iv/immunity` — Immunity Mega Boost
- **Bio-age lens:** immune age / inflammaging
- **Hero hook claim:** *"Your immune system has its own biological age. Chronic low-grade inflammation ('inflammaging') is how fast it's aging — and it predicts how often you get sick."*
- **Report ties to:** immune-age score, inflammation markers, recovery rate

### 5.3 `/iv/nad` — NAD+ IV
- **Bio-age lens:** cellular age / mitochondrial decline
- **Hero hook claim:** *"NAD+ levels drop ~50% between age 40 and 60. This is the single most-studied driver of cellular aging."*
- **Report ties to:** cellular-age score, energy markers, mitochondrial capacity

### 5.4 `/iv/therapy` — General IV Therapy (pillar page)
- **Bio-age lens:** composite biological age (all four components)
- **Hero hook claim:** *"Your biological age has four components — skin, immune, cellular, metabolic. Each responds to a different IV protocol."*
- **Functional role:** triage page. Once the scan completes, the report copy on this page should point users toward the right specific drip page based on which component is weakest. This page exists for top-of-funnel searches ("IV therapy London") where drip intent is not yet formed.
- **In-scope here:** the on-page copy that frames the scan as a triage/routing moment, and the CTA/links that send users to the appropriate specific drip page after they scan. Any backend/report-generation logic that conditionally recommends drips is out-of-scope for this spec (see §6 Non-goals) and would live in its own spec if needed.

---

## 6. Non-goals

- No changes to `ScanFlow` logic, API routes, or the report generation pipeline.
- No changes to the `/quiz` or `/report` pages themselves.
- No changes to IV drip formulations, pricing, or clinic contact info.
- No new component library — reuse existing `clinical-card`, `section-white/grey`, `BookCTA` patterns. A new `ScanCTA` wrapper around `BookCTA` is acceptable if it simplifies the swap.
- No SEO/meta changes in this pass (current metadata is ad-keyword optimised and should stay).

---

## 7. Success criteria

1. **Ad-match preserved:** H1 on each page still contains the primary drip keyword. Manual check vs existing `metadata.title`.
2. **Scan is the primary path:** primary CTA on each page routes to the scan (not the consultation) in ≥10 of ~12 CTA placements.
3. **Bio-age is the visual hook:** on each page, the bio-age hook card is the dominant visual element within the hero below the H1.
4. **Two escape-hatch CTAs remain:** Pricing section and final FAQ keep a consultation CTA.
5. **Per-drip angle is specific:** each page's hook claim is tied to the correct science (oxidative / inflammaging / NAD decline / composite).
6. **Protocol step 1 is Scan:** the 4-step protocol starts with the scan on every page.

---

## 8. Open questions / assumptions to validate

1. **Source of bio-age claims.** Stats like `73%`, `5+ years ahead`, `NAD+ drops ~50%` need to be either (a) sourced from the existing `Quiz Funnel Research.md` doc or published literature, or (b) softened to non-numerical claims. Decision needed before copy is written.
2. **Report preview visual.** The "How the scan works" section needs a small mock of the report. Is there a design asset for this, or should it be a stylised illustration?
3. **Case study numbers.** Are there real patient outcomes for bio-age improvement, or should these be flagged as illustrative only?
4. **Escape-hatch CTA wording.** Final wording for `Skip the scan — Book a Consultation` — alternative: `Prefer to speak to a doctor first? Book a free consultation`.
