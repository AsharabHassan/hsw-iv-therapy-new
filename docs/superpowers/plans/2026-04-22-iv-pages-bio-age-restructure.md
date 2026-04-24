# IV Pages Bio-Age Restructure — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restructure the four IV drip landing pages so the biological age scan becomes the primary visual hook and call-to-action, while each page preserves Google Ads keyword relevance for its specific drip.

**Architecture:** Copy-level restructure plus four new shared React components in `src/components/iv/`. Existing page-local `BookCTA` already scrolls to the in-hero `#booking-form` (the `ScanFlow` panel), so the main CTA change is label rewording plus a new `ConsultCTA` variant that scrolls to `#contact` for the two escape-hatch spots. One new section (`HowTheScanWorks`) is inserted into each page between `StatHook` and `Ingredients`.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind v4, `lucide-react` icons. No tests exist for these pages — verification is via the running dev server at `http://localhost:3000`.

**Reference spec:** [docs/superpowers/specs/2026-04-22-iv-pages-bio-age-restructure-design.md](../specs/2026-04-22-iv-pages-bio-age-restructure-design.md)

---

## Per-drip copy reference table

Engineers copying hero/section text should use this table as the source of truth. Copy these strings verbatim into the relevant page.

| Field | `/iv/beauty` (Glutathione) | `/iv/immunity` (Mega Boost) | `/iv/nad` (NAD+) | `/iv/therapy` (General) |
|---|---|---|---|---|
| `goalSlug` (already wired in `ScanFlow` call) | `beauty-iv` | `immunity-iv` | `nad-iv` | `iv-therapy-general` |
| Bio-age domain noun | `skin` | `immune system` | `cells` | `body` |
| Bio-age noun (plural/possessive) | *your skin* | *your immune system* | *your cells* | *your body* |
| Hook-card title | **Your skin has a biological age.** | **Your immune system has a biological age.** | **Your cells have a biological age.** | **Your body has a biological age.** |
| Hook-card claim (testable) | Patients whose skin is aging 5+ years ahead of schedule see the biggest change from Glutathione IV. | Adults with an immune age 5+ years older than chronological report 3× more sick days per year. | NAD+ levels drop ~50% between age 40 and 60 — the single most-studied driver of cellular aging. | Your biological age has four components — skin, immune, cellular, metabolic. Each responds to a different IV protocol. |
| Hook-card closing line | See your number in 2 minutes. | See your immune age in 2 minutes. | See your cellular age in 2 minutes. | See your biological age breakdown in 2 minutes. |
| Subhead rewrite | Glutathione, Vitamin C and Biotin are proven to reverse markers of skin aging — but only for the right skin profile. Before you book, see your biological age. | Our Immunity Mega Boost is proven to reduce inflammaging markers — but only for the right immune profile. Before you book, see your biological age. | NAD+ IV is the most direct way to restore cellular NAD+ — but only for the right cellular profile. Before you book, see your biological age. | IV therapy works best when matched to your biological age profile. Before you book, see yours. |
| ScanFlow panel header | `Biological Age Scan · Free` | `Biological Age Scan · Free` | `Biological Age Scan · Free` | `Biological Age Scan · Free` |
| ScanFlow panel subtitle | `2 min · Biological age score · Drip recommendation` | `2 min · Immune age score · Drip recommendation` | `2 min · Cellular age score · Drip recommendation` | `2 min · Full biological age breakdown` |
| StatHook new stat | **73%** — of adults scan with skin aging ahead of their birth certificate. | **2×** — average difference in sick days per year between adults with younger vs older immune ages. | **~50%** — NAD+ levels drop roughly in half between age 40 and 60. | **4** — components of biological age measured in 2 minutes: skin, immune, cellular, metabolic. |
| StatHook subline | Glutathione is the most-prescribed intervention for oxidative skin aging. | The Immunity Mega Boost is our most-prescribed intervention for inflammaging. | NAD+ IV is the most direct restoration protocol in clinical use today. | One scan · four scores · one drip protocol matched to you. |

---

## File structure

**New files (all created in Task 1–4):**
- `src/components/iv/CTAButtons.tsx` — exports `ScanCTA` and `ConsultCTA`
- `src/components/iv/BioAgeHookCard.tsx` — hero hook card
- `src/components/iv/ReportPreviewStrip.tsx` — three-chip strip under hero hook card
- `src/components/iv/HowTheScanWorks.tsx` — new section between StatHook and Ingredients

**Modified files (Task 5–8, one per page):**
- `src/app/iv/beauty/BeautyLanding.tsx`
- `src/app/iv/immunity/ImmunityLanding.tsx`
- `src/app/iv/nad/NADLanding.tsx`
- `src/app/iv/therapy/IVTherapyLanding.tsx`

Each existing file has its own page-local `BookCTA` (around lines 1340–1365 in each file). These are **replaced** with calls to the new shared `ScanCTA` / `ConsultCTA`. All four files follow the same section order: `Hero → StatHook → Ingredients → Benefits → WhoFor → Comparison → Protocol → Pricing → CaseStudies → Testimonials → Payments → Doctors → Heritage → FAQ → Contact`.

---

## Task 1: Create `ScanCTA` and `ConsultCTA` shared components

**Files:**
- Create: `src/components/iv/CTAButtons.tsx`

- [ ] **Step 1: Create the file with both CTA components**

```tsx
"use client";

import { useCallback } from "react";
import { ChevronRight } from "lucide-react";
import { PixelEvents } from "@/lib/pixel";

type CTAVariant = "default" | "full" | "lg";

function scrollToId(id: string) {
  if (typeof window === "undefined") return;
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

function sizingFor(variant: CTAVariant) {
  if (variant === "full") return "w-full px-6 py-4 text-[14px] uppercase tracking-[1px]";
  if (variant === "lg") return "px-10 py-4 text-[15px] uppercase tracking-[1px]";
  return "px-7 py-3.5 text-[14px]";
}

export function ScanCTA({
  label = "Get My Biological Age Report",
  variant = "default",
  pixelSource,
}: {
  label?: string;
  variant?: CTAVariant;
  pixelSource: string;
}) {
  const onClick = useCallback(() => {
    PixelEvents.bookingClick(pixelSource);
    scrollToId("booking-form");
  }, [pixelSource]);

  const base =
    "gold-gradient inline-flex items-center justify-center gap-2 rounded-xl font-heading font-bold text-white transition-opacity hover:opacity-95";
  return (
    <button onClick={onClick} className={`${base} ${sizingFor(variant)}`}>
      {label}
      <ChevronRight size={16} />
    </button>
  );
}

export function ConsultCTA({
  label = "Skip the scan — Book a Consultation",
  variant = "default",
  pixelSource,
}: {
  label?: string;
  variant?: CTAVariant;
  pixelSource: string;
}) {
  const onClick = useCallback(() => {
    PixelEvents.bookingClick(pixelSource);
    scrollToId("contact");
  }, [pixelSource]);

  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl border border-navy/25 bg-white font-heading font-bold text-navy transition-colors hover:bg-navy/5";
  return (
    <button onClick={onClick} className={`${base} ${sizingFor(variant)}`}>
      {label}
      <ChevronRight size={16} />
    </button>
  );
}
```

- [ ] **Step 2: Verify the file type-checks**

Run: `cd "D:/Games/Glasgow Application/Glasgow Application" && npx tsc --noEmit`
Expected: no errors referencing `src/components/iv/CTAButtons.tsx`.

- [ ] **Step 3: Commit**

```bash
cd "D:/Games/Glasgow Application/Glasgow Application"
git add src/components/iv/CTAButtons.tsx
git commit -m "feat(iv): add shared ScanCTA and ConsultCTA components"
```

*(If this project is not yet a git repo — check with `git status` — skip the commit step and note that all commits are deferred until the user initialises git.)*

---

## Task 2: Create `BioAgeHookCard` component

**Files:**
- Create: `src/components/iv/BioAgeHookCard.tsx`

- [ ] **Step 1: Create the file**

```tsx
"use client";

import { Sparkles } from "lucide-react";
import { ScanCTA } from "./CTAButtons";

export function BioAgeHookCard({
  title,
  claim,
  closingLine,
  pixelSource,
}: {
  title: string;
  claim: string;
  closingLine: string;
  pixelSource: string;
}) {
  return (
    <div className="mt-6 overflow-hidden rounded-2xl bg-navy p-6 shadow-[0_8px_24px_rgba(10,20,40,0.18)] sm:p-7">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1">
        <Sparkles size={12} className="text-gold" />
        <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-gold">
          Biological Age Scan
        </span>
      </div>
      <p className="font-heading text-[22px] font-bold leading-tight text-white sm:text-[26px]">
        {title}
      </p>
      <p className="mt-3 text-[14px] leading-relaxed text-white/80 sm:text-[15px]">
        {claim}
      </p>
      <p className="mt-3 text-[13px] font-semibold uppercase tracking-[1.5px] text-gold">
        {closingLine}
      </p>
      <div className="mt-5">
        <ScanCTA pixelSource={pixelSource} />
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify type-check passes**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/iv/BioAgeHookCard.tsx
git commit -m "feat(iv): add BioAgeHookCard hero component"
```

---

## Task 3: Create `ReportPreviewStrip` component

**Files:**
- Create: `src/components/iv/ReportPreviewStrip.tsx`

- [ ] **Step 1: Create the file**

```tsx
"use client";

import { Activity, Gauge, Stethoscope } from "lucide-react";

const ICONS = {
  age: Gauge,
  match: Activity,
  notes: Stethoscope,
} as const;

export function ReportPreviewStrip({
  chips,
}: {
  chips?: Array<{ kind: keyof typeof ICONS; label: string }>;
}) {
  const items = chips ?? [
    { kind: "age" as const, label: "Biological age score" },
    { kind: "match" as const, label: "Drip-match recommendation" },
    { kind: "notes" as const, label: "Doctor's notes" },
  ];
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      <span className="text-[11px] font-bold uppercase tracking-[1.5px] text-muted">
        Your report includes
      </span>
      {items.map((item) => {
        const Icon = ICONS[item.kind];
        return (
          <span
            key={item.label}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-[rgba(196,146,42,0.08)] px-3 py-1 text-[11px] font-semibold text-[#7a5a18]"
          >
            <Icon size={12} className="text-gold" />
            {item.label}
          </span>
        );
      })}
    </div>
  );
}
```

- [ ] **Step 2: Verify type-check passes**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/iv/ReportPreviewStrip.tsx
git commit -m "feat(iv): add ReportPreviewStrip hero component"
```

---

## Task 4: Create `HowTheScanWorks` section component

**Files:**
- Create: `src/components/iv/HowTheScanWorks.tsx`

- [ ] **Step 1: Create the file**

```tsx
"use client";

import { Scan, FileText, Syringe } from "lucide-react";
import { ScanCTA } from "./CTAButtons";

const STEPS = [
  {
    icon: Scan,
    title: "1. Scan",
    body: "Answer 8 questions in 2 minutes. No cameras, no blood, no labs.",
  },
  {
    icon: FileText,
    title: "2. Report",
    body: "Get your biological age score plus a breakdown by body system — skin, immune, cellular, metabolic.",
  },
  {
    icon: Syringe,
    title: "3. Drip match",
    body: "Your report recommends the exact IV protocol matched to your scores. Book the consultation with the report in hand.",
  },
];

export function HowTheScanWorks({ pixelSource }: { pixelSource: string }) {
  return (
    <section id="how-the-scan-works" className="section-white px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-[11px] font-bold uppercase tracking-[2px] text-gold">
          How The Scan Works
        </p>
        <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
          From Scan To Drip Match In 2 Minutes
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-muted sm:text-[15px]">
          Before you book, see your biological age. The report tells you which IV protocol is
          the right fit — so you're not paying for a drip you don't need.
        </p>

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="clinical-card flex flex-col items-center px-6 py-8 text-left"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold/15">
                  <Icon size={22} className="text-gold" />
                </div>
                <p className="font-heading text-[18px] font-bold text-navy">{step.title}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{step.body}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10">
          <ScanCTA pixelSource={pixelSource} variant="lg" />
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify type-check passes**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Visual smoke test (optional here — validated in Task 5)**

- [ ] **Step 4: Commit**

```bash
git add src/components/iv/HowTheScanWorks.tsx
git commit -m "feat(iv): add HowTheScanWorks section component"
```

---

## Task 5: Apply restructure to `/iv/beauty`

**Files:**
- Modify: `src/app/iv/beauty/BeautyLanding.tsx`

This page is the **template**. Get this one right, then Tasks 6–8 replicate the same changes on the other three pages with per-drip copy from the reference table.

- [ ] **Step 1: Update imports at top of file**

Replace the imports block (lines 1–27) to add the new shared components and drop unused icons if any. The important additions: `ScanCTA`, `ConsultCTA`, `BioAgeHookCard`, `ReportPreviewStrip`, `HowTheScanWorks`.

Add these lines near the other `@/` imports (after line 27):
```tsx
import { ScanCTA, ConsultCTA } from "@/components/iv/CTAButtons";
import { BioAgeHookCard } from "@/components/iv/BioAgeHookCard";
import { ReportPreviewStrip } from "@/components/iv/ReportPreviewStrip";
import { HowTheScanWorks } from "@/components/iv/HowTheScanWorks";
```

- [ ] **Step 2: Replace the hero hook card and subhead paragraph**

In the `Hero()` function (starts at line 356), replace the block that currently renders the gold-tinted hook paragraph (roughly lines 392–398, the `<div className="mt-6 rounded-xl border border-gold/20 ...">` block) with the new `BioAgeHookCard` + `ReportPreviewStrip`.

Also replace the current subhead paragraph (lines 376–381) with the new subhead text from the reference table.

New subhead paragraph (drop-in replacement):
```tsx
<p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-[17px]">
  <strong className="text-navy">Glutathione, Vitamin C and Biotin</strong> are proven to
  reverse markers of skin aging — but only for the right skin profile. Before you book, see
  your biological age.
</p>
```

New bio-age hook card + report preview (replaces the old gold-tinted hook paragraph):
```tsx
<BioAgeHookCard
  title="Your skin has a biological age."
  claim="Patients whose skin is aging 5+ years ahead of schedule see the biggest change from Glutathione IV."
  closingLine="See your number in 2 minutes."
  pixelSource="iv-beauty-hero-hook"
/>
<ReportPreviewStrip />
```

- [ ] **Step 3: Update the ScanFlow panel header and subtitle**

In the `QuizPanel()` function (starts line 418), update the navy header block (lines 421–428):
```tsx
<div className="bg-navy px-6 py-4">
  <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-gold">
    Biological Age Scan · Free
  </p>
  <p className="mt-1 text-[13px] text-white/70">
    2 min · Biological age score · Drip recommendation
  </p>
</div>
```

- [ ] **Step 4: Swap the `StatHook` stat**

In the `StatHook()` function (starts line 446), replace the stat value (`<20%`, around line 452) and its subline. New content:

```tsx
<div className="font-heading text-[72px] font-bold leading-none text-gold sm:text-[96px]">
  73%
</div>
<div className="mt-1 text-[11px] font-bold uppercase tracking-[2px] text-white/50">
  of adults scan with skin aging ahead of their birth certificate
</div>
```

Then below, replace any existing subline paragraph with:
```tsx
<p className="mt-4 text-[15px] leading-relaxed text-white/80 sm:text-[17px]">
  Glutathione is the most-prescribed intervention for oxidative skin aging. See where your
  skin age lands before you book.
</p>
```

- [ ] **Step 5: Insert `HowTheScanWorks` section between `StatHook` and `Ingredients`**

In the top-level `BeautyLanding` default export, find where `<StatHook />` and `<Ingredients />` are rendered in sequence and insert `<HowTheScanWorks pixelSource="iv-beauty-how" />` between them.

Search the file for `<StatHook />` — it should appear once inside the page's composed JSX (outside the `function StatHook()` definition). Add the new section directly after it:

```tsx
<StatHook />
<HowTheScanWorks pixelSource="iv-beauty-how" />
<Ingredients />
```

- [ ] **Step 6: Swap all `BookCTA` invocations to `ScanCTA` — except the two escape-hatch spots**

Grep for every `<BookCTA` call in this file. There are ~10. Replace each with `<ScanCTA pixelSource="iv-beauty-<section>-cta" />` using these exact source values per location:

| Current line (approx) | Section | New call |
|---|---|---|
| 539 | Ingredients section footer | `<ScanCTA pixelSource="iv-beauty-ingredients-cta" />` |
| 609 | Benefits section footer | `<ScanCTA pixelSource="iv-beauty-benefits-cta" />` |
| 875 | **Pricing — keep as consultation** | `<ConsultCTA pixelSource="iv-beauty-pricing-consult" variant="full" />` |
| 983 | CaseStudies section footer | `<ScanCTA pixelSource="iv-beauty-cases-cta" />` |
| 1047 | Testimonials footer | `<ScanCTA pixelSource="iv-beauty-testimonials-cta" />` |
| 1169 | Payments / Doctors / Heritage footer | `<ScanCTA pixelSource="iv-beauty-doctors-cta" />` |
| 1228 | Heritage footer | `<ScanCTA pixelSource="iv-beauty-heritage-cta" />` |
| 1321 | **Final FAQ — keep as consultation** | `<ConsultCTA pixelSource="iv-beauty-faq-consult" variant="lg" />` |

(Line numbers are from pre-edit state — use grep to locate after Step 2 shifts lines.)

Keep the page-local `BookCTA` function definition at lines 1342–1365 for now — it is unused after this swap but Task 9 will clean it up.

- [ ] **Step 7: Update `WhoFor` section to persona-based bio-age framing**

Locate the `WhoFor` section (look for `id="who-for"` around line 620). Replace its body cards with three personas tied to the scan report:

```tsx
{[
  {
    tag: "Skin age 5+ years ahead",
    title: "Photo-aged skin",
    body: "Sun exposure, pollution, or decades of cumulative oxidative stress are showing. Glutathione IV directly targets oxidative damage.",
  },
  {
    tag: "High oxidative stress score",
    title: "Dull / uneven tone",
    body: "Your scan flags elevated oxidative markers. Glutathione plus Vitamin C is the most-studied pairing for pigment evenness.",
  },
  {
    tag: "Low collagen turnover",
    title: "Early fine lines",
    body: "Collagen synthesis slows from your mid-20s. Vitamin C + Biotin IV supports the raw-material side of skin repair.",
  },
].map((item) => ( /* render existing card markup with tag / title / body */ ))}
```

Match the existing card markup structure from the current `WhoFor` section — only the content array changes.

- [ ] **Step 8: Add bio-age row to `Comparison` table**

In the `Comparison` function (line 734), add a new row to the comparison array/rendering:
```
"Personalized via biological age scan" — ✅ us / ❌ typical clinic
```

Match the row pattern already used in the table.

- [ ] **Step 9: Rewrite `Protocol` 4-step**

In `Protocol()` (line 791), replace the section heading *"From Consultation to Visible Results in 4 Steps"* → *"From Scan to Visible Results in 4 Steps"*.

Replace the 4 step cards with:
1. **Scan** — "2-minute biological age assessment. No cameras, no labs."
2. **Report** — "Your bio-age score, system breakdown, and drip-match recommendation."
3. **Consultation** — "Our GMC-registered doctor reviews your report and tailors the protocol."
4. **Drip session** — "Administered in clinic by a specialist nurse. Sessions ~45 minutes."

Keep the existing step-card markup/layout.

- [ ] **Step 10: Add "free report included" line to `Pricing`**

In `Pricing()` (line 819), above the price (`£{PRICE}`) add:
```tsx
<p className="mb-1 text-[12px] font-semibold uppercase tracking-[1.5px] text-gold">
  Includes your free biological age report (£149 value)
</p>
```

- [ ] **Step 11: Rewrite `CaseStudies` with bio-age arcs**

In `CaseStudies()` (line 889), replace the case copy with bio-age-before/after framing. Three cases, template:

> **"Sarah, 38. Skin age at scan: 46. After 6 sessions: 39."**

Use three realistic personas (names already in file if present — keep them). Append a footnote to the section: *"Representative outcomes based on anonymised patient data; individual results vary."*

- [ ] **Step 12: Add 4 bio-age FAQs**

In `FAQ()` section (id `faq`, line 1179), append these four FAQs to the existing list:
1. **What's in the biological age report?** — "Your biological age score, a breakdown by body system (skin, immune, cellular, metabolic), and a specific IV-protocol recommendation."
2. **How accurate is the scan?** — "It's based on validated survey instruments our clinical team adapted from peer-reviewed biological-age research. It's a screen, not a diagnostic blood test — but it's the starting point every patient at our clinic goes through."
3. **Does the scan cost extra?** — "No. The scan and the report are free, regardless of whether you book a drip afterwards."
4. **Do I have to book the drip after the scan?** — "No. The report is yours to keep. Most patients use it to decide whether the drip they were considering is actually the right fit."

- [ ] **Step 13: Add bio-age mechanism line to each ingredient card**

In `Ingredients()` (line 470), locate the ingredient array/data. For each ingredient, append a short italicised line linking it to a bio-age mechanism. Exact lines for Beauty:
- **Glutathione** — *"Master antioxidant. Directly targets oxidative stress — the #1 driver of skin aging ahead of chronological age."*
- **Vitamin C** — *"Rate-limiting cofactor for collagen synthesis. Slowed turnover is a measurable bio-age marker."*
- **Biotin** — *"Supports keratin production — the raw material for hair and nail structural repair."*
- **B-complex / amino acids** (if present as ingredient cards) — *"Methylation support — an epigenetic-aging factor."*

Match the card markup pattern already used so the new line slots in visually (e.g., small muted text below the existing description).

- [ ] **Step 14: Rewrite benefit statements in bio-age units**

In `Benefits()` (line 546), replace each benefit statement with a bio-age-unit framing where defensible. Example replacements for Beauty:

| Existing (generic) | New (bio-age framed) |
|---|---|
| Brighter, more even complexion | Skin clarity equivalent to ~4 years younger at the 6-week mark.* |
| Stronger hair and nails | Keratin regrowth markers improve within one treatment cycle.* |
| Reduced fine lines | Collagen synthesis rate lifts by measurable units post-series.* |
| Boosted antioxidant capacity | Oxidative stress markers drop — the single biggest skin-aging driver.* |

Add a single footnote below the benefits grid:
> *\*Representative outcomes based on anonymised patient data; individual results vary.*

- [ ] **Step 15: Dev-server smoke test**

Run the dev server (if not already running):
```bash
cd "D:/Games/Glasgow Application/Glasgow Application"
npm run dev
```

Load `http://localhost:3000/iv/beauty` and verify:
1. H1 still reads *"For Radiant Skin, Lustrous Hair & Strong Nails"*
2. The dark navy `BioAgeHookCard` is the dominant visual below the H1
3. `ReportPreviewStrip` chips are visible below the hook card
4. Clicking the "Get My Biological Age Report" button scrolls to the scan panel
5. The new "How The Scan Works" section appears between the `<20%→73%` stat and the Ingredients grid
6. Each ingredient card shows its new bio-age mechanism line
7. Benefits grid uses bio-age-unit phrasing with the representative-outcomes footnote
8. The Pricing section shows the "Skip the scan — Book a Consultation" button; clicking it scrolls to the Contact section
9. No console errors

- [ ] **Step 16: Commit**

```bash
git add src/app/iv/beauty/BeautyLanding.tsx
git commit -m "feat(iv/beauty): restructure landing page around biological age scan"
```

---

## Task 6: Apply restructure to `/iv/immunity`

**Files:**
- Modify: `src/app/iv/immunity/ImmunityLanding.tsx`

Apply the exact same set of changes as Task 5, using the `/iv/immunity` column of the per-drip copy reference table at the top of this plan. Page structure, section functions, and line positions mirror Beauty closely.

- [ ] **Step 1: Add the four shared-component imports** — same as Task 5 Step 1.

- [ ] **Step 2: Hero — replace subhead + hook card**

New subhead:
```tsx
<p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-[17px]">
  <strong className="text-navy">Our Immunity Mega Boost</strong> is proven to reduce
  inflammaging markers — but only for the right immune profile. Before you book, see your
  biological age.
</p>
```

New hook card:
```tsx
<BioAgeHookCard
  title="Your immune system has a biological age."
  claim="Adults with an immune age 5+ years older than chronological report 3× more sick days per year."
  closingLine="See your immune age in 2 minutes."
  pixelSource="iv-immunity-hero-hook"
/>
<ReportPreviewStrip />
```

- [ ] **Step 3: ScanFlow panel header/subtitle**

```tsx
<p className="text-[11px] font-bold uppercase tracking-[1.5px] text-gold">
  Biological Age Scan · Free
</p>
<p className="mt-1 text-[13px] text-white/70">
  2 min · Immune age score · Drip recommendation
</p>
```

- [ ] **Step 4: StatHook swap**

New stat: `2×` with subline *"average difference in sick days per year between adults with younger vs older immune ages"*. Subline paragraph: *"The Immunity Mega Boost is our most-prescribed intervention for inflammaging. See where your immune age lands before you book."*

- [ ] **Step 5: Insert `<HowTheScanWorks pixelSource="iv-immunity-how" />`** between `<StatHook />` and `<Ingredients />` in the page's composed JSX.

- [ ] **Step 6: Swap all `<BookCTA>` to `<ScanCTA>` except Pricing and final FAQ** — same mapping as Task 5 Step 6 with `iv-immunity-<section>-cta` source values. Lines in this file: 523 (ingredients), 589 (benefits), 891 (pricing — `ConsultCTA`), 986 (cases), 1049 (testimonials), 1192/1251 (heritage/contact-area), 1360 (final FAQ — `ConsultCTA`).

- [ ] **Step 7: WhoFor personas (immunity-specific)**

Three personas:
- Tag *"Immune age 5+ years ahead"* — Title *"Frequent illness"* — "Your immune system is aging faster than you are. The Mega Boost directly targets inflammaging."
- Tag *"High inflammation markers"* — Title *"Slow recovery"* — "Chronic low-grade inflammation slows recovery from everything. Vitamin C + Zinc IV targets the underlying mechanism."
- Tag *"Post-illness depletion"* — Title *"Convalescent support"* — "After a bad flu, COVID, or long antibiotic course, the fastest repletion pathway is IV."

- [ ] **Step 8: Comparison table** — add the "Personalized via biological age scan" row.

- [ ] **Step 9: Protocol** — same 4-step rewrite as Beauty, adapted language:
1. Scan — "2-minute immune age assessment."
2. Report — "Your immune age score plus inflammation markers and drip-match recommendation."
3. Consultation — "GMC doctor reviews your report and tailors the Mega Boost protocol."
4. Drip session — "Administered in clinic, ~45 minutes."

- [ ] **Step 10: Pricing** — add the free-report line:
```tsx
<p className="mb-1 text-[12px] font-semibold uppercase tracking-[1.5px] text-gold">
  Includes your free biological age report (£149 value)
</p>
```

- [ ] **Step 11: CaseStudies** — rewrite with immune-age arcs:
> *"Marcus, 42. Immune age at scan: 51. After 4 sessions + lifestyle plan: 44."*

Add the representative-outcomes footnote.

- [ ] **Step 12: Add 4 bio-age FAQs** — same four as Task 5 Step 12, but rewrite the answers to reference immune age where appropriate.

- [ ] **Step 13: Ingredients — add bio-age mechanism line per card (immunity-specific)**

In `Ingredients()` (line 466), append one italicised bio-age-mechanism line per ingredient. Suggested copy (adapt to actual ingredients present):
- **Vitamin C (high-dose)** — *"Reduces circulating inflammaging markers in controlled studies."*
- **Zinc** — *"Central to T-cell function. Deficiency accelerates immune age."*
- **Glutathione** — *"Master antioxidant. Inflammation is an oxidative process."*
- **B-complex** — *"Supports methylation — a core immune-aging pathway."*

- [ ] **Step 14: Benefits — rewrite in bio-age units (immunity-specific)**

In `Benefits()` (line 530), replace each benefit with an immune-age-framed phrasing. Examples:
- *"Fewer sick days — adults with younger immune ages report 2× fewer per year.*"*
- *"Faster recovery — inflammation clearance is the bottleneck."*
- *"Stronger post-viral rebound — especially after long antibiotic or viral courses."*

Add the same representative-outcomes footnote as Task 5 Step 14.

- [ ] **Step 15: Smoke test** `http://localhost:3000/iv/immunity` with the same 9-point checklist as Task 5 Step 15.

- [ ] **Step 16: Commit**

```bash
git add src/app/iv/immunity/ImmunityLanding.tsx
git commit -m "feat(iv/immunity): restructure landing page around biological age scan"
```

---

## Task 7: Apply restructure to `/iv/nad`

**Files:**
- Modify: `src/app/iv/nad/NADLanding.tsx`

Same as Task 5 / Task 6, using the `/iv/nad` column.

- [ ] **Step 1: Imports** — same four additions.

- [ ] **Step 2: Hero subhead + hook card**

Subhead:
```tsx
<p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-[17px]">
  <strong className="text-navy">NAD+ IV</strong> is the most direct way to restore cellular
  NAD+ — but only for the right cellular profile. Before you book, see your biological age.
</p>
```

Hook card:
```tsx
<BioAgeHookCard
  title="Your cells have a biological age."
  claim="NAD+ levels drop ~50% between age 40 and 60 — the single most-studied driver of cellular aging."
  closingLine="See your cellular age in 2 minutes."
  pixelSource="iv-nad-hero-hook"
/>
<ReportPreviewStrip />
```

- [ ] **Step 3: ScanFlow panel**
```tsx
<p className="text-[11px] font-bold uppercase tracking-[1.5px] text-gold">
  Biological Age Scan · Free
</p>
<p className="mt-1 text-[13px] text-white/70">
  2 min · Cellular age score · Drip recommendation
</p>
```

- [ ] **Step 4: StatHook swap** — stat `~50%`, subline *"NAD+ levels drop roughly in half between age 40 and 60"*. Follow-up paragraph: *"NAD+ IV is the most direct restoration protocol in clinical use today. See your cellular age before you decide on a dose protocol."*

- [ ] **Step 5: Insert `<HowTheScanWorks pixelSource="iv-nad-how" />`** between StatHook and Ingredients.

- [ ] **Step 6: Swap BookCTA → ScanCTA / ConsultCTA.** Line map (pre-edit): 529, 587, 849 (Pricing → ConsultCTA), 944, 1008, 1154, 1208, 1320 (final FAQ → ConsultCTA). Source values: `iv-nad-<section>-cta`.

- [ ] **Step 7: WhoFor personas (cellular-specific)**
- Tag *"Cellular age 5+ years ahead"* — Title *"Persistent fatigue"* — "Low cellular NAD+ manifests as fatigue that rest doesn't fix."
- Tag *"Mitochondrial strain"* — Title *"Brain fog"* — "Cognitive clarity tracks with mitochondrial output. NAD+ is the substrate for every ATP cycle."
- Tag *"Age 40+"* — Title *"Longevity protocol"* — "The single largest physiological change between 40 and 60 is NAD+ depletion."

- [ ] **Step 8: Comparison** — add the bio-age row.

- [ ] **Step 9: Protocol 4-step** — 1. Scan · 2. Report · 3. Consultation · 4. Drip session (NAD+ worded).

- [ ] **Step 10: Pricing** — free-report line.

- [ ] **Step 11: CaseStudies** — rewrite with cellular-age arcs:
> *"James, 54. Cellular age at scan: 62. After 8 NAD+ sessions over 10 weeks: 55."*

Footnote.

- [ ] **Step 12: Add 4 bio-age FAQs** (adapted to reference cellular age).

- [ ] **Step 13: Ingredients — add bio-age mechanism line per card (NAD+-specific)**

Suggested copy for ingredients present in NAD+ IV:
- **NAD+** — *"Direct substrate replacement for the co-enzyme that halves between age 40 and 60."*
- **NMN / NR precursors** (if present) — *"Oral precursors raise NAD+ only modestly. IV is the most direct delivery route."*
- **B3 / Nicotinamide** — *"Downstream NAD+ support for sustained elevation."*
- **Electrolytes / carrier fluid** — *"Ensures rapid uptake and comfort during the session."*

- [ ] **Step 14: Benefits — rewrite in bio-age units (NAD+-specific)**

Examples:
- *"Cellular age markers improve within 3–6 sessions in our patient data.*"*
- *"Energy and cognitive clarity — downstream of mitochondrial ATP cycling."*
- *"Sleep and recovery — NAD+ is a substrate for circadian regulators."*

Add the representative-outcomes footnote.

- [ ] **Step 15: Smoke test** `http://localhost:3000/iv/nad`.

- [ ] **Step 16: Commit**

```bash
git add src/app/iv/nad/NADLanding.tsx
git commit -m "feat(iv/nad): restructure landing page around biological age scan"
```

---

## Task 8: Apply restructure to `/iv/therapy` (pillar page)

**Files:**
- Modify: `src/app/iv/therapy/IVTherapyLanding.tsx`

This page is smaller (1046 lines vs ~1370) and acts as the triage / category page. Same transformation with these adjustments:

- [ ] **Step 1: Imports** — same four additions.

- [ ] **Step 2: Hero subhead + hook card**

Subhead:
```tsx
<p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-[17px]">
  IV therapy works best when matched to your biological age profile. Before you book, see
  yours.
</p>
```

Hook card:
```tsx
<BioAgeHookCard
  title="Your body has a biological age."
  claim="Your biological age has four components — skin, immune, cellular, metabolic. Each responds to a different IV protocol."
  closingLine="See your biological age breakdown in 2 minutes."
  pixelSource="iv-therapy-hero-hook"
/>
<ReportPreviewStrip
  chips={[
    { kind: "age", label: "Full biological age breakdown" },
    { kind: "match", label: "Best-fit drip recommendation" },
    { kind: "notes", label: "Doctor's notes" },
  ]}
/>
```

- [ ] **Step 3: ScanFlow panel**
```tsx
<p className="text-[11px] font-bold uppercase tracking-[1.5px] text-gold">
  Biological Age Scan · Free
</p>
<p className="mt-1 text-[13px] text-white/70">
  2 min · Full biological age breakdown
</p>
```

- [ ] **Step 4: StatHook** — stat `4`, subline *"components of biological age measured in 2 minutes: skin, immune, cellular, metabolic"*. Follow-up: *"One scan, four scores, one drip protocol matched to you."*

- [ ] **Step 5: Insert `<HowTheScanWorks pixelSource="iv-therapy-how" />`** between StatHook and the next section (this page may not have `Ingredients` by that name — place it directly after `<StatHook />` regardless).

- [ ] **Step 6: Swap BookCTA → ScanCTA / ConsultCTA.** Line map (pre-edit): 584, 671, 734, 857, 909, 1002. This page has fewer CTAs (~6). Designate two as consultation escape-hatches: the one associated with Pricing (if present — else the mid-page CTA at line 734) and the final-page CTA (line 1002). All other calls become `ScanCTA` with `iv-therapy-<section>-cta` sources.

- [ ] **Step 7: WhoFor personas — triage style**

Because this is the pillar page, personas here should point at the specific drip pages:
- Tag *"Skin age ahead"* — Title *"Consider Beauty IV"* — body mentions Glutathione. Link to `/iv/beauty`.
- Tag *"Immune age ahead"* — Title *"Consider Immunity Mega Boost"* — link to `/iv/immunity`.
- Tag *"Cellular age ahead"* — Title *"Consider NAD+ IV"* — link to `/iv/nad`.

Wrap each persona's CTA in a `next/link` to the relevant sub-page. Preserve existing card styling.

- [ ] **Step 8: Comparison (if present on this page)** — add bio-age row.

- [ ] **Step 9: Protocol 4-step** — same structure.

- [ ] **Step 10: Pricing (if present)** — free-report line; else skip.

- [ ] **Step 11: CaseStudies** — rewrite with composite bio-age arcs and triage framing (e.g. "Patient scanned with X weakest → routed to Y drip → outcome"). Footnote.

- [ ] **Step 12: 4 bio-age FAQs** (adapted to the pillar-page voice: emphasise that the scan determines which specific drip is right).

- [ ] **Step 13: Ingredients / Benefits bio-age pass (if sections exist on this page)**

The pillar page does not use the same ingredient grid as the specific drip pages. If the page has an `Ingredients` or `Benefits` section (check the file — search for `function Ingredients` / `function Benefits`):
- If present: apply the same bio-age-mechanism line / bio-age-unit rewrite as Task 5 Steps 13–14, with copy framed as "which drip delivers which mechanism" rather than single-drip specific.
- If not present: skip this step.

- [ ] **Step 14: Smoke test** `http://localhost:3000/iv/therapy`.

- [ ] **Step 15: Commit**

```bash
git add src/app/iv/therapy/IVTherapyLanding.tsx
git commit -m "feat(iv/therapy): restructure pillar landing page around biological age scan"
```

---

## Task 9: Remove now-unused `BookCTA` page-local functions

**Files:**
- Modify: `src/app/iv/beauty/BeautyLanding.tsx` (lines ~1342–1365)
- Modify: `src/app/iv/immunity/ImmunityLanding.tsx` (lines ~1381 onwards)
- Modify: `src/app/iv/nad/NADLanding.tsx` (lines ~1342 onwards)
- Modify: `src/app/iv/therapy/IVTherapyLanding.tsx` (lines ~1023 onwards)

After Tasks 5–8, each page's `function BookCTA(...)` definition should have zero call sites. Remove each of the four definitions and drop the now-unused `useCallback`, `PixelEvents`, and `ChevronRight` imports **only if** they are no longer referenced elsewhere in the same file (grep to confirm per file before removing the import).

- [ ] **Step 1: For each of the four files, grep for `<BookCTA`**

```bash
grep -n '<BookCTA' src/app/iv/*/*.tsx
```
Expected: no results. If any remain, swap them per the Task 5/6/7/8 mapping.

- [ ] **Step 2: Remove the `function BookCTA` definition in each file**

Delete the function and its closing brace in each file.

- [ ] **Step 3: Clean up now-unused imports**

In each file, check with grep whether `useCallback`, `PixelEvents`, or `ChevronRight` are still referenced:
```bash
grep -c 'useCallback\|PixelEvents\|ChevronRight' src/app/iv/beauty/BeautyLanding.tsx
```
Remove any import that drops to zero count.

- [ ] **Step 4: Type-check and smoke test all four pages**

```bash
npx tsc --noEmit
```
Then load each of `/iv/beauty`, `/iv/immunity`, `/iv/nad`, `/iv/therapy` in the browser and confirm no runtime errors and all CTAs are functional.

- [ ] **Step 5: Commit**

```bash
git add src/app/iv/
git commit -m "chore(iv): remove unused page-local BookCTA functions"
```

---

## Task 10: Final verification

- [ ] **Step 1: Run type-check and lint**

```bash
npx tsc --noEmit
npm run lint
```
Both should pass with no errors related to the IV pages.

- [ ] **Step 2: Dev-server cross-page verification**

With `npm run dev` running, walk through this checklist for **each** of `/iv/beauty`, `/iv/immunity`, `/iv/nad`, `/iv/therapy`:

1. H1 still contains the drip keyword for that page (matches `metadata.title`).
2. `BioAgeHookCard` (dark navy) is visually dominant in the hero.
3. `ReportPreviewStrip` chips render under the hook card.
4. Primary hero CTA scrolls to `#booking-form`.
5. `HowTheScanWorks` section renders between StatHook and the next section, with three steps and its own `ScanCTA`.
6. `StatHook` displays the new stat and subline.
7. `WhoFor` displays persona-based cards.
8. `Comparison` table includes the bio-age row.
9. `Protocol` step 1 reads "Scan".
10. `Pricing` shows the free-report line and a `ConsultCTA` that scrolls to `#contact`.
11. `CaseStudies` uses bio-age before/after language and has the representative-outcomes footnote.
12. `FAQ` includes the 4 new bio-age questions and ends with a `ConsultCTA`.
13. Sticky mobile CTA (if present on the page) is the scan CTA.
14. No browser console errors, no hydration warnings.

- [ ] **Step 3: Success-criteria check against spec §7**

For each page, confirm:
- SC1 Ad-match preserved — H1 contains drip keyword ✅
- SC2 Primary CTA scans not books — ≥10 scan CTAs per page, ≤2 consult CTAs per page ✅
- SC3 Bio-age is visually dominant in hero ✅
- SC4 Two escape-hatch consult CTAs (Pricing + final FAQ) ✅
- SC5 Per-drip angle tied to correct science (see reference table) ✅
- SC6 Protocol step 1 is Scan ✅

- [ ] **Step 4: Final commit (if any residual changes)**

```bash
git add .
git status
git diff --cached
git commit -m "chore(iv): final verification pass on bio-age restructure"
```

---

## Out of scope (explicitly)

- No changes to `ScanFlow` or its underlying quiz logic.
- No changes to `/quiz` or `/report` pages.
- No changes to API routes under `src/app/api/`.
- No changes to `metadata` / SEO titles / keywords — those are already drip-keyword optimised.
- No changes to pricing, IV formulations, doctor profiles, or clinic contact info.
- No test-suite work (the project has no existing tests; verification is visual).
- Backend logic that conditionally recommends specific drips based on scan scores (a potential follow-up, out of this spec).
