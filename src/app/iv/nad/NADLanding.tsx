"use client";

import { Suspense, useState, type ReactNode } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Phone,
  MapPin,
  Star,
  Quote,
  Shield,
  Dna,
  Zap,
  Sparkles,
  Droplets,
  Droplet,
  Battery,
  ChevronDown,
  Check,
  X,
  Clock,
  Syringe,
  Atom,
  Hexagon,
} from "lucide-react";
import { DOCTORS } from "@/lib/goalData";
import ScanFlow from "@/components/quiz/ScanFlow";
import { ScanCTA, ConsultCTA } from "@/components/iv/CTAButtons";
import CaseStudyShowcase, { type CaseStudy } from "@/components/iv/CaseStudyShowcase";
import StatHookSection from "@/components/iv/StatHookSection";
import InteractiveIngredients from "@/components/iv/InteractiveIngredients";
import CinematicTestimonials from "@/components/iv/CinematicTestimonials";
import CinematicPersonas from "@/components/iv/CinematicPersonas";
import { BioAgeHookCard } from "@/components/iv/BioAgeHookCard";
import { ReportPreviewStrip } from "@/components/iv/ReportPreviewStrip";
import { HowTheScanWorks } from "@/components/iv/HowTheScanWorks";
import { useScrollReveal, useStaggerReveal } from "@/hooks/useScrollReveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import ScienceSection from "@/components/iv/ScienceSection";
import { NAD_SCIENCE } from "@/lib/scienceContent";

function RevealSection({ children, className = "" }: { children: ReactNode; className?: string }) {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div ref={ref} className={`scroll-reveal ${isVisible ? "is-visible" : ""} ${className}`}>
      {children}
    </div>
  );
}

function RevealDivider() {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`gold-divider-animated mx-auto mb-4 ${isVisible ? "is-visible" : ""}`}
    />
  );
}

const PRICE = 395;

// Primary phone shown in the sticky mini-header (London flagship)
const PHONE_DISPLAY = "020 4628 3165";
const PHONE_TEL = "02046283165";

// Full contact directory — rendered in the Contact section at the bottom
const LONDON_CLINICS = [
  {
    name: "Harley Street",
    address: "10 Harley Street, London W1G 9PF",
  },
  {
    name: "Chancery Lane",
    address: "London Medical Rooms, Ground Floor, 1–5 Portpool Lane, London EC1N 7UU",
  },
];

const GLASGOW_CLINIC = {
  name: "Glasgow Day Surgery Centre",
  address: "154 Clyde Street, Glasgow G1 4EX",
};

const PHONES = {
  londonDisplay: "020 4628 3165",
  londonTel: "02046283165",
  glasgowDisplay: "0141 488 8985",
  glasgowTel: "01414888985",
  whatsappDisplay: "07700 106236",
  whatsappInternational: "447700106236",
};

// ── COMPARISON TABLE ────────────────────────────────────────────────────────────
const COMPARISON_ROWS = [
  {
    category: "Personalized via biological age scan",
    iv: "✅ Protocol matched to your bio-age report",
    oral: "❌ One-size-fits-all, no pre-screen",
  },
  {
    category: "Primary Ingredients",
    iv:
      "Pure Nicotinamide Adenine Dinucleotide + synergistic co-factors (Glutathione, High-Dose Vitamin C, B-Vitamins)",
    oral: "Basic saline with a general mix of common vitamins (Vitamin C, B-Complex)",
  },
  {
    category: "Cellular Impact",
    iv:
      "Activates Sirtuins ('longevity genes'), repairs DNA, boosts mitochondrial ATP, reduces oxidative stress",
    oral: "General nutrient replenishment and hydration",
  },
  {
    category: "Infusion Duration",
    iv: "90–120 min typical for NAD+ — infused slowly for cellular absorption and comfort",
    oral: "Typically 45–60 minutes",
  },
  {
    category: "Expected Results",
    iv:
      "Sustained energy, enhanced mental clarity, improved metabolic function, anti-aging effects, reduced inflammation",
    oral: "Temporary hydration boost, mild energy lift",
  },
];

// ── PROTOCOL STEPS ──────────────────────────────────────────────────────────────
const PROTOCOL_STEPS = [
  {
    num: "01",
    title: "Scan",
    body: "2-minute cellular age assessment. No cameras, no labs.",
  },
  {
    num: "02",
    title: "Report",
    body:
      "Your cellular age score plus energy/mitochondrial markers and drip-match recommendation.",
  },
  {
    num: "03",
    title: "Consultation",
    body:
      "Our GMC-registered doctor reviews your report and tailors the NAD+ protocol.",
  },
  {
    num: "04",
    title: "Drip session",
    body:
      "Administered slowly (90-120 min typical for NAD+) in clinic by a specialist nurse.",
  },
];

// ── CASE STUDIES ────────────────────────────────────────────────────────────────
const CASE_STUDIES: CaseStudy[] = [
  {
    patientName: "James",
    patientAge: 54,
    context: "Senior law-firm partner · 18+ months fatigue · brain fog · normal GP bloodwork",
    metricLabel: "Cellular Age",
    beforeValue: 62,
    afterValue: 55,
    sessionsLabel: "After 8 sessions over 10 weeks",
    protocol: [
      "Advanced NAD+ IV Drip × 8 sessions over 10 weeks (loading: 4 sessions / 10 days, then fortnightly)",
      "Glutathione + high-dose Vitamin C added from session 3",
      "Re-scan at week 10 to reassess cellular age",
    ],
    outcome:
      "By session 3, big gains in morning energy and mental clarity. Re-scan at week 10 put cellular age at 55 — within one year of chronological. Now on monthly maintenance.",
    quote:
      "I'd been told for years my fatigue was just stress. Watching my cellular age drop from 62 to 55 on the re-scan was the single best proof point — the number moved, not just how I felt.",
    attribution: "James, 54 — NAD+ Patient",
  },
  {
    patientName: "Daniel",
    patientAge: 38,
    context: "Post-COVID fatigue 6 weeks in · exercise intolerance · brain fog · shortness of breath",
    metricLabel: "Cellular Age",
    beforeValue: 47,
    afterValue: 40,
    sessionsLabel: "After 5 sessions over 6 weeks",
    protocol: [
      "Advanced NAD+ IV Drip × 5 sessions over 2 weeks (loading), then bi-weekly",
      "Glutathione boost added from session 2 for oxidative-stress clearance",
      "Re-scan at week 6 to reassess cellular age",
    ],
    outcome:
      "Exercise tolerance returned by week 3. Brain fog lifted progressively. Re-scan at week 6 placed cellular age at 40 — within two years of chronological. ~80% return to pre-illness baseline.",
    quote:
      "Six weeks of dragging myself around and my GP told me to wait it out. Three sessions in and the fatigue started lifting. Seeing my cellular age drop from 47 to 40 was proof the intervention actually worked.",
    attribution: "Daniel, 38 — NAD+ Post-illness Patient",
  },
  {
    patientName: "Emma",
    patientAge: 46,
    context: "Unrefreshing sleep 1+ year · word-recall lapses · 9 months of oral NMN + NR with no effect",
    metricLabel: "Cellular Age",
    beforeValue: 53,
    afterValue: 47,
    sessionsLabel: "After 6 sessions over 8 weeks",
    protocol: [
      "Advanced NAD+ IV Drip × 6 sessions over 8 weeks",
      "B-Complex and electrolyte carrier optimised per scan",
      "Re-scan at week 8 to reassess cellular age",
    ],
    outcome:
      "Sleep depth visibly improved from session 2. Afternoon crashes resolved by session 4. Re-scan at week 8 placed cellular age at 47 — within one year of chronological.",
    quote:
      "Nine months of oral NMN and I still felt like I was running on empty. Three NAD+ drips in, the fog lifted. The re-scan put a number on it — I don't just feel 46 again, I measure 47.",
    attribution: "Emma, 46 — NAD+ Patient",
  },
];

// ── TESTIMONIALS ────────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    headline: "Genuinely life-changing.",
    body:
      "I came to Harley Street Wellness as a last resort after 2 years of chronic fatigue. I'd been bounced between GPs and specialists with no answers. After just 3 NAD+ sessions, the brain fog I'd been living with started to lift. By session 5 I was waking up with energy I hadn't felt since my twenties. The team didn't just treat me — they actually listened.",
    initial: "S",
    author: "Sarah M.",
    treatment: "Advanced NAD+ IV Drip",
    month: "January 2026",
  },
  {
    headline: "Professional, discreet, and actually works.",
    body:
      "As a finance professional working 70+ hour weeks, I needed something beyond supplements. The NAD+ drip has noticeably improved my focus, my sleep, and my recovery. The clinic is impeccable — private rooms, no waiting around, and the doctors actually explain the science behind what they're doing. Top tier.",
    initial: "D",
    author: "Daniel R.",
    treatment: "NAD+ IV Drip",
    month: "January 2026",
  },
  {
    headline: "Finally, someone who took long COVID seriously.",
    body:
      "14 months after COVID I still couldn't exercise, think clearly, or get through a workday. My NHS GP basically told me to wait it out. Harley Street Wellness ran proper assessments, put me on a NAD+ protocol, and within 8 weeks I felt like I'd got 80% of my old self back. I'm genuinely emotional writing this.",
    initial: "E",
    author: "Emma L.",
    treatment: "NAD+ IV Drip",
    month: "October 2025",
  },
];

// ── FAQ (keyword-driven) ────────────────────────────────────────────────────────
const FAQS = [
  {
    q: "How much does NAD+ IV Therapy cost in the UK?",
    a: `Our NAD+ IV Drip is £${PRICE} per session (2–3 hours). A typical loading course is 4 sessions over 10 days followed by monthly maintenance — your doctor will confirm your personalised plan at the free consultation. Payment plans via Klarna and Clearpay are available, and medical financing exists for courses over £500.`,
  },
  {
    q: "Where can I get NAD+ IV near me?",
    a: "We share the exact clinic address after your assessment — which lets us match you to the nearest of our UK locations based on the postcode you provide during the assessment. All NAD+ IV infusions are administered on-site in a private treatment suite by our specialist IV nurses under continuous medical supervision — no at-home service, by design (see safety below).",
  },
  {
    q: "What is NAD+ and how does NAD+ IV therapy work?",
    a: "NAD+ (Nicotinamide Adenine Dinucleotide) is a coenzyme found in every cell — it's fundamental to mitochondrial ATP production, DNA repair, and Sirtuin activation (the 'longevity genes'). NAD+ IV therapy delivers pure NAD+ directly into your bloodstream, bypassing the digestive system for 100% bioavailability — something no oral supplement can match.",
  },
  {
    q: "Is NAD+ IV therapy better than NAD+ supplements?",
    a: "Yes, for a clinical effect. Oral NAD+ precursors (NR, NMN) must pass through your digestive system where absorption is limited to 5–15% — and they still require conversion in the body. IV NAD+ bypasses the gut entirely, delivering the active coenzyme straight to your cells. If you're looking for noticeable changes in energy, clarity, and recovery within days, IV is the only route that delivers the required therapeutic dose.",
  },
  {
    q: "How long does a NAD+ IV drip session take?",
    a: "NAD+ infusions are longer than standard vitamin drips — typically 2–4 hours — because NAD+ must be infused slowly to be comfortable and effective. Most patients bring a laptop or book and treat it as a recovery day.",
  },
  {
    q: "How many NAD+ IV sessions do I need?",
    a: "For general wellness and anti-aging: 4–6 initial sessions followed by monthly maintenance. For chronic fatigue or brain fog: 6–10 sessions over 4–8 weeks. For post-viral recovery (e.g. Long COVID): a loading course of 5 sessions then bi-weekly maintenance. Our doctors create a personalised plan at your free consultation.",
  },
  {
    q: "Is NAD+ IV therapy safe? What are the side effects?",
    a: "NAD+ IV therapy has a well-established safety profile and is administered at our clinic under continuous medical supervision by GMC-registered doctors. Mild flushing, warmth, or chest tightness during the infusion can occur and resolves immediately when the infusion rate is adjusted. Your full medical history and medications are reviewed before any treatment is recommended.",
  },
  {
    q: "Can I get NAD+ IV at home?",
    a: "We deliberately do not offer at-home NAD+ IV. NAD+ must be infused slowly under medical monitoring — flushing, transient blood-pressure changes, and rate adjustments are routine and need a clinical environment to be safe and comfortable. Our UK clinic offers private, comfortable suites specifically designed for this.",
  },
  {
    q: "What are the benefits of NAD+ IV drip?",
    a: "Key benefits patients report: sustained energy without caffeine, clearer cognitive function, improved sleep quality, better recovery from exercise and illness, reduced inflammation, and anti-aging effects driven by Sirtuin and PARP activation (the enzymes responsible for DNA repair and cellular maintenance).",
  },
  {
    q: "Can NAD+ help with brain fog and mental clarity?",
    a: "Yes — this is one of the most consistent patient reports. Your brain uses 20% of your body's energy. When NAD+ is depleted, neurons are ATP-starved, which manifests as brain fog, slow word recall, and mental fatigue. Restoring NAD+ often produces noticeable clarity improvements within 1–3 sessions.",
  },
  {
    q: "Does NAD+ help with anti-aging?",
    a: "NAD+ activates Sirtuins — a class of proteins that regulate DNA repair, stress resistance, and cellular longevity. Natural NAD+ levels drop ~50% between age 40 and 60, which is directly linked to accelerated cellular aging. Restoring NAD+ through IV therapy is one of the few evidence-backed interventions that directly targets this pathway.",
  },
  {
    q: "Can I combine NAD+ with other IV drips?",
    a: "Yes — our doctors often build combined protocols. Common pairings: NAD+ with Glutathione (enhanced antioxidant support), NAD+ with high-dose Vitamin C (immune and recovery), and NAD+ with Myers Cocktail on alternating weeks. Your doctor will advise what's appropriate for your goals.",
  },
  {
    q: "What's in the biological age report?",
    a: "Your biological age score, a breakdown by body system (skin, immune, cellular, metabolic), and a specific IV-protocol recommendation.",
  },
  {
    q: "How accurate is the scan?",
    a: "It's based on validated survey instruments our clinical team adapted from peer-reviewed biological-age research. It's a screen, not a diagnostic blood test — but it's the starting point every patient at our clinic goes through.",
  },
  {
    q: "Does the scan cost extra?",
    a: "No. The scan and the report are free, regardless of whether you book a drip afterwards.",
  },
  {
    q: "Do I have to book the drip after the scan?",
    a: "No. The report is yours to keep. Most patients use it to decide whether the drip they were considering is actually the right fit.",
  },
];

// ── TRUST PILLS ─────────────────────────────────────────────────────────────────
const TRUST_PILLS = [
  "GMC Registered Doctors",
  "5★ Patient Reviews",
  "200+ Patients Treated",
  "Results in 24–48 Hours",
  `From £${PRICE}`,
];

// ═══════════════════════════════════════════════════════════════════════════════

export default function NADLanding() {
  return (
    <div className="min-h-screen bg-white">
      <MiniHeader />
      <main>
        <Hero />
        <ScienceSection data={NAD_SCIENCE} />
        <StatHook />
        <HowTheScanWorks pixelSource="iv-nad-how" />
        <Ingredients />
        <Benefits />
        <WhoIsItFor />
        <Comparison />
        <Protocol />
        <Pricing />
        <CaseStudyShowcase
          sectionLabel="NAD+ · Real Results"
          sectionHeading="NAD+ IV Results — Real Patient Outcomes"
          sectionSubheading="Every cell is unique. These are real patient outcomes from our clinics."
          cases={CASE_STUDIES}
          ctaLabel="See your cellular age"
          ctaHref="#booking-form"
        />
        <Testimonials />
        <Payments />
        <Doctors />
        <Heritage />
        <FAQSection />
        <Contact />
      </main>
    </div>
  );
}

// ── MINI HEADER (logo only, no nav) ─────────────────────────────────────────────
function MiniHeader() {
  return (
    <header className="site-header sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Harley Street Wellness"
            width={38}
            height={38}
            className="rounded-lg"
            priority
          />
          <div className="hidden sm:block">
            <div className="text-[13px] font-bold text-navy leading-tight">
              Harley Street Wellness
            </div>
            <div className="text-[10px] text-muted leading-tight">
              NAD+ IV Therapy · Harley Street London & Glasgow
            </div>
          </div>
        </div>
        <a
          href={`tel:${PHONE_TEL}`}
          className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-[13px] font-semibold text-navy transition-all hover:border-gold sm:px-4"
        >
          <Phone size={14} strokeWidth={2} className="text-gold" />
          <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
          <span className="sm:hidden">Call</span>
        </a>
      </div>
    </header>
  );
}

// ── HERO ────────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="top" className="hero-bg-overlay px-4 pt-12 pb-14 sm:pt-16 sm:pb-20">
      <div className="hero-bg-container">
        <Image src="/images/clinic/iv-hero-bg.png" alt="IV drip therapy at Harley Street Wellness" fill className="hero-bg-image object-cover" priority sizes="100vw" />
      </div>
      <div className="hero-light-sweep" />
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="hero-stagger">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1">
            <Syringe size={12} className="text-gold" />
            <span className="text-[11px] font-bold uppercase tracking-[1.5px] text-gold">
              NAD+ IV Clinic · London &amp; Glasgow
            </span>
          </div>

          <h1 className="font-heading text-[30px] font-bold leading-[1.08] text-white sm:text-5xl md:text-[54px]">
            NAD+ IV London — Advanced NAD+ Drip at Harley Street
          </h1>

          <p className="mt-3 text-[14px] font-semibold uppercase tracking-[1.5px] text-gold">
            Physician-Led NAD+ IV Drip Therapy · From £{PRICE}
          </p>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/60 sm:text-[17px]">
            <strong className="text-white">NAD+ IV</strong> delivered at our Harley Street (W1G)
            and Chancery Lane (EC1N) clinics in Central London. The most direct way to restore
            cellular NAD+ — but only for the right cellular profile. Before you book, see your
            biological age.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {TRUST_PILLS.map((pill) => (
              <span key={pill} className="trust-pill-dark">
                <CheckCircle2 size={12} className="text-gold" />
                {pill}
              </span>
            ))}
          </div>

          <BioAgeHookCard
            title="Your cells have a biological age."
            claim="NAD+ levels drop ~50% between age 40 and 60 — the single most-studied driver of cellular aging."
            closingLine="See your cellular age in 2 minutes."
            pixelSource="iv-nad-hero-hook"
          />
          <ReportPreviewStrip />

          <div className="mt-6 flex flex-wrap items-center gap-4 text-[13px] text-white/50">
            <span className="flex items-center gap-1.5">
              <Shield size={14} className="text-gold" />
              GMC-Registered Doctors
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} className="text-gold" />
              Team replies in under 60 seconds
            </span>
          </div>
        </div>

        <QuizPanel />
      </div>
    </section>
  );
}

// ── EMBEDDED QUIZ PANEL ─────────────────────────────────────────────────────────
function QuizPanel() {
  return (
    <div id="booking-form" className="clinical-card overflow-hidden p-0">
      <div className="bg-navy px-6 py-4">
        <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-gold">
          Biological Age Scan · Free
        </p>
        <p className="mt-1 text-[13px] text-white/70">
          2 min · Cellular age score · Drip recommendation
        </p>
      </div>
      <div
        className="bg-white"
        style={{ ["--quiz-min-h" as string]: "480px" }}
      >
        <Suspense fallback={<QuizLoading />}>
          <ScanFlow initialGoalSlug="nad-iv" pageSource="iv-nad" />
        </Suspense>
      </div>
    </div>
  );
}

function QuizLoading() {
  return (
    <div className="flex min-h-[420px] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold/30 border-t-gold" />
    </div>
  );
}

// ── STAT HOOK ───────────────────────────────────────────────────────────────────
function StatHook() {
  return (
    <StatHookSection
      eyebrow="Clinical Evidence"
      statValue="~50%"
      statCaption="NAD+ levels drop roughly in half between age 40 and 60"
      body="NAD+ IV is the most direct restoration protocol in clinical use today. See your cellular age before you decide on a dose protocol."
      ctaLabel="See my cellular age"
      ctaHref="#booking-form"
    />
  );
}

// ── INGREDIENTS ─────────────────────────────────────────────────────────────────
function Ingredients() {
  return (
    <InteractiveIngredients
      eyebrow="Cellular Restoration Protocol"
      heading="What's in Your NAD+ IV Drip?"
      subheading="Every NAD+ infusion pairs the active coenzyme with the co-factors that help your cells spend it on repair — not on clearing oxidative damage."
      ingredients={[
        {
          icon: Dna,
          name: "NAD+",
          role: "Cellular Currency",
          description: "Pure Nicotinamide Adenine Dinucleotide — the coenzyme every cell needs for ATP production, DNA repair, and Sirtuin activation.",
          bioAgeNote: "Direct substrate replacement for the co-enzyme that halves between age 40 and 60.",
          hue: 190,
          molecule: "dinucleotide",
          formula: "C₂₁H₂₇N₇O₁₄P₂",
        },
        {
          icon: Atom,
          name: "NMN / NR",
          role: "Precursor Molecules",
          description: "Nicotinamide Mononucleotide and Nicotinamide Riboside — precursor molecules the body uses to synthesise NAD+ when direct substrate is limited.",
          bioAgeNote: "Oral precursors raise NAD+ only modestly. IV is the most direct delivery route.",
          hue: 260,
          molecule: "ring",
          formula: "C₁₁H₁₅N₂O₈P",
        },
        {
          icon: Hexagon,
          name: "B3 / Nicotinamide",
          role: "Salvage Pathway",
          description: "Vitamin B3 in its Nicotinamide form — a supporting substrate along the NAD+ salvage pathway.",
          bioAgeNote: "Downstream NAD+ support for sustained elevation.",
          hue: 40,
          molecule: "ring",
          formula: "C₆H₆N₂O",
        },
        {
          icon: Sparkles,
          name: "Glutathione + C",
          role: "Oxidative Clearance",
          description: "The 'master antioxidant' plus high-dose Vitamin C — synergistic co-factors that clear the oxidative stress NAD+ cycles would otherwise spend on damage repair.",
          bioAgeNote: "Spare NAD+ for DNA repair instead of oxidative-damage clearance.",
          hue: 140,
          molecule: "tripeptide",
          formula: "GSH + C₆H₈O₆",
        },
        {
          icon: Zap,
          name: "B-Complex",
          role: "Methylation Cofactors",
          description: "Full B-vitamin support — cofactors across the methylation and energy-metabolism pathways that NAD+ feeds into.",
          bioAgeNote: "Methylation support — a measurable cellular-age marker on the scan.",
          hue: 280,
          molecule: "chain",
          formula: "B₁-B₁₂",
        },
        {
          icon: Droplet,
          name: "Carrier Fluid",
          role: "Delivery Vehicle",
          description: "Sterile carrier solution calibrated for slow infusion — minimising the flushing and pressure changes that can occur during a rapid NAD+ push.",
          bioAgeNote: "Ensures rapid uptake and comfort during the session.",
          hue: 180,
          molecule: "hub",
          formula: "0.9% NaCl",
        },
      ]}
      ctaLabel="See My Cellular Age"
      ctaHref="#booking-form"
    />
  );
}

// ── BENEFITS ────────────────────────────────────────────────────────────────────
function Benefits() {
  const groups = [
    {
      title: "Cellular Energy",
      items: [
        "Cellular age markers improve within 3–6 sessions in our patient data.*",
        "Energy and cognitive clarity — downstream of mitochondrial ATP cycling.*",
        "Morning energy returns within the loading course for most patients.*",
        "Afternoon crashes resolve as mitochondrial output stabilises.*",
      ],
    },
    {
      title: "Cognition & Recovery",
      items: [
        "Brain fog lifts within 1–3 sessions in most patient reports.*",
        "Word-recall and processing speed track with mitochondrial output.*",
        "Post-viral and post-illness recovery timeline compresses.*",
        "Exercise tolerance and recovery rebuild across the series.*",
      ],
    },
    {
      title: "Longevity Markers",
      items: [
        "Sleep and recovery — NAD+ is a substrate for circadian regulators.*",
        "Sirtuin activation drives DNA-repair capacity on the bio-age axis.*",
        "Inflammation markers decline as oxidative load drops.*",
        "Cellular-age gap closes toward — and sometimes below — chronological.*",
      ],
    },
  ];
  return (
    <section id="benefits" className="section-grey px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <RevealSection>
          <div className="mb-8 text-center">
            <RevealDivider />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
              Cellular Optimisation
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              NAD+ IV Drip Benefits at Our London Clinic — In Bio-Age Units
            </h2>
            <p className="mt-2 text-[14px] text-muted">
              What our patients see on re-scan after a NAD+ loading course plus maintenance.
            </p>
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {groups.map(({ title, items }) => (
            <div key={title} className="clinical-card card-lift p-6">
              <h3 className="font-heading text-[16px] font-bold text-navy">{title}</h3>
              <ul className="mt-4 space-y-2.5">
                {items.map((i) => (
                  <li key={i} className="flex items-start gap-2 text-[13px] text-navy">
                    <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0 text-gold" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-5 text-center text-[11px] italic text-muted">
          *Representative outcomes based on anonymised patient data; individual results vary.
        </p>

        <div className="mt-8 text-center">
          <ScanCTA pixelSource="iv-nad-benefits-cta" />
        </div>
      </div>
    </section>
  );
}

// ── WHO IS THIS FOR ─────────────────────────────────────────────────────────────
function WhoIsItFor() {
  return (
    <CinematicPersonas
      eyebrow="Who Is It For?"
      heading="Is a NAD+ IV Drip Right For You?"
      subheading="Three cellular-age profiles that see the biggest change from a NAD+ IV loading course."
      personas={[
        {
          icon: Battery,
          flag: "Cellular Age 5+ Years Ahead",
          title: "Persistent fatigue",
          description:
            "Low cellular NAD+ manifests as fatigue that rest doesn't fix. Your mitochondria are running on depleted substrate — every ATP cycle requires NAD+, and from age 40 onward levels drop ~50%.",
          improvements: [
            "Restores mitochondrial NAD+ substrate",
            "Accelerates ATP production per cycle",
            "Morning energy returns within loading course",
            "Resolves the 3pm crash for most patients",
          ],
          scene: "fatigue",
          hue: 190,
        },
        {
          icon: Dna,
          flag: "Mitochondrial Strain",
          title: "Brain fog",
          description:
            "Cognitive clarity tracks directly with mitochondrial output. Neurons are the body's most energy-hungry cells — when NAD+ is low, synaptic firing efficiency drops. Patients describe it as 'fog lifting' within 2-3 sessions.",
          improvements: [
            "Fuels high-demand neural ATP cycles",
            "Supports synaptic signal efficiency",
            "Lifts mental fog and improves focus",
            "Word-recall improvements noted within loading phase",
          ],
          scene: "brainfog",
          hue: 260,
        },
        {
          icon: Zap,
          flag: "Slow Recovery + Age 40+",
          title: "Muscle / workout recovery",
          description:
            "The single largest physiological change between 40 and 60 is NAD+ depletion. Slower workout recovery, longer DOMS, reduced training tolerance — all downstream of mitochondrial capacity declining. NAD+ IV is the most direct intervention.",
          improvements: [
            "Accelerates post-exercise ATP repletion",
            "Reduces DOMS duration",
            "Supports muscle protein synthesis pathways",
            "Restores training capacity over loading course",
          ],
          scene: "recovery",
          hue: 140,
        },
      ]}
      ctaLabel="See My Cellular Age"
      ctaHref="#booking-form"
    />
  );
}

// ── COMPARISON TABLE ────────────────────────────────────────────────────────────
function Comparison() {
  return (
    <section id="comparison" className="section-grey px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <RevealSection>
          <div className="mb-8 text-center">
            <RevealDivider />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
              NAD+ IV vs NAD+ Supplements
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              NAD+ IV vs Standard Vitamin Drips &amp; Oral Supplements
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-[14px] text-muted">
              NAD+ supplements and generic IV drips can&apos;t reach therapeutic doses. Here&apos;s why
              a physician-led NAD+ IV infusion works where NMN, NR, and oral NAD+ precursors don&apos;t.
            </p>
          </div>
        </RevealSection>

        <div className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white">
          <div className="grid grid-cols-3 bg-navy text-white">
            <div className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-white/50 sm:px-5 sm:py-4">
              Feature
            </div>
            <div className="flex items-center gap-2 border-l border-white/10 bg-[rgba(196,146,42,0.15)] px-4 py-3 text-[12px] font-semibold text-gold sm:px-5 sm:py-4">
              <Check size={13} strokeWidth={2.5} />
              Our NAD+ IV
            </div>
            <div className="flex items-center gap-2 border-l border-white/10 px-4 py-3 text-[12px] font-semibold sm:px-5 sm:py-4">
              <X size={13} strokeWidth={2} className="text-white/40" />
              Standard Vitamin IV Drip
            </div>
          </div>

          {COMPARISON_ROWS.map(({ category, iv, oral }, i) => (
            <div
              key={category}
              className={`grid grid-cols-3 border-t border-[#e5e7eb] ${i % 2 === 0 ? "bg-white" : "bg-[#f8f9fb]"}`}
            >
              <div className="px-4 py-4 text-[12px] font-semibold text-navy sm:px-5">
                {category}
              </div>
              <div className="border-l border-[#e5e7eb] bg-[rgba(196,146,42,0.03)] px-4 py-4 text-[12px] text-navy sm:px-5">
                {iv}
              </div>
              <div className="border-l border-[#e5e7eb] px-4 py-4 text-[12px] text-muted sm:px-5">
                {oral}
              </div>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-[13px] italic text-navy/80">
          &ldquo;Standard vitamin drips provide raw materials; NAD+ therapy recharges the very engines
          that use those materials.&rdquo;
        </p>
      </div>
    </section>
  );
}

// ── PROTOCOL ────────────────────────────────────────────────────────────────────
function Protocol() {
  return (
    <section id="protocol" className="section-white px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <RevealSection>
          <div className="mb-8 text-center">
            <RevealDivider />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
              Bespoke NAD+ IV Protocol
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              From Scan to Visible Results in 4 Steps
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-[14px] text-muted">
              A physician-led protocol — not a one-size-fits-all NAD+ push.
            </p>
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PROTOCOL_STEPS.map(({ num, title, body }) => (
            <div key={num} className="clinical-card card-lift p-6">
              <div className="font-heading text-[40px] font-bold text-[#e5e7eb]">{num}</div>
              <h3 className="mt-1 font-heading text-[16px] font-bold text-navy">{title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── PRICING ─────────────────────────────────────────────────────────────────────
function Pricing() {
  return (
    <section id="pricing" className="pricing-dark px-4 py-20 sm:py-28">
      <div className="relative z-10 mx-auto max-w-4xl">
        <RevealSection>
          <div className="mb-12 text-center">
            <RevealDivider />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold/70">
              Transparent NAD+ IV Pricing
            </p>
            <h2 className="mt-2 font-heading text-[28px] font-bold text-white sm:text-4xl">
              How Much Does a NAD+ IV Drip Cost in London?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[14px] leading-relaxed text-white/50">
              NAD+ IV therapy from £{PRICE} per session. All prices include a free consultation with
              our GMC-registered doctors.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <span className="trust-pill-dark">
                <CheckCircle2 size={12} className="text-gold" />
                Results in 24–48 hours
              </span>
              <span className="trust-pill-dark">
                <CheckCircle2 size={12} className="text-gold" />
                100% Absorption
              </span>
            </div>
          </div>
        </RevealSection>

        <div className="mx-auto max-w-md pt-4">
          <div className="pricing-card-featured relative p-8 sm:p-10">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
              <span className="pricing-badge">NAD+ Session</span>
            </div>
            <p className="mb-2 mt-2 text-[11px] font-semibold uppercase tracking-[1.5px] text-gold/80">
              Includes free biological age report (£149 value)
            </p>
            <div className="flex items-baseline gap-2">
              <span className="font-heading text-[48px] font-bold text-white">£{PRICE}</span>
              <span className="text-[13px] text-white/40">/ session</span>
            </div>
            <p className="mt-1 text-[12px] text-white/40">2–3 hours · Private suite</p>

            <div className="pricing-divider my-5" />

            <ul className="space-y-2.5">
              {[
                "Full NAD+ infusion",
                "Cellular energy boost",
                "DNA repair activation",
                "GMC-registered doctor",
                "Comfortable private suite",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-[13px] text-white/80">
                  <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0 text-gold" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <ConsultCTA pixelSource="iv-nad-pricing-consult" variant="full" />
            </div>
          </div>

          <p className="mt-6 text-center text-[11px] text-white/35">
            Prices include VAT. Klarna, Clearpay and Ideal Finance (interest free up to £1,000) available for courses.
          </p>
        </div>
      </div>
    </section>
  );
}

// ── TESTIMONIALS ────────────────────────────────────────────────────────────────
function Testimonials() {
  return (
    <CinematicTestimonials
      eyebrow="NAD+ IV Reviews"
      heading="NAD+ IV Drip Reviews — What Our Patients Say"
      subheading="Real patients. Verified on Google. Read what they had to say."
      testimonials={TESTIMONIALS}
      aggregateRating={4.9}
      reviewCount="200+"
      ctaLabel="See My Cellular Age"
      ctaHref="#booking-form"
    />
  );
}

// ── PAYMENTS ────────────────────────────────────────────────────────────────────
function Payments() {
  const options = [
    {
      name: "Klarna",
      title: "Pay in 3",
      body: "Spread the cost over 3 interest-free instalments. No fees, no interest.",
      badge: "0% Interest",
    },
    {
      name: "Clearpay",
      title: "Pay in 4",
      body: "4 equal payments, due every 2 weeks. Always interest-free.",
      badge: "Interest Free",
    },
    {
      name: "Ideal Finance",
      title: "Loans over £500",
      body: "Interest free up to £1,000. Flexible medical loans with fast decisions.",
      badge: "0% up to £1K",
    },
  ];
  return (
    <section id="payments" className="section-white px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <RevealSection>
          <div className="mb-8 text-center">
            <RevealDivider />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
              Flexible Payments
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              Invest in Yourself
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-[14px] text-muted">
              Achieving your wellness goals shouldn&apos;t be a financial burden. We offer seamless
              payment options tailored to your lifestyle.
            </p>
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {options.map(({ name, title, body, badge }) => (
            <div key={name} className="clinical-card card-lift p-6">
              <div className="flex items-center justify-between">
                <span className="font-heading text-[14px] font-bold text-navy">{name}</span>
                <span className="rounded-full bg-[rgba(196,146,42,0.08)] px-2 py-0.5 text-[10px] font-medium text-gold">
                  {badge}
                </span>
              </div>
              <h3 className="mt-3 font-heading text-[18px] font-bold text-navy">{title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── DOCTORS ─────────────────────────────────────────────────────────────────────
function Doctors() {
  return (
    <section id="doctors" className="section-grey px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <RevealSection>
          <div className="mb-8 text-center">
            <RevealDivider />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
              Wellness Experts
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              Meet Your Harley Street NAD+ Doctors
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-[14px] text-muted">
              Our NAD+ IV drip protocols are administered exclusively by GMC-registered doctors
              specialising in NAD+ therapy, regenerative medicine, and functional wellness.
            </p>
          </div>
        </RevealSection>

        <DoctorsGrid />
      </div>
    </section>
  );
}

function DoctorsGrid() {
  const { ref, visibleItems } = useStaggerReveal(Math.min(DOCTORS.length, 4));
  return (
        <div ref={ref} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {DOCTORS.slice(0, 4).map((doc, i) => (
            <div key={doc.initials} className={`clinical-card card-lift flex gap-4 p-5 stagger-item ${visibleItems[i] ? "is-visible" : ""}`}>
              <Image
                src={(doc as unknown as { image: string }).image}
                alt={doc.name}
                width={56}
                height={56}
                className="h-14 w-14 flex-shrink-0 rounded-2xl object-cover"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-heading text-[15px] font-bold text-navy">{doc.name}</h3>
                    <p className="text-[12px] font-medium text-gold">{doc.title}</p>
                  </div>
                  <span className="badge-navy flex-shrink-0">GMC</span>
                </div>
                <p className="mt-1 text-[10px] text-muted">{doc.credentials}</p>
                <p className="mt-2 line-clamp-4 text-[12px] leading-relaxed text-muted">{doc.bio}</p>
              </div>
            </div>
          ))}
        </div>
  );
}

// ── HERITAGE ────────────────────────────────────────────────────────────────────
function Heritage() {
  const stats = [
    { v: "Est.", l: "Clinical Excellence" },
    { v: "6,000+", l: "Assessments Completed" },
    { v: "5★", l: "Patient Rating" },
    { v: "GMC", l: "Registered Doctors" },
  ];
  return (
    <section id="heritage" className="section-white px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <RevealSection>
          <div className="mb-8 text-center">
            <RevealDivider />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
              Established Clinical Standards
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              Clinical Rigour. London&apos;s Harley Street NAD+ Clinic.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">
              Harley Street Wellness is a dedicated <strong className="text-navy">NAD+ clinic</strong>{" "}
              built on the principle that true wellness starts at the cellular level. Our physician-led
              NAD+ IV therapy, Myers Cocktail, Methylene Blue, and advanced infusion protocols are
              delivered by GMC-registered doctors across our London and Glasgow clinics.
            </p>
          </div>
        </RevealSection>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map(({ v, l }) => (
            <div key={l} className="clinical-card card-lift p-5 text-center">
              <div className="font-heading text-[26px] font-bold gold-text">
                <AnimatedCounter value={v} />
              </div>
              <div className="mt-1 text-[11px] text-muted">{l}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <ScanCTA pixelSource="iv-nad-heritage-cta" />
        </div>
      </div>
    </section>
  );
}

// ── FAQ ─────────────────────────────────────────────────────────────────────────
function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section-grey px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <RevealSection>
          <div className="mb-8 text-center">
            <RevealDivider />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
              NAD+ IV FAQs
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              NAD+ IV London FAQs — Cost, Near Me, Side Effects &amp; Safety
            </h2>
            <p className="mt-2 text-[14px] text-muted">
              Everything you need to know about NAD+ IV therapy, NAD+ infusions, and NAD+ treatment
              at our London and Glasgow clinics.
            </p>
          </div>
        </RevealSection>

        <div className="space-y-2">
          {FAQS.map(({ q, a }, i) => (
            <div key={i} className="clinical-card overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left"
                aria-expanded={open === i}
              >
                <span className="text-[14px] font-semibold text-navy">{q}</span>
                <ChevronDown
                  size={16}
                  strokeWidth={2}
                  className={`flex-shrink-0 text-muted transition-transform duration-200 ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div className={`grid transition-all duration-200 ease-out ${open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <div className="border-t border-[#f0f2f5] px-5 pb-5 pt-3">
                    <p className="text-[13px] leading-relaxed text-muted">{a}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <ScanCTA pixelSource="iv-nad-faq-cta" />
        </div>
      </div>
    </section>
  );
}

// ── CONTACT ─────────────────────────────────────────────────────────────────────
function Contact() {
  return (
    <section id="contact" className="bg-navy px-4 py-16 text-white sm:py-24">
      <div className="mx-auto max-w-5xl">
        <RevealSection>
          <div className="mb-8 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold">
              Clinic Locations
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold sm:text-4xl">
              Visit Our Clinics
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-[13px] text-white/60">
              Three UK locations across London and Glasgow — our team will match you to the nearest
              clinic after your free assessment.
            </p>
          </div>
        </RevealSection>

        {/* Locations grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {LONDON_CLINICS.map((c, idx) => (
            <div
              key={c.address}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.03)]"
            >
              <div className="img-hover-zoom overflow-hidden">
                <Image
                  src={idx === 0 ? "/images/clinic/10-harley-street.png" : "/images/clinic/chancery-lane.png"}
                  alt={`${c.name} clinic`}
                  width={480}
                  height={300}
                  className="aspect-[16/10] w-full object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-gold">
                  <MapPin size={18} />
                  <span className="text-[11px] font-bold uppercase tracking-[1.5px]">London</span>
                </div>
                <h3 className="mt-3 font-heading text-[15px] font-bold">{c.name}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-white/60">{c.address}</p>
              </div>
            </div>
          ))}

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.03)]">
            <div className="img-hover-zoom overflow-hidden">
              <Image
                src="/images/clinic/glasgow-centre.png"
                alt={`${GLASGOW_CLINIC.name} clinic`}
                width={480}
                height={300}
                className="aspect-[16/10] w-full object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 text-gold">
                <MapPin size={18} />
                <span className="text-[11px] font-bold uppercase tracking-[1.5px]">Glasgow</span>
              </div>
              <h3 className="mt-3 font-heading text-[15px] font-bold">{GLASGOW_CLINIC.name}</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-white/60">
                {GLASGOW_CLINIC.address}
              </p>
            </div>
          </div>
        </div>

        {/* Phone + WhatsApp grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          <a
            href={`tel:${PHONES.londonTel}`}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.03)] p-5 transition-colors hover:border-gold/50"
          >
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[rgba(196,146,42,0.12)]">
              <Phone size={18} className="text-gold" />
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[1.5px] text-white/50">
                London Clinics
              </div>
              <div className="text-[15px] font-semibold text-white">{PHONES.londonDisplay}</div>
            </div>
          </a>

          <a
            href={`tel:${PHONES.glasgowTel}`}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.03)] p-5 transition-colors hover:border-gold/50"
          >
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[rgba(196,146,42,0.12)]">
              <Phone size={18} className="text-gold" />
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[1.5px] text-white/50">
                Glasgow Clinic
              </div>
              <div className="text-[15px] font-semibold text-white">{PHONES.glasgowDisplay}</div>
            </div>
          </a>

          <a
            href={`https://wa.me/${PHONES.whatsappInternational}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.03)] p-5 transition-colors hover:border-gold/50"
          >
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[rgba(37,211,102,0.15)]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="#25D366"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.002-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[1.5px] text-white/50">
                WhatsApp
              </div>
              <div className="text-[15px] font-semibold text-white">{PHONES.whatsappDisplay}</div>
            </div>
          </a>
        </div>

        <div className="mt-10 text-center">
          <ConsultCTA pixelSource="iv-nad-contact-consult" variant="lg" />
          <p className="mt-4 text-[11px] text-white/40">
            GMC-registered doctors · London &amp; Glasgow · No obligation
          </p>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center">
          <p className="text-[10px] leading-relaxed text-white/30">
            The information on this page is provided for educational and informational purposes only
            and does not constitute medical advice. Individual results may vary. All consultations
            and treatments are carried out by GMC-registered doctors at our clinics.
          </p>
          <p className="mt-3 text-[11px] text-white/30">
            © {new Date().getFullYear()} Harley Street Wellness. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}