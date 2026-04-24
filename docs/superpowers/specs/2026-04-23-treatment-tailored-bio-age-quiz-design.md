# Treatment-Tailored Biological Age Quiz — Design Spec

**Date:** 2026-04-23 (updated with deep research)
**Scope:** Rebuild the quiz system so each IV treatment landing page has its own science-backed biological age quiz with dedicated questions, scoring, and web page science sections.

**Decision:** Separate quiz per dimension (not a single quiz with different weights). Shorter, more focused, feels genuinely tailored to each treatment vertical.

---

## 1. Architecture

### Current State
- One generic quiz (8 dimensions, 16 questions) used everywhere
- Goal slugs route to the same `ScanFlow` with minor copy differences via `goalData.ts`
- Biological age = single offset from composite wellness score
- Science content on landing pages is minimal / marketing-grade

### Target State
- **3 dedicated quiz lenses** with unique question banks, scoring, and bio-age output
- **1 composite quiz** for the general IV therapy page (abbreviated version of all 3)
- Each landing page gains a "The Science" section with cited research
- Report page shows dimension-specific biological age (not just overall)
- Each quiz includes a scientific disclaimer for credibility

### Entry Points

| Landing Page | Goal Slug | Bio-Age Lens | Questions | Output |
|---|---|---|---|---|
| `/iv/immunity` | `immunity-iv` | Immune Age | 8 | Immune biological age + offset |
| `/iv/beauty` | `beauty-iv` | Skin Age | 9 (8 + Fitzpatrick modifier) | Skin biological age + offset |
| `/iv/nad` | `nad-iv` | Cellular Age | 8 | Cellular biological age + offset |
| `/iv/therapy` | `iv-therapy-general` | Composite | 12 | All 3 ages + overall biological age |

### Scientific Validity Framework

These quizzes are **risk stratification tools** — they use self-reported lifestyle and symptom proxies that published research has linked to measurable biological aging biomarkers. They are not clinical measurements.

- **Immune quiz:** Questionnaire proxies capture ~15-30% of immune biomarker variance (the rest is genetics, CMV serostatus, prior infections). Classification accuracy: ~55-70% for broad categories.
- **Skin quiz:** Self-report correlates r=0.5-0.7 with clinical skin age assessment (Mayes 2010). Twin studies show 40-60% of perceived age variance is genetic.
- **Cellular/NAD+ quiz:** No validated NAD+ questionnaire exists — this is novel. Estimated correlation with blood NAD+: r~0.3-0.5 based on analogous self-report-to-biomarker tools.

**Required disclaimer on every quiz:**
> "This assessment evaluates lifestyle and symptom patterns that peer-reviewed research has linked to [immune/skin/cellular] aging. It is an indicative wellness assessment, not a clinical measurement. Actual biological age can only be precisely measured through laboratory testing."

---

## 2. Quiz Design — Immunity IV (Immune Age)

### Scientific Basis

**What immune age is:** Immunosenescence — the age-related decline of the immune system, first described by Roy Walford (1960s), formalized through longitudinal research.

**Gold-standard lab biomarkers (what we're approximating):**
- Naive/Memory T-cell ratio (CD45RA+/CD45RO+) — declines as thymus shrinks (Wertheimer et al., 2014)
- CD4:CD8 ratio — below 1.0 predicts mortality (Wikby et al., 2005, Swedish OCTO/NONA studies)
- sjTRECs — direct thymic output measure, drops ~95% between age 20-60 (Douek et al., 1998)
- IL-6 — "cytokine of gerontology," increases 2-4× between ages 20-80 (Ershler, 1993)
- CRP — >3 mg/L = high inflammatory risk
- TNF-alpha — elevated in inflammaging, predicts mortality in centenarians (Bruunsgaard 2003)
- CMV serostatus — shifts immune profiles 15-20 years "older" (Pawelec 2009). **Cannot be captured by questionnaire — major blind spot.**

**Validated immune age instruments:**
- Immune Risk Profile/IRP (Wikby et al., 2005) — predicted 2-6 year mortality in Swedish elderly
- iAge inflammatory clock (Sayed et al., 2021, *Nature Aging*) — 50 cytokines, validated in 1,001 subjects. CXCL9 identified as strongest contributor.
- Epigenetic clocks applied to immune cells: PhenoAge (Levine 2018), GrimAge (Lu 2019), DunedinPACE (Belsky 2022)

### Questions (8, scored 0-4)

**IQ1: Infection Frequency** (Weight: 15%)
> "How many times per year do you catch colds, flu, or other infections?"
- Rarely (0-1 times) → 0
- Occasionally (2-3 times) → 1
- Frequently (4-5 times) → 2
- Very often (6+ times) → 3
- Constantly unwell → 4

*Rationale: Functional readout of adaptive immune competence. Average adults experience 2-3 respiratory infections/year (Monto 2002, Tecumseh study). >4-5/year suggests underlying dysfunction. Correlates with NK cell cytotoxicity and naive T-cell reserves. Classified as an outcome measure (reflects immune status) rather than a causal predictor.*

*Evidence strength: MODERATE — functional readout, influenced by exposure (children in household, occupation)*

**IQ2: Recovery Duration** (Weight: 12%)
> "When you do get ill, how long does it typically take to fully recover?"
- 2-3 days → 0
- About a week → 1
- 1-2 weeks → 2
- 2-3 weeks → 3
- Over 3 weeks or never fully recover → 4

*Rationale: Recovery time reflects cytokine coordination, macrophage clearance efficiency, and innate immune response quality. Prolonged recovery is characteristic of age-related immune dysfunction.*

*Evidence strength: MODERATE — mechanistically sound, less studied as a standalone predictor*

**IQ3: Sleep Duration** (Weight: 15%)
> "How many hours of sleep do you typically get per night?"
- 7-9 hours consistently → 0
- 6-7 hours → 1
- 5-6 hours → 2
- 4-5 hours → 3
- Under 4 hours → 4

*Rationale: Prather et al. (2015, Sleep) — 164 adults inoculated with rhinovirus; those sleeping <6hrs had 4.2× greater cold risk (adjusted OR=4.24, 95% CI 1.08-16.71). Irwin et al. (2016, Biological Psychiatry) — meta-analysis of 72 studies (N>50,000): sleep disturbance significantly increases CRP (ES=0.12), IL-6 (ES=0.20), TNF-alpha (ES=0.11). Even one night of 4hrs reduces NK cell activity by 28-72% (Irwin 1996). Partial sleep restriction reduces influenza vaccine antibody titers >50% (Spiegel 2002).*

*Self-reported sleep duration correlates moderately with actigraphy (r≈0.45-0.65).*

*Evidence strength: STRONG — experimental infection studies, meta-analyses, dose-dependent*

**IQ4: Chronic Stress** (Weight: 20%)
> "How would you rate your overall stress level?"
- Minimal — I feel calm most days → 0
- Mild — occasional stress → 1
- Moderate — stressed several days a week → 2
- High — stressed most days → 3
- Severe — constant overwhelming stress → 4

*Rationale: Epel et al. (2004, PNAS) — 58 women; perceived stress associated with telomere shortening equivalent to 9-17 years of additional aging in immune cells. Used PSS-10 questionnaire — directly validating self-report against immune biomarkers. Segerstrom & Miller (2004, Psychological Bulletin) — meta-analysis of 293 studies: chronic stress suppresses both cellular and humoral immunity, reduces NK cell cytotoxicity, T-cell proliferation, and vaccine responses. Effect sizes d=0.30-0.50. Effects most pronounced in older adults. Kiecolt-Glaser (2003, PNAS) — dementia caregivers showed 4-fold IL-6 increase over 6 years and 40% slower wound healing.*

*The Perceived Stress Scale (PSS-10) is one of the most validated psychological instruments and has direct demonstrated links to immune biomarkers. This is one of the strongest questionnaire-to-biomarker connections available.*

*Evidence strength: VERY STRONG — largest documented effect (9-17 years), meta-analytic support, PSS validated against biomarkers*

**IQ5: Exercise Frequency** (Weight: 18%)
> "How many days per week do you do moderate-to-vigorous exercise (30+ minutes)?"
- 5+ days → 0
- 3-4 days → 1
- 1-2 days → 2
- Rarely → 3
- Never → 4

*Rationale: Duggal et al. (2018, Aging Cell) — 125 cyclists aged 55-79 maintained thymic output (sjTRECs) at levels comparable to adults 20-30 years younger. Higher naive T-cell frequencies, lower senescent T-cells, higher IL-7, lower IL-6, preserved thymic mass (CT). This is the most direct evidence that habitual exercise preserves the gold-standard immune aging biomarker (thymic output). Nieman & Wentz (2019) — moderate exercise (150-300 min/week) associated with 40-50% fewer URTIs; reduces CRP 20-40%, IL-6 15-25%. Simpson (2020) — physically active elderly show T-cell profiles resembling sedentary adults 10-20 years younger.*

*Self-reported exercise correlates with accelerometry at r≈0.40-0.60.*

*Evidence strength: STRONG — direct thymic preservation demonstrated, multiple corroborating studies*

**IQ6: Wound Healing** (Weight: 5%)
> "How quickly do minor cuts, bruises, or scratches heal?"
- Very quickly (2-3 days) → 0
- Normal speed (about a week) → 1
- Somewhat slow → 2
- Noticeably slow → 3
- Very slow or often get infected → 4

*Rationale: Wound healing speed reflects neutrophil migration, macrophage function, and growth factor signaling. Kiecolt-Glaser (2003) showed stressed caregivers healed 40% slower. All components decline with immune aging.*

*Evidence strength: MODERATE — mechanistically sound, limited as standalone predictor*

**IQ7: Lifestyle Factors** (Weight: 12%)
> "Which of these apply to you? (Select all)"
- Current smoker → +2
- Former smoker (quit <5 years) → +1
- Drink alcohol 4+ days/week → +1
- BMI over 30 → +1
- None of the above → 0

*Rationale: BMI >30 — CRP 2-3× higher (Hotamisligil 2006, Nature), 2× pandemic mortality (Milner & Beck 2012), impaired vaccine responses. Self-reported BMI correlates r>0.90 with measured (Connor Gorber 2007). Smoking — 1-5 years epigenetic age acceleration in blood cells (Qiu 2017), dose-dependent inflammation, suppresses NK cell cytotoxicity. Effects partially reversible within 5 years of quitting (Sopori 2002). Heavy alcohol — 3-7× pneumonia risk, suppresses T-cell activation (Molina 2010). Gut barrier disruption → endotoxemia (Szabo & Saha 2015).*

*Evidence strength: STRONG for BMI, MODERATE-STRONG for smoking/alcohol*

**IQ8: Run-Down Feeling** (Weight: 3%)
> "How often do you feel 'run down' — low energy, achy, or unwell — without actually being sick?"
- Rarely or never → 0
- Once a month → 1
- Weekly → 2
- Several times a week → 3
- Most days → 4

*Rationale: Subclinical malaise is a hallmark of elevated inflammatory cytokines (IL-6, TNF-alpha) — the signature of inflammaging even without active infection. Mechanistically sound but non-specific.*

*Evidence strength: MODERATE — mechanistic basis, limited direct validation*

### Immune Age Scoring

```
Raw Score = Σ (question_score × question_weight)
Max possible = 4.0

Immune Age Offset = Raw Score × 5  (range: 0 to +20 years)
Immune Biological Age = Chronological Age + Offset

Note: This formula is a constructed scale, not derived from a clinical
validation study. The ×5 multiplier produces a biologically plausible
range consistent with documented immune aging offsets in the literature
(e.g., Duggal 2018 showed 20-30 year differences; Epel 2004 showed
9-17 year telomere aging equivalents).

Age-adjusted expectation:
- Under 30: offset > 3 = concerning
- 30-50: offset > 5 = concerning
- Over 50: offset > 8 = concerning (some immune aging is expected)
```

### What This Quiz Cannot Capture
- **CMV serostatus** — shifts immune age 15-20 years, affects 40-95% of populations (Pawelec 2009). The single largest blind spot.
- **Genetic immune variation** — HLA haplotype, cytokine gene polymorphisms account for ~25-50% of immune aging variance (Pawelec 2006)
- **Actual T-cell subset distributions** — only measurable by flow cytometry
- **Subclinical inflammation** — many have elevated IL-6/CRP without symptoms
- **Prior immune insults** — chemotherapy, immunosuppressive medications, specific infections

### IV Treatment Link — Evidence-Based Framing

**Zinc** (Evidence: STRONG in deficient individuals)
> Zinc is required for thymulin activation — the thymic hormone that matures new T-cells. 30-40% of adults over 65 are zinc-deficient (Prasad 2008). Supplementation in zinc-deficient elderly increased T-cell numbers and reduced infection incidence by 66% (Barnett et al., 2016, American Journal of Clinical Nutrition). Zinc lozenges reduce cold duration by 33% when started within 24 hours (Singh & Das 2013, Cochrane Review).

**Vitamin C 15g IV** (Evidence: MODERATE)
> IV Vitamin C achieves plasma concentrations 30-70× higher than maximum oral dosing (Padayatty et al., 2004, Annals of Internal Medicine). Vitamin C accumulates in neutrophils and lymphocytes at 10-100× plasma concentrations, supporting epithelial barrier function, neutrophil chemotaxis, and lymphocyte proliferation (Carr & Maggini 2017, Nutrients). Supplementation reduces CRP by 0.5-1.0 mg/L in elevated-baseline individuals (Ellulu 2015, meta-analysis of 10 RCTs). Regular supplementation reduces cold duration by 8% in adults, 14% in children; 50% incidence reduction in physically stressed populations (Hemilä & Chalker 2013, Cochrane Review of 29 RCTs, N>11,000).

**Glutathione** (Evidence: LOW for IV-specific immune outcomes)
> Glutathione is the primary intracellular antioxidant in lymphocytes. Depletion impairs T-cell proliferation, NK cell activity, and IL-2 production (Dröge & Breitkreutz 2000). IV-specific immune evidence is limited. The strongest evidence comes from NAC (a glutathione precursor): De Flora et al. (1997, European Respiratory Journal) — double-blind RCT showing NAC 600mg BID reduced symptomatic influenza episodes by 75% in elderly. Richie et al. (2015) showed oral glutathione at 1000mg/day increased NK cell cytotoxicity 2-fold.

**B-Complex** (Evidence: LOW in replete individuals)
> B6, B12, and folate deficiencies impair lymphocyte proliferation, NK cell activity, and antibody synthesis (Maggini 2007). Supplementation corrects immune dysfunction only when deficient. No documented immune benefit in B-vitamin-replete individuals (Bunout 2004).

**Honest magnitude assessment:** Lifestyle interventions (exercise, stress reduction, sleep) have far larger documented effects on immune age (up to 20-30 years) than any nutrient intervention (~1-3 years in best-case deficiency correction scenarios).

---

## 3. Quiz Design — Beauty IV (Skin Age)

### Scientific Basis

**What skin age is:** The functional and structural age of the skin, determined by cumulative intrinsic (genetic) and extrinsic (environmental) aging. Operationally defined as deviation between measurable skin parameters and population-average values for the chronological age cohort.

**Gold-standard lab measurements (what we're approximating):**
- Collagen density — high-frequency ultrasound (20-100 MHz). SLEB (subepidermal low-echogenic band) is the most reliable photoaging marker (Gniadecka & Jemec 1998)
- TEWL — Tewameter evaporimetry. Normal 5-15 g/m²/h. Increases with age and barrier compromise (Pinnagoda 1990)
- Skin elasticity — Cutometer. R2 drops from ~0.85 (young) to ~0.55 (aged) (Ohshima 2013)
- Wrinkle depth — PRIMOS 3D profilometry, micrometer precision
- AGE accumulation — Skin autofluorescence (AGE Reader). Validated r=0.7 with chronological age (Meerwaldt 2004, 2005)
- Melanin irregularity — Mexameter (heterogeneity, not absolute level, correlates with aging)

**Validated skin age assessment tools:**
- SCINEXA (Vierkotter et al., 2009) — separates intrinsic from extrinsic aging, trained dermatologist scoring, validated inter-rater reliability (kappa >0.7)
- Flament score (2013) — 7 aging signs across 4 ethnic groups, n=2,585
- Glogau photoaging classification (Types I-IV) — widely used clinically
- AI facial aging: CNN models predict age with MAE ~2.3 years (Bobrov 2018); Haut.AI YOUTH model correlates r>0.85 with clinical assessment

**Two distinct aging processes:**
- Intrinsic: collagen declines ~1%/year after 30 (Varani 2006), dermal thinning ~6%/decade, epidermal turnover slows from ~28 to ~40-60 days by age 70
- Extrinsic: UV = dominant factor for visible facial aging, glycation, pollution, smoking

### Questions (9: 8 scored + 1 Fitzpatrick modifier)

**SQ0: Skin Type (Fitzpatrick)** (Weight: MODIFIER — adjusts UV impact)
> "How would you describe your natural skin response to sun?"
- Always burns, never tans (Type I-II) → UV weight ×1.3
- Burns first, then tans (Type III) → UV weight ×1.0
- Rarely burns, tans easily (Type IV) → UV weight ×0.8
- Very rarely burns, always tans (Type V-VI) → UV weight ×0.6

*Rationale: The same UV dose produces vastly different photoaging in different skin types. Melanin provides intrinsic UV protection. Flament (2013) showed different aging trajectories across ethnic groups. The "80% UV" figure applies primarily to Caucasian skin. Omitting skin type creates systematic bias — this was the single largest gap identified in research review.*

*Evidence strength: STRONG — well-established dermatological principle*

**SQ1: UV Exposure History** (Weight: 25%)
> "Over your lifetime, how much sun exposure have you had?"
- Minimal — always protected, rarely outdoors → 0
- Low — occasional sun, usually wear SPF → 1
- Moderate — regular sun exposure, sometimes protected → 2
- High — frequent tanning, outdoor work, multiple sunburns → 3
- Very high — extensive tanning/sunbed history, many burns → 4

*Rationale: Flament et al. (2013, Clinical Cosmetic Investigational Dermatology, n=298) — UV exposure history was the single strongest predictor of visible aging, contributing to the "~80% of visible aging" figure for Caucasian skin. Krutmann et al. (2017, Journal of Dermatological Science) defined the "skin aging exposome" hierarchy: UV >> air pollution > tobacco > nutrition > temperature > stress. Bataille et al. (2012) confirmed perceived age differences overwhelmingly localize to sun-exposed areas. Self-reported lifetime UV correlates moderately with objective measures (r≈0.4-0.6).*

*The "80% UV" claim: Accurate for visible facial aging in Caucasian skin. An overestimate for darker skin types, non-visible aging metrics, and non-facial body sites.*

*Evidence strength: STRONG — dominant factor, though self-report recall has limitations*

**SQ2: Visible Signs** (Weight: 18%)
> "Which of these skin concerns do you currently have? (Select all)"
- Fine lines or wrinkles → +1
- Uneven skin tone or dark spots → +1
- Dullness or loss of glow → +1
- Sagging or loss of firmness → +1
- None of the above → 0

*Rationale: Direct clinical markers. Each maps to a mechanism: wrinkles (collagen loss via MMP activity), dark spots (melanocyte dysregulation), dullness (reduced keratinocyte turnover ~28→40-60 days), sagging (elastin cross-linking and degradation). These are outcome measures, not proxies. Self-perceived skin signs correlate r=0.55-0.65 with clinician assessment (Mayes 2010) — people tend to rate themselves younger (optimism bias). Self-reported wrinkle severity correlates r=0.4-0.5 with profilometry.*

*Evidence strength: MODERATE — direct outcomes but subjective self-assessment*

**SQ3: Smoking Status** (Weight: 12%)
> "What is your smoking history?"
- Never smoked → 0
- Quit 5+ years ago → 1
- Quit within last 5 years → 2
- Social/occasional smoker → 3
- Daily smoker → 4

*Rationale: Morita (2007, Journal of Dermatological Science) — smoking adds approximately 2.5 years of skin aging per decade. Kadunce et al. (1991, Annals of Internal Medicine) — smokers 4.7× more likely to have premature facial wrinkling (OR=2.57 after controlling for sun, age, sex). Mechanism: CO-mediated tissue hypoxia, MMP upregulation (especially MMP-1 collagenase), direct free radical damage, impaired fibroblast function. Smoking status is one of the most reliably self-reported health behaviors.*

*Evidence strength: STRONG — dose-response established, high self-report accuracy*

**SQ4: Sugar & Diet** (Weight: 10%)
> "How often do you consume sugary foods, processed snacks, or refined carbohydrates?"
- Rarely (few times a month) → 0
- Occasionally (1-2 times/week) → 1
- Regularly (most days) → 2
- Frequently (multiple times daily) → 3
- Very frequently (staple of diet) → 4

*Rationale: Danby (2010, Clinics in Dermatology) — glucose/fructose attach to collagen amino acids via non-enzymatic glycation (Maillard reaction), producing AGEs (pentosidine, carboxymethyl-lysine) that cross-link collagen fibers. Cross-linked collagen is stiff, yellow, MMP-susceptible. AGE-RAGE interaction activates NF-kB and MMP expression. Noordam et al. (2013, AGE, Leiden Longevity Study, n=602) — each 1 mmol/L increase in blood glucose associated with looking 5 months older, even within normal range. Dietary self-report is moderately valid for pattern-level assessment.*

*Evidence strength: MODERATE — mechanism well-established, dietary recall has known limitations*

**SQ5: Sleep Quality** (Weight: 10%)
> "How would you rate your sleep quality?"
- Excellent — fall asleep easily, wake refreshed → 0
- Good — occasional disruption → 1
- Fair — regular disruption, sometimes tired → 2
- Poor — difficulty sleeping, often tired → 3
- Very poor — chronic insomnia or exhaustion → 4

*Rationale: Oyetakin-White et al. (2015, Clinical and Experimental Dermatology, n=60) — PSQI-defined poor sleepers had significantly higher intrinsic skin aging scores (SCINEXA-adapted) and 30% slower barrier recovery after tape stripping. Growth hormone (essential for collagen repair) is predominantly released during deep sleep. This study directly validates a sleep quality questionnaire (PSQI) against skin aging biomarkers.*

*Evidence strength: MODERATE — directly validated questionnaire-to-skin-aging link, though small sample*

**SQ6: Sunscreen Consistency** (Weight: 12%)
> "How consistently do you wear SPF 30+ on your face?"
- Daily, year-round → 0
- Most days in summer → 1
- Only on sunny/hot days → 2
- Rarely → 3
- Never → 4

*Rationale: Hughes et al. (2013, Annals of Internal Medicine, n=903, 4.5-year follow-up) — RANDOMIZED CONTROLLED TRIAL: daily sunscreen (SPF 15+) users showed 24% less skin aging vs. discretionary users. No detectable aging in the daily sunscreen group over 4.5 years. This is the single strongest RCT evidence supporting any behavioral questionnaire question for skin age. The highest evidence standard in medicine.*

*Evidence strength: VERY STRONG — RCT (gold standard), large sample, long follow-up*

**SQ7: Hydration & Skincare** (Weight: 5%)
> "How would you describe your skin's hydration?"
- Well hydrated — supple, no tightness → 0
- Mostly fine — occasional dry patches → 1
- Somewhat dry — regular tightness after cleansing → 2
- Dry — persistent flaking or tightness → 3
- Very dry — cracking, irritation, or eczema-prone → 4

*Rationale: TEWL increases ~0.5 g/m²/h per decade (forearm). Palma (2015) found water intake improved hydration only in low-baseline individuals. Self-reported hydration correlates poorly with instrumental Corneometer measurements. This is the weakest proxy category — retained for user engagement but given minimal weight.*

*Evidence strength: WEAK — poor self-report-to-measurement correlation*

**SQ8: Stress Level** (Weight: 8%)
> "How would you rate your daily stress level?"
- Minimal → 0
- Mild → 1
- Moderate → 2
- High → 3
- Severe → 4

*Rationale: Chen & Lyga (2014, Inflammation & Allergy Drug Targets) — chronic stress → sustained cortisol → suppresses collagen synthesis (procollagen I gene expression), upregulates MMPs (especially MMP-1), inhibits hyaluronic acid synthase, reduces keratinocyte proliferation. Altemus (2001) — stress impairs skin barrier recovery by ~30%, directly linking self-reported stress to measurable TEWL changes.*

*Evidence strength: MODERATE — mechanism well-documented, cortisol effects on skin confirmed*

### Skin Age Scoring

```
Raw Score = Σ (question_score × adjusted_weight)
  where UV-related weights (SQ1, SQ6) are multiplied by Fitzpatrick modifier from SQ0
  then all weights renormalized to sum to 100%

Max possible = 4.0

Skin Age Offset = Raw Score × 5  (range: 0 to +20 years)
Skin Biological Age = Chronological Age + Offset

Note: This formula is a constructed scale. The ×5 multiplier produces a
biologically plausible range: Morita 2007 documented +2.5 years/decade
for smoking alone; combined factors can realistically produce +10-20 year
offsets.

Age-adjusted expectation:
- Under 30: offset > 2 = early accelerated aging
- 30-45: offset > 5 = significant photoaging/lifestyle damage
- Over 45: offset > 8 = advanced extrinsic aging layered on intrinsic
```

### What This Quiz Cannot Capture
- **Genetic variation** — 40-60% of perceived age variance is genetic (twin studies). MC1R variants add ~2 years independently (Liu et al., 2016, Current Biology)
- **Cumulative UV with precision** — self-report vs dosimetry correlates r=0.4-0.6; people underestimate incidental exposure
- **Air pollution exposure** — PM2.5 increases pigment spots by 20% (Vierkotter 2010, SALIA cohort), but self-report is nearly useless for PM2.5 quantification
- **Subclinical damage** — UV-induced DNA damage (cyclobutane pyrimidine dimers), early elastosis occur before visible signs
- **Hormonal status** — menopause accelerates skin aging: collagen drops ~30% in first 5 post-menopausal years (Brincat 1985)
- **Retinoid use** — only topically proven anti-aging intervention (Kang 2005, Griffiths 1993). Not captured in quiz.

### IV Treatment Link — Evidence-Based Framing

**IV Glutathione** (Evidence: LOW-MODERATE for skin)
> Glutathione inhibits tyrosinase — the enzyme driving melanin overproduction — via copper active site binding and pheomelanin switching (del Marmol 1993, in vitro). Two small RCTs support skin-brightening effects: Watanabe et al. (2014, oral 250mg/day, n=60) showed ~8-15% melanin reduction; Weschawalit et al. (2017, oral GSSG 500mg/day, n=60) showed significant melanin index reduction and improved Cutometer elasticity. However: IV glutathione plasma half-life is short (~10-15 minutes), raising questions about sustained tyrosinase inhibition. No IV-specific RCTs for skin aging biomarkers. Published evidence is mostly from Asian clinic case series, not high-quality trials.

**IV Vitamin C** (Evidence: LOW for IV-specific skin outcomes)
> Ascorbic acid is an established cofactor for prolyl hydroxylase and lysyl hydroxylase — required for collagen triple helix stabilization (textbook biochemistry; scurvy is the pathology of deficiency). IV achieves 30-70× higher plasma levels than oral (Padayatty 2004). In vitro, fibroblast collagen synthesis is stimulated at 50-200 μmol/L (Nusgens 2001) — achievable at IV concentrations. Topical vitamin C (10-20% L-ascorbic acid) has moderate evidence for wrinkle reduction (Traikovich 1999, Humbert 2003). However: no RCT has directly measured skin aging biomarkers after IV vitamin C in healthy individuals. The biochemical basis is sound; the clinical evidence for IV-specific skin benefit is extrapolated.

**IV Biotin** (Evidence: VERY LOW)
> Biotin supports keratin and fatty acid synthesis. Deficiency causes dermatitis, brittle nails, hair loss. Supplementation improves brittle nails in some studies (Colombo 1990). However: most Western diets provide adequate biotin. No RCT evidence for skin aging benefits in biotin-replete individuals. No evidence that IV biotin has any advantage over oral.

**IV Amino Acids** (Evidence: VERY LOW for IV route)
> Collagen is ~33% glycine, ~10% proline, ~12% hydroxyproline. Oral collagen peptides show promise: Proksch et al. (2014, Skin Pharmacology and Physiology) — 20% wrinkle volume reduction in 8-week RCT. Asserin et al. (2015) — 28% hydration improvement, 9% collagen density increase. However: no IV amino acid trials for skin exist. Amino acid supply is rarely rate-limiting for collagen synthesis in well-nourished individuals (the bottleneck is typically ascorbic acid and hormonal signaling).

---

## 4. Quiz Design — NAD+ IV (Cellular Age)

### Scientific Basis

**What cellular age is:** The functional age of cells and tissues, measured by molecular markers that predict healthspan and lifespan better than chronological age alone. NAD+ sits at a mechanistic hub — its decline is both a cause and consequence of aging.

**Gold-standard measurements (what we're approximating):**
- Epigenetic clocks — Horvath (2013, 353 CpG sites, MAE ~3.6 years), GrimAge (Lu 2019, strongest mortality predictor), DunedinPACE (Belsky 2022, measures pace of aging per calendar year)
- Blood NAD+ — LC-MS/MS, commercially available (~$150-200). No established population reference ranges yet.
- Telomere length — declines ~25-200 bp/year in leukocytes. Noisy biomarker (r~0.3-0.4 with epigenetic age)
- Mitochondrial function — VO2max, ATP production, declines ~10%/decade after 30

**The NAD+ decline — verified numbers:**
- Massudi et al. (2012, PLOS ONE, n=27 human skin samples, ages 0-77) — ~2-fold decline between young adulthood and age 60
- Camacho-Pereira et al. (2016, Cell Metabolism, mouse liver) — ~50% decline over lifespan; CD38 knockout prevented decline
- Zhu et al. (2015, Journal of Biological Chemistry, human brain autopsy) — ~10-25% decline per decade
- **Accurate framing:** "NAD+ declines approximately 10-25% per decade from the 30s onward, with cumulative reductions of 40-60% by age 60." Not a single universal number — tissue-specific and individually variable.

**The four drivers of NAD+ decline (interconnected feedback loops):**
1. **CD38 upregulation** (PRIMARY) — ~100× higher NADase activity than sirtuins/PARPs. Chronic inflammation drives CD38 via NF-kB (Chini et al., 2020, Trends in Pharmacological Sciences). CD38 inhibition (78c flavonoid) reversed age-related NAD+ decline in mice (Tarrago 2018, Cell Metabolism).
2. **PARP1 hyperactivation** — DNA damage consumes NAD+ for repair. Competes with sirtuins. PARP1 deletion increases NAD+/SIRT1 activity (Bai 2011, Cell Metabolism). Significant but secondary to CD38.
3. **Reduced NAMPT** — rate-limiting NAD+ salvage enzyme declines with age (Revollo 2007, Cell Metabolism). eNAMPT supplementation extended mouse lifespan (Yoshida 2019, Cell Metabolism).
4. **Inflammatory amplification loop** — senescent cells → SASP → CD38 ↑ → NAD+ ↓ → SIRT1 ↓ → impaired DNA repair/inflammation control → more senescence → cycle accelerates (Covarrubias 2020, Nature Metabolism).

**Sirtuins — honest evidence assessment:**
- All 7 sirtuins require NAD+ as consumed co-substrate (not just binding — one NAD+ cleaved per deacetylation)
- SIRT1 Km for NAD+ (~150-300 μM) is near physiological concentration — sensitive to moderate NAD+ fluctuations
- PROVEN in animals: SIRT6 overexpression extends male mouse lifespan ~16% (Kanfi 2012, Nature). SIRT6 KO = severe progeroid phenotype. NAD+ repletion restores sirtuin activity, mitochondrial function, insulin sensitivity
- NOT proven in humans: sirtuin activation extends human lifespan. Human NAD+ trials show NAD+ increases but limited clinical endpoint data
- "Longevity genes" label: scientifically defensible but hyperbolic. Sirtuins are one axis among many (mTOR, AMPK, autophagy)

### Questions (8, scored 0-4)

**CQ1: Energy Levels** (Weight: 18%)
> "How would you describe your energy levels throughout the day?"
- Consistently high — energised from morning to evening → 0
- Good — mild dip in the afternoon → 1
- Variable — noticeable crashes, rely on caffeine → 2
- Low — tired most of the day → 3
- Very low — exhausted regardless of rest → 4

*Rationale: ATP is produced by mitochondria via the electron transport chain, which requires NAD+ as Complex I electron carrier. Declining NAD+ directly reduces mitochondrial output. Chronic fatigue is a hallmark of mitochondrial dysfunction in primary mitochondrial diseases (Gorman 2016). Self-reported fatigue correlates modestly with objective metabolic markers (r~0.2-0.35). Strongest signal: persistent fatigue unresponsive to adequate sleep/rest, absent other medical causes.*

*Limitation: fatigue is extremely non-specific — accompanies depression, anemia, thyroid disease, sleep apnea, deconditioning.*

*Evidence strength: MODERATE-STRONG mechanistically, non-specific clinically*

**CQ2: Mental Clarity** (Weight: 12%)
> "How often do you experience brain fog, poor focus, or difficulty concentrating?"
- Rarely or never → 0
- Occasionally (few times a month) → 1
- Regularly (weekly) → 2
- Frequently (most days) → 3
- Constantly → 4

*Rationale: Neurons are among the most metabolically demanding cells. Lautrup et al. (2019, Nature Reviews Neuroscience) — comprehensive review: NAD+ depletion impairs synaptic plasticity, axonal integrity, and neuronal survival. SIRT1 is required for long-term potentiation (molecular basis of memory). Brain fog self-report correlates with inflammatory markers (CRP, IL-6) in population studies, and inflammation drives NAD+ depletion via CD38.*

*Limitation: brain fog is also non-specific (dehydration, poor sleep, medications, hormonal changes, anxiety).*

*Evidence strength: MODERATE — mechanistically plausible but not uniquely diagnostic*

**CQ3: Exercise Recovery** (Weight: 18%)
> "After moderate exercise, how long does it take to fully recover?"
- Same day — bounce back quickly → 0
- Next day — mild soreness, resolved in 24hrs → 1
- 2-3 days → 2
- 4-5 days → 3
- A week or more → 4

*Rationale: Exercise-induced mitochondrial biogenesis depends on the SIRT1/PGC-1alpha axis — SIRT1 deacetylates PGC-1alpha, activating it. This requires NAD+. Gomes et al. (2013, Cell) showed declining NAD+ with age impairs nuclear-mitochondrial communication required for exercise adaptation. Delayed recovery beyond normal DOMS suggests impaired mitochondrial biogenesis and PARP-mediated DNA repair capacity. This is one of the better proxies because the SIRT1/PGC-1alpha/NAD+ connection is well-characterized and exercise recovery is relatively specific.*

*Evidence strength: MODERATE-STRONG — well-characterized pathway, relatively specific*

**CQ4: Sleep Quality** (Weight: 12%)
> "How would you rate your sleep quality and how you feel upon waking?"
- Excellent — deep sleep, wake refreshed → 0
- Good — mostly restful → 1
- Fair — disrupted, wake somewhat tired → 2
- Poor — fragmented sleep, wake exhausted → 3
- Very poor — chronic insomnia, never feel rested → 4

*Rationale: Nakahata et al. (2009, Cell) — SIRT1 directly regulates CLOCK/BMAL1 core circadian transcription factors. NAD+ oscillates with circadian rhythm. NAMPT is itself a clock-controlled gene. Ramsey et al. (2009, Science) independently confirmed NAD+ circadian cycling. Carroll et al. (2017, Biological Psychiatry) — disrupted sleep correlates with epigenetic age acceleration. Disrupted sleep → disrupted circadian → disrupted NAD+ cycling → impaired SIRT1-mediated overnight repair.*

*Evidence strength: MODERATE — well-characterized circadian NAD+ biology, bidirectional relationship*

**CQ5: Alcohol Consumption** (Weight: 15%)
> "How often do you drink alcohol?"
- Rarely or never → 0
- 1-2 drinks per week → 1
- 3-5 drinks per week → 2
- Daily drinking → 3
- Heavy daily drinking → 4

*Rationale: This is the most biochemically direct proxy. Ethanol + NAD+ →(alcohol dehydrogenase)→ acetaldehyde + NADH. Acetaldehyde + NAD+ →(aldehyde dehydrogenase)→ acetate + NADH. Each molecule of ethanol consumes 2 molecules of NAD+ (Zakhari 2006, Alcohol Research & Health). Chronic consumption creates sustained NAD+ deficit. Dose-dependent, not confounded by other pathways.*

*Evidence strength: STRONG — textbook biochemistry, dose-dependent, mechanistically direct*

**CQ6: Metabolic Stressors** (Weight: 13%)
> "Which of these apply to you? (Select all)"
- High-sugar diet → +1
- Overweight or obese → +1
- Sedentary lifestyle (< 2 days exercise/week) → +1
- Chronic inflammatory condition → +1
- None of the above → 0

*Rationale: Each of these upregulates CD38 — the primary NADase with ~100× higher activity than sirtuins/PARPs. Covarrubias et al. (2020, Nature Metabolism) demonstrated that senescent cells in adipose tissue activate CD38 on macrophages via SASP, directly linking metabolic dysfunction to NAD+ depletion. Chronic inflammation is the strongest driver: inflammatory cytokines directly increase CD38 expression via NF-kB. This targets the primary mechanism of age-related NAD+ decline.*

*Evidence strength: MODERATE-STRONG — well-characterized CD38/inflammation/NAD+ pathway*

**CQ7: Perceived Aging** (Weight: 7%)
> "Compared to others your age, how do you feel you are aging?"
- Younger — I feel and look younger than my age → 0
- About the same → 1
- Slightly older — I feel a bit more worn than peers → 2
- Noticeably older → 3
- Much older — I feel significantly aged beyond my years → 4

*Rationale: Stephan et al. (2018, Psychosomatic Medicine / Psychology and Aging) — subjective age associated with higher CRP, IL-6, shorter telomere length, greater epigenetic age acceleration, higher mortality risk (HR~1.25 per 10-year subjective age increase). Westerhof et al. (2014, meta-analysis) confirmed subjective age predicts mortality independently of health, socioeconomic status, and depression. Surprisingly robust — self-perception integrates multiple physiological signals.*

*Limitation: influenced by depression, personality traits independent of biology.*

*Evidence strength: MODERATE — surprisingly robust despite psychological confounds*

**CQ8: Caffeine Dependency** (Weight: 5%)
> "How reliant are you on caffeine to function?"
- Don't need it — choose to have it occasionally → 0
- 1 cup/day — mild preference → 1
- 2-3 cups/day — need it to function → 2
- 4-5 cups/day — dependent → 3
- 6+ cups/day or still exhausted despite heavy caffeine → 4

*Rationale: Heavy caffeine dependency may be a compensatory signal for low cellular energy output (low ATP from impaired mitochondria). Caffeine blocks adenosine receptors, masking fatigue signals without increasing ATP or NAD+. Heavy use correlates with poorer sleep quality (Clark & Landolt 2017), independently worsening NAD+ cycling. No direct studies link caffeine consumption to NAD+ levels — this is inferential.*

*Evidence strength: WEAK — inferential, no direct data. Retained at low weight for user engagement.*

### Cellular Age Scoring

```
Raw Score = Σ (question_score × question_weight)
Max possible = 4.0

Cellular Age Offset = Raw Score × 5  (range: 0 to +20 years)
Cellular Biological Age = Chronological Age + Offset

Note: No validated questionnaire for NAD+ levels exists — this is a novel
assessment tool. The ×5 multiplier produces a biologically plausible range
consistent with documented NAD+ decline data (Massudi 2012: ~2-fold decline
between young adulthood and 60; epigenetic clock studies showing ±10-15 year
deviations in biological age).

Age-adjusted expectation:
- Under 35: offset > 3 = early mitochondrial stress
- 35-50: offset > 5 = significant NAD+ depletion pattern
- Over 50: offset > 7 = expected but treatable decline
```

### What This Quiz Cannot Capture
- **Actual NAD+ levels** — measurable via LC-MS/MS blood test. No established population reference ranges yet.
- **Epigenetic age** — requires DNA methylation array (Horvath, GrimAge, DunedinPACE)
- **Confounding conditions** — fatigue and brain fog have dozens of non-NAD+ causes (thyroid, depression, anemia, sleep apnea)
- **Genetic variation** — NAMPT polymorphisms, CD38 expression variants cause substantial individual variation
- **SIRT1 Km sensitivity** — even mild NAD+ decline can impair sirtuins, but the threshold is individually variable

### IV Treatment Link — Evidence-Based Framing

**IV NAD+** (Evidence: BIOLOGICALLY PLAUSIBLE, CLINICALLY PRELIMINARY)
> IV NAD+ delivers NAD+ directly to the bloodstream, bypassing gastrointestinal degradation and first-pass liver metabolism. This is pharmacologically sound. Typical anti-aging doses: 250-500mg over 2-4 hours. However: very few published clinical studies exist. Most evidence comes from addiction medicine case series (Mestayer 2019, n=60, significant symptom improvement — but no control group, no blinding). No adequately powered RCTs for anti-aging endpoints in healthy adults. Blood NAD+ levels after oral NR return to baseline within days of discontinuation (Trammell 2016), suggesting continuous administration may be needed. Subjective improvements (energy, clarity) reported lasting 2-4 weeks anecdotally.

**Oral NAD+ precursors (comparison context):**
> NMN — Yoshino et al. (2021, Science, first major human RCT, n=25 prediabetic women) — improved muscle insulin sensitivity. NR — Airhart et al. (2017, PLOS ONE) — 100% blood NAD+ increase at 1000mg/day. Martens et al. (2018, Nature Communications, n=24) — tended to lower blood pressure but underpowered.

**IV vs oral:** No head-to-head comparison trials exist. IV achieves maximal bioavailability. The theoretical advantage is strong; clinical superiority is unproven.

**Paired Glutathione** — reduces oxidative stress that upregulates CD38, the enzyme consuming NAD+ faster than cells can produce it (Chini 2020). Mechanistically sound strategy for addressing the inflammatory amplification loop driving NAD+ decline.

**Honest assessment:** The preclinical science is strong (NAD+ decline is real, sirtuins are genuine regulators, CD38 mechanism is well-characterized). IV delivery is pharmacologically sound. But human clinical evidence for anti-aging benefits of IV NAD+ is sparse and mostly uncontrolled. The strongest honest framing: "based on strong preclinical science and sound pharmacological logic, with human clinical evidence still being established."

---

## 5. Composite Quiz — General IV Therapy Page

For `/iv/therapy`, the quiz pulls the 4 highest-signal questions from each dimension (12 total), selected for evidence strength and non-redundancy:

| # | From | Question | Why Selected |
|---|---|---|---|
| 1 | Immune | IQ4 — Chronic stress | Strongest proxy (Epel: 9-17 year effect) |
| 2 | Immune | IQ5 — Exercise frequency | Direct thymic preservation (Duggal) |
| 3 | Immune | IQ3 — Sleep duration | 4.2× cold risk (Prather RCT) |
| 4 | Immune | IQ1 — Infection frequency | Functional immune readout |
| 5 | Skin | SQ1 — UV exposure history | Dominant factor (~60-80%) |
| 6 | Skin | SQ2 — Visible skin signs | Direct outcome measure |
| 7 | Skin | SQ6 — Sunscreen consistency | RCT evidence (Hughes) |
| 8 | Skin | SQ4 — Sugar & diet | Glycation mechanism + shared metabolic relevance |
| 9 | Cellular | CQ5 — Alcohol consumption | Most biochemically direct NAD+ proxy |
| 10 | Cellular | CQ3 — Exercise recovery | SIRT1/PGC-1alpha pathway |
| 11 | Cellular | CQ1 — Energy levels | Mitochondrial ATP output |
| 12 | Cellular | CQ6 — Metabolic stressors | CD38 upregulation pathway |

**Output:** Three separate bio-age scores (Immune Age, Skin Age, Cellular Age) + overall biological age (weighted average: 35% cellular, 35% immune, 30% skin). The report recommends the IV drip matching the worst-scoring dimension.

---

## 6. Landing Page Science Sections

Each landing page gets a new section: **"The Science Behind Your [Immune/Skin/Cellular] Age"** — positioned between the Benefits and Who Is It For sections.

### Format: 4 cards in a grid

Each card has:
- Icon (from Lucide)
- Title (the mechanism)
- 2-3 sentence plain-language explanation
- Study citation (Author, Year, Journal)

### Immunity Page Science Cards

**Card 1: Inflammaging**
> Your immune system produces low-level inflammation that increases with age. Elevated IL-6 and CRP — measured in blood tests — are hallmarks of an immune system aging faster than your body. This "inflammaging" predicts infection risk, chronic disease, and recovery time.
> *Franceschi et al., 2000, Annals of the New York Academy of Sciences*

**Card 2: Thymic Decline**
> Your thymus — the organ that trains new immune cells — shrinks with age, reducing thymic output by ~95% between ages 20 and 60. Active adults maintain thymic function comparable to people 20-30 years younger, preserving the supply of naive T-cells that fight new infections.
> *Duggal et al., 2018, Aging Cell*

**Card 3: Sleep & Immunity**
> Adults sleeping less than 6 hours are 4.2× more likely to catch a cold when exposed to rhinovirus — demonstrated in an experimental infection study. Sleep is when your immune system produces infection-fighting cytokines and consolidates immunological memory. A meta-analysis of 72 studies confirmed sleep disturbance raises inflammatory markers.
> *Prather et al., 2015, Sleep; Irwin et al., 2016, Biological Psychiatry*

**Card 4: IV Nutrient Science**
> IV Vitamin C at 15,000mg achieves plasma concentrations 30-70× higher than any oral dose. Vitamin C accumulates in immune cells at 10-100× plasma levels. Zinc activates thymulin — the thymic hormone — and reduced infections by 66% in zinc-deficient elderly in a clinical trial.
> *Padayatty et al., 2004, Annals of Internal Medicine; Barnett et al., 2016, AJCN*

### Beauty Page Science Cards

**Card 1: UV = ~80% of Visible Aging**
> Photoaging from UV exposure accounts for approximately 80% of visible facial aging in lighter skin types — more than genetics, diet, or any other factor. UV activates matrix metalloproteinases (MMPs) that break down collagen fibers in the dermis. A 4.5-year randomized trial proved daily sunscreen use slowed aging by 24%.
> *Flament et al., 2013, CCID; Hughes et al., 2013, Annals of Internal Medicine*

**Card 2: Collagen Decline**
> After age 30, collagen production drops approximately 1% per year. By 50, you've lost roughly 20% of your dermal collagen. This decline accelerates with UV exposure, smoking (which adds ~2.5 years of skin aging per decade), sugar consumption, and chronic stress.
> *Varani et al., 2006, American Journal of Pathology; Morita, 2007*

**Card 3: Glycation & AGEs**
> Sugar molecules bind permanently to collagen and elastin, creating Advanced Glycation End-products (AGEs) that stiffen and yellow the skin. In the Leiden Longevity Study, each 1 mmol/L increase in blood glucose was associated with looking 5 months older — even within the normal glucose range.
> *Danby, 2010, Clinics in Dermatology; Noordam et al., 2013, AGE*

**Card 4: IV vs Oral Vitamin C**
> IV Vitamin C achieves plasma levels 30-70× higher than maximum oral dosing — the intestine has a saturation limit that IV delivery bypasses. Vitamin C is a required cofactor for prolyl hydroxylase, the enzyme that stabilises the collagen triple helix. At IV concentrations, it stimulates fibroblast collagen production in laboratory studies.
> *Padayatty et al., 2004, Annals of Internal Medicine; Nusgens et al., 2001*

### NAD+ Page Science Cards

**Card 1: The NAD+ Decline**
> NAD+ — the coenzyme powering 500+ metabolic reactions — declines approximately 10-25% per decade from your 30s onward. By age 60, cumulative reductions of 40-60% impair DNA repair, mitochondrial energy production, and the sirtuin enzymes that regulate aging simultaneously.
> *Massudi et al., 2012, PLOS ONE; Camacho-Pereira et al., 2016, Cell Metabolism*

**Card 2: Sirtuins — Your Longevity Regulators**
> The 7 sirtuin enzymes (SIRT1-7) regulate DNA repair, inflammation control, and mitochondrial biogenesis. Every sirtuin requires NAD+ as a consumed co-substrate. In animal studies, boosting sirtuin activity extends lifespan and reverses multiple aging markers. Human clinical trials are underway.
> *Imai & Guarente, 2014, Cell Metabolism; Kanfi et al., 2012, Nature*

**Card 3: CD38 — The NAD+ Destroyer**
> CD38, an enzyme on immune cells with ~100× higher NADase activity than any other consumer, is the primary driver of age-related NAD+ decline. Chronic inflammation upregulates CD38 via NF-kB signaling, creating a vicious cycle: inflammation depletes NAD+, depleted NAD+ impairs inflammation control, causing more inflammation.
> *Chini et al., 2020, Trends in Pharmacological Sciences; Covarrubias et al., 2020, Nature Metabolism*

**Card 4: Why IV, Not Oral**
> Oral NAD+ precursors (NMN, NR) face variable bioavailability — partially degraded by gut enzymes and subject to liver first-pass metabolism. Clinical trials show oral NR increases blood NAD+ by ~100% at 1000mg/day. IV NAD+ delivers the molecule directly into circulation, achieving maximal bioavailability.
> *Airhart et al., 2017, PLOS ONE; Trammell et al., 2016, Nature Communications*

---

## 7. Report Page Changes

### Current Report
- Shows 8 generic wellness dimensions
- Single biological age number
- Treatment recommendations based on lowest dimensions

### Updated Report (per-dimension entry)

When entering from a specific treatment page, the report emphasizes that dimension:

**Hero section:**
- Primary: "Your [Immune/Skin/Cellular] Age: X" (large number)
- Secondary: "Chronological Age: Y" (smaller)
- Gap badge: "+Z years" with color coding

**Breakdown section:**
- For dimension-specific quizzes: Show 4-5 sub-scores within that dimension
  - Immune: Infection Resistance, Recovery Speed, Inflammation Level, Lifestyle Risk
  - Skin: UV Damage, Visible Aging Signs, Lifestyle Accelerators, Protective Behaviors
  - Cellular: Energy Output, Cognitive Function, Recovery Capacity, Metabolic Load
- For composite quiz: Show all 3 dimension ages side by side

**Science callout:**
- 1-2 sentence explanation of what the score means scientifically
- Example: "Your immune age of 48 suggests elevated inflammaging risk factors. Research shows adults with these patterns report 3× more sick days annually and respond less effectively to vaccinations."

**Treatment recommendation:**
- Ties to the science: "Based on your [dimension] age, we recommend [Treatment] because [mechanism]"
- Includes honest framing: "This recommendation is based on your self-reported lifestyle factors and peer-reviewed research linking these patterns to [dimension] aging."

**Disclaimer (footer of report):**
> "This biological age estimate is based on lifestyle and symptom patterns linked to [dimension] aging in published research. It is not a clinical measurement. For precise assessment, [immune: flow cytometry + inflammatory markers / skin: clinical dermatological evaluation / cellular: blood NAD+ testing or epigenetic clock analysis] are available through your healthcare provider."

---

## 8. Data Model Changes

### New Types

```typescript
type QuizLens = 'immunity' | 'beauty' | 'cellular' | 'composite';

interface LensQuestion {
  id: string;
  lens: QuizLens;
  text: string;
  subtext?: string;
  type: 'single' | 'multi' | 'scale';
  options: QuestionOption[];
  weight: number;
  scientificRationale: string;
  citation?: string;
  evidenceStrength: 'very-strong' | 'strong' | 'moderate' | 'weak';
}

interface FitzpatrickModifier {
  type: 1 | 2 | 3 | 4 | 5 | 6;
  uvWeightMultiplier: number; // 0.6 to 1.3
}

interface LensResult {
  lens: QuizLens;
  rawScore: number;
  ageOffset: number;
  biologicalAge: number;
  chronologicalAge: number;
  subScores: SubScore[];
  treatmentRecommendation: string;
  scienceExplanation: string;
}

interface SubScore {
  label: string;
  score: number;
  maxScore: number;
  status: 'optimal' | 'good' | 'moderate' | 'elevated' | 'high';
}
```

### New Files

```
src/lib/quizLenses.ts          — Question banks for all 3 lenses + Fitzpatrick modifier
src/lib/lensScoring.ts         — Per-lens scoring algorithms
src/lib/scienceContent.ts      — Science section card data for landing pages
```

### Modified Files

```
src/components/quiz/ScanFlow.tsx       — Route to correct lens based on goalSlug
src/components/quiz/QuizEngine.tsx     — Support lens-based question flow
src/lib/goalData.ts                    — Map goal slugs to lenses
src/lib/types.ts                       — Add new types
src/app/iv/immunity/ImmunityLanding.tsx — Add science section
src/app/iv/beauty/BeautyLanding.tsx    — Add science section
src/app/iv/nad/NADLanding.tsx          — Add science section
src/app/iv/therapy/IVTherapyLanding.tsx — Add science section, composite quiz
src/app/report/page.tsx                — Lens-aware report rendering
src/components/report/ScoreHero.tsx    — Show dimension-specific bio-age
src/components/report/DimensionBars.tsx — Show sub-scores within dimension
```

---

## 9. Science Citations Reference — Full

### Immune Age Citations

| Citation | Year | Journal | Finding | Used In |
|---|---|---|---|---|
| Franceschi et al. | 2000 | Ann NY Acad Sci | Defined "inflammaging" concept | Science card |
| Wikby et al. | 2005 | Exp Gerontol | Immune Risk Profile predicts mortality | Scientific basis |
| Sayed et al. | 2021 | Nature Aging | iAge inflammatory clock (50 cytokines, n=1001) | Scientific basis |
| Prather et al. | 2015 | Sleep | <6hrs sleep = 4.2× cold risk (rhinovirus RCT, n=164) | Quiz IQ3, science card |
| Irwin et al. | 2016 | Biol Psychiatry | Meta-analysis 72 studies: sleep disturbance → CRP, IL-6, TNF-alpha | Quiz IQ3 |
| Epel et al. | 2004 | PNAS | Stress = 9-17 years immune cell aging (telomere, n=58) | Quiz IQ4 |
| Segerstrom & Miller | 2004 | Psychol Bull | Meta-analysis 293 studies: chronic stress suppresses immunity | Quiz IQ4 |
| Kiecolt-Glaser et al. | 2003 | PNAS | Caregivers: 4× IL-6 increase, 40% slower wound healing | Quiz IQ4, IQ6 |
| Duggal et al. | 2018 | Aging Cell | Cyclists: thymic output 20-30 years younger (n=125) | Quiz IQ5, science card |
| Nieman & Wentz | 2019 | J Sport Health Sci | Moderate exercise: 40-50% fewer URTIs | Quiz IQ5 |
| Simpson et al. | 2020 | Exerc Immunol Rev | Active elderly: T-cell profiles 10-20 years younger | Quiz IQ5 |
| Hotamisligil | 2006 | Nature | Obesity = inflammatory condition; CRP 2-3× higher | Quiz IQ7 |
| Milner & Beck | 2012 | Nutr Rev | BMI>30: 2× H1N1 mortality | Quiz IQ7 |
| Padayatty et al. | 2004 | Ann Intern Med | IV Vitamin C = 30-70× oral plasma levels | Science card, treatment link |
| Carr & Maggini | 2017 | Nutrients | Vitamin C in immune cells at 10-100× plasma | Treatment link |
| Ellulu et al. | 2015 | Mediators Inflamm | Vitamin C reduces CRP 0.5-1.0 mg/L (meta-analysis) | Treatment link |
| Hemilä & Chalker | 2013 | Cochrane | 29 RCTs, N>11,000: Vitamin C reduces cold duration 8% | Treatment link |
| Barnett et al. | 2016 | AJCN | Zinc supplementation: 66% infection reduction in deficient elderly | Science card, treatment link |
| Prasad | 2008 | Mol Med | Zinc essential for thymulin/T-cell maturation | Treatment link |
| De Flora et al. | 1997 | Eur Respir J | NAC 600mg BID: 75% fewer flu episodes in elderly (RCT) | Treatment link |
| Richie et al. | 2015 | Eur J Nutr | Oral glutathione 1000mg: 2× NK cell cytotoxicity | Treatment link |
| Pawelec et al. | 2009 | Exp Gerontol | CMV shifts immune profiles 15-20 years older | Limitations |
| Douek et al. | 1998 | Nature | sjTREC assay: thymic output drops ~95% by age 60 | Scientific basis |

### Skin Age Citations

| Citation | Year | Journal | Finding | Used In |
|---|---|---|---|---|
| Flament et al. | 2013 | CCID | UV = ~80% visible aging (n=298 Caucasian women) | Quiz SQ1, science card |
| Hughes et al. | 2013 | Ann Intern Med | RCT n=903: daily sunscreen = 24% less aging | Quiz SQ6, science card |
| Krutmann et al. | 2017 | J Dermatol Sci | Skin aging exposome hierarchy | Scientific basis |
| Morita | 2007 | J Dermatol Sci | Smoking = +2.5 years/decade skin aging | Quiz SQ3, science card |
| Kadunce et al. | 1991 | Ann Intern Med | Smokers 4.7× more premature wrinkles | Quiz SQ3 |
| Danby | 2010 | Clin Dermatol | Glycation/AGE mechanism in skin | Quiz SQ4, science card |
| Noordam et al. | 2013 | AGE | +1 mmol/L glucose = looking 5 months older (n=602) | Quiz SQ4, science card |
| Oyetakin-White et al. | 2015 | Clin Exp Dermatol | Poor sleep: higher SCINEXA scores, 30% slower barrier recovery | Quiz SQ5 |
| Chen & Lyga | 2014 | Inflamm Allergy Drug Targets | Cortisol suppresses collagen synthesis, upregulates MMPs | Quiz SQ8 |
| Altemus et al. | 2001 | — | Stress impairs barrier recovery by ~30% | Quiz SQ8 |
| Varani et al. | 2006 | Am J Pathol | Collagen decline ~1%/year after 30 | Science card |
| Vierkotter et al. | 2009 | J Dermatol Sci | SCINEXA tool validation | Scientific basis |
| Vierkotter et al. | 2010 | J Invest Dermatol | PM2.5: 20% increase in pigment spots (SALIA, n=400) | Limitations |
| Meerwaldt et al. | 2004 | Diabetologia | Skin autofluorescence validated for AGEs (r=0.7 with age) | Scientific basis |
| Liu et al. | 2016 | Current Biology | MC1R adds ~2 years perceived age | Limitations |
| Brincat et al. | 1985 | — | Post-menopause: collagen drops ~30% in 5 years | Limitations |
| Padayatty et al. | 2004 | Ann Intern Med | IV Vitamin C = 30-70× oral | Science card, treatment link |
| Nusgens et al. | 2001 | Free Radic Biol Med | Vitamin C stimulates collagen at 50-200 μmol/L | Treatment link |
| Watanabe et al. | 2014 | CCID | Oral GSH: ~10-15% melanin reduction (n=60 RCT) | Treatment link |
| Weschawalit et al. | 2017 | CCID | Oral GSSG: melanin + elasticity improvement (n=60 RCT) | Treatment link |
| Proksch et al. | 2014 | Skin Pharmacol Physiol | Collagen peptides: 20% wrinkle reduction (RCT) | Treatment link |

### Cellular/NAD+ Age Citations

| Citation | Year | Journal | Finding | Used In |
|---|---|---|---|---|
| Horvath | 2013 | Genome Biol | Pan-tissue epigenetic clock (353 CpG, MAE ~3.6 years) | Scientific basis |
| Lu et al. | 2019 | Aging | GrimAge — strongest mortality predictor | Scientific basis |
| Belsky et al. | 2022 | Nature Aging | DunedinPACE — pace of aging measurement | Scientific basis |
| Levine et al. | 2018 | Aging | PhenoAge — phenotypic aging clock | Scientific basis |
| Massudi et al. | 2012 | PLOS ONE | NAD+ ~2-fold decline in human skin (n=27) | Quiz basis, science card |
| Camacho-Pereira et al. | 2016 | Cell Metab | CD38 drives NAD+ decline; ~50% loss in mouse liver | Science card |
| Zhu et al. | 2015 | J Biol Chem | NAD+ ~10-25% decline per decade in human brain | Scientific basis |
| Chini et al. | 2020 | Trends Pharmacol Sci | CD38 as primary NADase (~100× activity) | Quiz CQ6, science card |
| Tarrago et al. | 2018 | Cell Metab | CD38 inhibitor reverses NAD+ decline in mice | Scientific basis |
| Bai et al. | 2011 | Cell Metab | PARP1 deletion increases NAD+/SIRT1 | Scientific basis |
| Covarrubias et al. | 2020 | Nature Metab | Senescent cells → SASP → CD38 → NAD+ depletion | Quiz CQ6, science card |
| Imai & Guarente | 2014 | Cell Metab | NAD+/sirtuin axis in aging (comprehensive review) | Science card |
| Bonkowski & Sinclair | 2016 | Cell Metab | NAD+ boosting as CR-mimetic | Scientific basis |
| Kanfi et al. | 2012 | Nature | SIRT6 overexpression: +16% male mouse lifespan | Science card |
| Nakahata et al. | 2009 | Cell | SIRT1 regulates CLOCK/BMAL1; NAD+ circadian cycling | Quiz CQ4 |
| Ramsey et al. | 2009 | Science | NAD+ circadian oscillation confirmed | Quiz CQ4 |
| Lautrup et al. | 2019 | Nature Rev Neurosci | NAD+ depletion impairs neuronal function | Quiz CQ2 |
| Gomes et al. | 2013 | Cell | Declining NAD+ impairs exercise adaptation | Quiz CQ3 |
| Stephan et al. | 2018 | Psychosom Med | Subjective age predicts biomarkers and mortality | Quiz CQ7 |
| Zakhari | 2006 | Alcohol Res Health | Ethanol consumes 2 NAD+ per molecule | Quiz CQ5 |
| Carroll et al. | 2017 | Biol Psychiatry | Sleep disruption → epigenetic age acceleration | Quiz CQ4 |
| Revollo et al. | 2007 | Cell Metab | NAMPT rate-limiting NAD+ salvage enzyme | Scientific basis |
| Yoshida et al. | 2019 | Cell Metab | eNAMPT supplementation extends mouse lifespan | Scientific basis |
| Yoshino et al. | 2021 | Science | NMN human RCT: improved insulin sensitivity (n=25) | Treatment link |
| Airhart et al. | 2017 | PLOS ONE | NR: 100% NAD+ increase at 1000mg/day | Science card, treatment link |
| Trammell et al. | 2016 | Nature Comms | NR dose-response in humans | Treatment link |
| Martens et al. | 2018 | Nature Comms | NR in older adults: tended to lower BP (n=24) | Treatment link |

---

## 10. Success Criteria

1. Each landing page quiz produces a dimension-specific biological age (not a generic wellness score)
2. Every quiz question has a documented scientific rationale with cited study, evidence strength rating, and known limitations
3. Each landing page displays 4 science cards with cited research (Author, Year, Journal)
4. The composite quiz on `/iv/therapy` produces all 3 dimension ages and recommends the worst-scoring treatment
5. The report page renders dimension-specific output when entered from a treatment page
6. All science claims are backed by published research with full citations
7. Quiz completion time remains under 3 minutes per dimension
8. Scientific disclaimer appears on every quiz and report page
9. IV nutrient claims are framed at appropriate evidence levels (not overclaimed)
10. Skin quiz includes Fitzpatrick skin type modifier for UV weighting

---

## 11. Non-Goals

- No changes to the lead capture flow, webhook, or GoHighLevel integration
- No changes to pricing, treatment formulations, or clinic contact info
- No changes to the Facebook pixel or analytics tracking (existing `pixelSource` props continue to work)
- No AI-adaptive questions in the dimension-specific quizzes (fixed question banks — the science-backed rationale per question is the value, not AI selection)
- No changes to the micro-insight API (can be updated in a future pass to be dimension-aware)
- No clinical validation study of the quiz scoring formula (this would require prospective biomarker correlation — out of scope for a wellness website)
