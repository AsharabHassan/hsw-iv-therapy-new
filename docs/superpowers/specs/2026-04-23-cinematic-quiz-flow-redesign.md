# Cinematic Quiz Flow Redesign — Design Spec

**Date:** 2026-04-23
**Status:** Approved for implementation
**Scope:** Redesign the quiz experience from a linear question-stepper into a 9-stage cinematic biological assessment. Applies to all quiz entry points: generic (`/quiz`), lens quizzes (`/iv/immunity`, `/iv/beauty`, `/iv/nad`, `/iv/therapy`), and goal quizzes.

---

## Goal

Transform the quiz from a form-filling experience into a "biological scanning" experience that *feels* like a premium medical diagnostic tool. Increase completion rate and perceived value of the resulting report by theatricalising the analysis between question clusters.

## Non-goals

- Changing the questions themselves (handled in the lens-quiz spec from 2026-04-23)
- Changing the scoring algorithms
- Changing the report page (handled separately)
- Adding real-time biomarker API integrations (the biomarker values shown during scanning are representative/illustrative, not computed)

## Architecture

### Visual identity: Premium Biotech

- **Palette:** Navy (`#0f1729`) base with gold (`#C4922A`, `#e6c068`) accents, blue-tinged cyan particles for variety
- **Typography:** Existing Playfair Display for headings, SF Mono / system mono for biomarker readouts, existing Inter for body text
- **Motion language:** Slow 3D-rotating DNA helix, beam scanning on a 2.8s cycle, pulse rings on a 3s cycle, staggered entrance animations at 150ms spacing, progress counters eased with `cubic-bezier(0.2, 0.8, 0.3, 1)`
- **Surface treatment:** Glassmorphic cards (`backdrop-filter: blur(20px)`, `rgba(255,255,255,0.03)` background, `rgba(255,255,255,0.06)` border) over the navy gradient

### Nine-stage flow

1. **Opening Ceremony** (≈4s) — Black void. Particles scatter on screen then assemble into a central DNA helix. Title "Preparing your biological scan" fades in. Dissolves into Phase 1.

2. **Phase 1 · Foundation** (3 questions) — Baseline resilience questions. Ambient background: slow drifting DNA helix at ≈20% opacity, few gold particles. Progress label top-left: "Phase 01 · Foundation". Thin progress bar top of screen.

3. **Scan Interlude 1** (≈3s) — Full cinematic scanning moment. The approved Premium Biotech design: rotating DNA, scanning beam, live biomarker readouts, counter, HUD brackets. Reveals a micro-finding contextual to Phase 1 (e.g., "Infection resistance: moderate"). Auto-advances.

4. **Phase 2 · Lifestyle** (3 questions) — Sleep, stress, exercise. Background intensity increases: more gold particles, slightly faster helix rotation. Progress: 33% → 66%.

5. **Scan Interlude 2** (≈3s) — Second cinematic scan. Different biomarkers in focus than Interlude 1 (e.g., cortisol, HRV). Reveals a finding from Phase 2 (e.g., "Stress signature identified").

6. **Phase 3 · Deep Markers** (2 questions) — Remaining risk/lifestyle questions. Background is at peak ambient intensity.

7. **Final Convergence** (≈5s) — The climax. All biomarkers converge. Counter ticks to 100%. DNA locks in, pulse rings intensify, final title reveal: "Biological signature complete." Half-second hold on the complete state before next stage.

8. **Lead Capture** — Scan stays at 100% in the background (slow rotating helix, frozen biomarker readouts). Form overlay: "Your scan is ready. Where should we send it?" Name, email, phone fields.

9. **Generating Report** (≈3s) — Data-stream transition effect. Biomarkers scroll past in vertical columns. Final "Report compiled" then router.push("/report").

### Runtime budget

| Stage | Target duration |
|---|---|
| Opening ceremony | 4s |
| Phase 1 (3 Qs × ~15s) | 45s |
| Interlude 1 | 3s |
| Phase 2 (3 Qs × ~15s) | 45s |
| Interlude 2 | 3s |
| Phase 3 (2 Qs × ~15s) | 30s |
| Final convergence | 5s |
| Lead capture (form) | ~30s |
| Report transition | 3s |
| **Total** | **≈2 min 45s** |

Users can advance scans with tap/click if they've seen enough. Interludes never block the user from proceeding.

## Segmentation logic

Phase boundaries vary by quiz mode:

| Mode | Questions | Phase 1 | Phase 2 | Phase 3 |
|---|---|---|---|---|
| Immunity lens | 8 (iq1–iq8) | iq1, iq2, iq8 (Foundation) | iq3, iq4, iq5 (Lifestyle) | iq6, iq7 (Deep) |
| Beauty lens | 9 (sq0 + sq1–sq8) | sq0, sq1, sq3 (Foundation) | sq5, sq6, sq8 (Lifestyle) | sq2, sq4, sq7 (Deep) |
| Cellular lens | 8 (cq1–cq8) | cq1, cq2, cq7 (Foundation) | cq3, cq4, cq5 (Lifestyle) | cq6, cq8 (Deep) |
| Composite | 12 (4/lens) | 4 immune Qs (Immune phase) | 4 skin Qs (Skin phase) | 4 cellular Qs (Cellular phase) |
| Generic | 9 | q1, q3, q4 (Foundation) | q5, q7, q8 (Lifestyle) | q9, q10, q16 (Deep) |
| Goal | 6+ Q | First third | Middle third | Last third |
| Goal | 3–5 Q | First half (Foundation) | — | Second half (Deep) |
| Goal | 1–2 Q | All questions (single phase) | — | — |

For 3–5 question goal quizzes, the flow becomes: opening → Phase 1 → Interlude 1 → Phase 3 → Final Scan → Lead Capture (skips Phase 2 + Interlude 2). For 1–2 question goal quizzes: opening → single phase → Final Scan → Lead Capture (skips all interludes).

For composite, the three phases are renamed: **Phase 01 · Immune Signature**, **Phase 02 · Skin Signature**, **Phase 03 · Cellular Signature**.

Each phase's scan interlude reveals a finding keyed to the phase's worst-scoring answer within that cluster (so the copy feels specific).

### Finding templates

Findings are pulled from a lookup table by phase + answer pattern. Examples:

| Phase | Worst pattern | Finding |
|---|---|---|
| Foundation (immunity) | 6+ infections/year | "Elevated inflammaging risk · 3 markers detected" |
| Lifestyle (immunity) | <6h sleep + high stress | "Cortisol-immune pathway flagged" |
| Deep (immunity) | Smoking + BMI>30 | "Cumulative load signature · High priority" |
| Foundation (beauty) | Fitzpatrick I/II + extensive sun | "Photoaging pattern · Advanced" |

Findings are display-only — they don't change the score. The spec ships with ~24 finding templates (3 phases × ~8 pattern variants).

## Component architecture

New files:

| File | Responsibility |
|---|---|
| `src/components/quiz/flow/OpeningCeremony.tsx` | Stage 1 — DNA assembly + title reveal |
| `src/components/quiz/flow/PhaseBackground.tsx` | Ambient background for question phases (drifting helix + particles, intensity prop) |
| `src/components/quiz/flow/PhaseLabel.tsx` | Top-left phase indicator + thin progress bar |
| `src/components/quiz/flow/ScanInterlude.tsx` | Stages 3, 5, 7 — the cinematic scanning moment. Props: `variant: "interlude" \| "final"`, `finding: string`, `biomarkers: Biomarker[]` |
| `src/components/quiz/flow/ReportTransition.tsx` | Stage 9 — data stream to /report |
| `src/components/quiz/flow/DNAHelix.tsx` | Reusable rotating DNA (SVG-based, supports `speed` and `opacity` props) |
| `src/components/quiz/flow/ScanParticles.tsx` | Reusable ambient particles (props: `count`, `colors`) |
| `src/components/quiz/flow/BiomarkerReadout.tsx` | Single biomarker row with bar fill + typing effect |
| `src/lib/quizPhasing.ts` | Segmentation logic — maps quiz mode + question IDs to phases; provides findings for a given set of answers |

Modified files:

| File | Change |
|---|---|
| `src/components/quiz/ScanFlow.tsx` | Refactor phase state machine from `"quiz" \| "lead_capture" \| "processing"` to the 9-stage state machine. Delegate visual rendering to flow components. Keep answer-capture and scoring logic as-is. |
| `src/app/globals.css` | Add keyframes for the new animations: `helixRotate`, `beamSweep`, `pulseRing`, `particleFloat`, `gridPan`, `barFill`, `progFill`, `labelCycle`, `dataStream`, `phasePulse`. Also reduced-motion overrides. |

### State machine

```typescript
type FlowStage =
  | "opening"
  | "phase-1" | "interlude-1"
  | "phase-2" | "interlude-2"
  | "phase-3" | "final-scan"
  | "lead-capture"
  | "generating";

// Advance rules
opening       → phase-1          (auto after 4s, or tap)
phase-N       → interlude-N      (when all phase-N questions answered)
interlude-N   → phase-(N+1)      (auto after 3s, or tap)
phase-3       → final-scan       (when all phase-3 questions answered)
final-scan    → lead-capture     (auto after 5s — no tap bypass)
lead-capture  → generating       (on form submit)
generating    → router.push(/report)  (auto after 3s)
```

Back navigation allowed within phases (same-phase question-to-question). Interludes and the final scan are forward-only — the "scanning moment" would be broken by going back.

## Data flow

The existing answer capture in `ScanFlow.tsx` continues unchanged. After each answer, instead of auto-advancing to the next question or showing a micro-reveal, the state machine evaluates whether the phase is complete. If yes → interlude. If no → next question within the phase.

The interlude reads the current `answers` Map, computes the phase's finding via `quizPhasing.ts`, and renders.

Biomarker values shown during interludes are illustrative. They're generated deterministically from the user's answers (e.g., stressed/sleep-deprived answers produce elevated IL-6 values, rested answers produce normal values). This keeps the display honest without claiming a clinical measurement.

The `quizPhasing.ts` module exports:

```typescript
type Biomarker = { key: string; value: string; status: "normal" | "elevated" | "low" };

function getPhaseQuestions(mode: QuizMode, phase: 1 | 2 | 3): string[];
function getPhaseLabel(mode: QuizMode, phase: 1 | 2 | 3): string;
function getPhaseFinding(mode: QuizMode, phase: 1 | 2 | 3, answers: Map<string, QuizAnswer>): string;
function getPhaseBiomarkers(mode: QuizMode, phase: 1 | 2 | 3, answers: Map<string, QuizAnswer>): Biomarker[];
```

## Accessibility & performance

### `prefers-reduced-motion`

When set:
- No particles rendered (not just hidden — not mounted)
- DNA helix shows as a static SVG, no rotation
- Scanning beam hidden
- Pulse rings hidden
- Biomarker bars fill in 50ms instead of 1.6s
- Interludes auto-advance at 1s instead of 3s (the user can't enjoy the motion, so don't waste their time)
- Counter shows final value immediately

### Performance budget

- DNA helix uses SVG with CSS transforms only (no canvas, no heavy reflow)
- Particle count capped at 18 total on any given screen
- Opening/interlude/final-scan components are lazy-loaded via `dynamic(() => import(...), { ssr: false })` so they don't bloat initial JS
- All animations use `transform` / `opacity` — no `width`/`top` animations that trigger layout
- 60fps target on mid-range mobile (tested at iPhone 12-equivalent). Degrade to 30fps ambient on detected low-end devices (disable pulse rings)

### Mobile

- Scan interludes fill the full viewport on mobile (the cinematic moment deserves the screen)
- Question cards keep their existing responsive sizing
- Touch-target rules preserved (44px minimum)
- No horizontal scroll introduced

## Backwards compatibility

- The quiz's existing `onComplete` contract with the report page is unchanged: after `generating`, the same sessionStorage payload is written, and `/report` behaves identically
- Existing goal-mode quizzes continue to work — they get the dynamic phase segmentation
- The old `MICRO_REVEALS` system is replaced by interludes (no longer used). The old `CaseStudy` card flow is also replaced — case studies move to the report page if they're needed (but that's out of scope for this spec)

## Open questions (resolved during brainstorm)

- ~~Scope: visual overlay, rhythm redesign, or full cinematic?~~ → **Rhythm redesign**
- ~~Tone: clinical, cellular wonder, or premium biotech?~~ → **Premium Biotech**
- ~~Ambient density during questions?~~ → **Subtle (20% opacity helix, few particles)**
- ~~Finding copy source?~~ → **Lookup table keyed by phase + answer pattern, ~24 templates**
- ~~Reduced-motion strategy?~~ → **Fully static fallback + shorter auto-advance**

## Success criteria

1. Quiz completion rate ≥ current baseline (no regression from added ceremony time)
2. User can skip any interlude with a tap — never forced to wait
3. Build compiles with 0 TypeScript errors
4. Lighthouse performance score ≥ 85 on `/iv/immunity` (mobile)
5. `prefers-reduced-motion` users see a functionally equivalent quiz
6. All 4 IV landing pages + `/quiz` + goal-mode routes all use the new flow

## Out of scope for this spec

- Adding new questions or changing scoring
- Chat/LLM integration during the quiz
- Sound design (the scan moments would benefit from subtle audio, but that's a separate decision)
- A/B testing infrastructure
- Pre-rendered video animations (all animations are CSS/SVG)
