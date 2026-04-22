"use client";

import { Suspense, useState, useCallback } from "react";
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
  Battery,
  ChevronDown,
  ChevronRight,
  Check,
  X,
  Clock,
  Syringe,
} from "lucide-react";
import { DOCTORS } from "@/lib/goalData";
import { PixelEvents } from "@/lib/pixel";
import ScanFlow from "@/components/quiz/ScanFlow";
import { ScanCTA, ConsultCTA } from "@/components/iv/CTAButtons";
import { BioAgeHookCard } from "@/components/iv/BioAgeHookCard";
import { ReportPreviewStrip } from "@/components/iv/ReportPreviewStrip";
import { HowTheScanWorks } from "@/components/iv/HowTheScanWorks";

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

// ── SYMPTOM CAROUSEL ────────────────────────────────────────────────────────────
const SYMPTOM_SLIDES = [
  {
    tag: "CHRONIC FATIGUE",
    title: "Always Exhausted — Beyond Coffee & Sleep",
    body:
      "If you experience persistent fatigue that sleep doesn't fix, your cells may be NAD+ depleted. NAD+ powers mitochondrial ATP production — when it's low, your body can't produce enough cellular energy to keep up.",
    symptoms: [
      "Constant tiredness that no amount of sleep fixes",
      "Unrefreshing sleep — wake up already exhausted",
      "Afternoon energy crashes at 2–4pm",
      "Needing stimulants (coffee, energy drinks) just to function",
    ],
  },
  {
    tag: "COGNITIVE DECLINE",
    title: "Brain Fog & Mental Clarity Issues",
    body:
      "Your brain consumes 20% of your body's energy. When NAD+ levels drop, neurons are starved of ATP — causing the cognitive slowing, word-recall lapses, and mental sluggishness that NAD+ IV therapy can reverse.",
    symptoms: [
      "Persistent brain fog and poor concentration",
      "Forgetting words, names, or why you walked into a room",
      "Mental fatigue by early afternoon",
      "Slower processing when tasks stack up",
    ],
  },
  {
    tag: "ANTI-AGING",
    title: "Premature Aging at a Cellular Level",
    body:
      "NAD+ activates Sirtuins — the 'longevity genes' that repair DNA and slow cellular aging. By middle age, natural NAD+ levels drop ~50%. If you're noticing visible and internal signs of premature aging, NAD+ IV directly restores the substrate your body needs.",
    symptoms: [
      "Visible signs of aging (lines, skin quality, recovery)",
      "Slower recovery from exercise and minor illness",
      "Low stamina and reduced exercise tolerance",
      "Feeling older than your chronological age",
    ],
  },
  {
    tag: "AUTOIMMUNE & INFLAMMATION",
    title: "Chronic Inflammation Draining Your Reserves",
    body:
      "Chronic inflammation and autoimmune activity consume NAD+ reserves rapidly — leaving cells unable to self-repair. Restoring NAD+ activates PARP enzymes for DNA repair and reduces oxidative stress, offering relief where other approaches have failed.",
    symptoms: [
      "Systemic inflammation and flare-ups",
      "Autoimmune fatigue that nothing touches",
      "Joint stiffness and unexplained aches",
      "Slow wound healing and tissue repair",
    ],
  },
  {
    tag: "RECOVERY",
    title: "Post-Viral, Post-Illness & Long COVID",
    body:
      "Long COVID and post-viral fatigue often stem from mitochondrial dysfunction and NAD+ depletion. NAD+ IV therapy has shown real promise in addressing the cellular energy deficit that conventional recovery protocols miss.",
    symptoms: [
      "Fatigue persisting months after a viral illness",
      "Exercise intolerance and post-exertional malaise",
      "Brain fog that started with or worsened after illness",
      "Shortness of breath or reduced cardio tolerance",
    ],
  },
];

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
const CASE_STUDIES = [
  {
    title: "James, 54. Cellular age at scan: 62. After 8 NAD+ sessions over 10 weeks: 55.",
    profile:
      "Male, 54. Cellular age at scan: 62 — eight years ahead of chronological. Senior partner at a law firm presenting with 18+ months of persistent fatigue, brain fog, disrupted sleep, and low motivation. Previous GP consultations returned normal bloodwork.",
    assessment:
      "Bio-age report flagged heavy mitochondrial strain and functionally depleted NAD+ based on symptoms and age. Prime candidate for an NAD+ IV loading course to close the cellular-age gap.",
    protocol: [
      "Advanced NAD+ IV Drip × 8 sessions over 10 weeks (loading: 4 sessions / 10 days, then fortnightly)",
      "Glutathione + high-dose Vitamin C added from session 3",
      "Re-scan at week 10 to reassess cellular age",
    ],
    outcome:
      "By session 3, significant improvement in morning energy and mental clarity. Re-scan at week 10 put his cellular age at 55 — a 7-year drop, and within one year of chronological. Transitioned to monthly maintenance.",
    quote:
      "I'd been told for years my fatigue was just stress. Watching my cellular age drop from 62 to 55 on the re-scan was the single best proof point — the number moved, not just how I felt.",
    attribution: "James, 54 — NAD+ Patient",
  },
  {
    title: "Daniel, 38. Cellular age at scan: 47. After 5 sessions over 6 weeks: 40.",
    profile:
      "Male, 38. Cellular age at scan: 47 — nine years ahead of chronological. Software engineer six weeks into persistent post-COVID fatigue with exercise intolerance, brain fog, and shortness of breath. NHS GP ruled out cardiac/pulmonary pathology.",
    assessment:
      "Bio-age report flagged textbook convalescent mitochondrial dysfunction, systemic inflammation markers, and NAD+ depletion. Clear indication for a loading NAD+ IV course plus oxidative-stress clearance.",
    protocol: [
      "Advanced NAD+ IV Drip × 5 sessions over 2 weeks (loading), then bi-weekly",
      "Glutathione boost added from session 2 for oxidative-stress clearance",
      "Re-scan at week 6 to reassess cellular age",
    ],
    outcome:
      "Exercise tolerance returned by week 3. Brain fog lifted progressively. Re-scan at week 6 placed cellular age at 40 — a 7-year drop, and within two years of chronological. ~80% return to pre-illness baseline.",
    quote:
      "Six weeks of dragging myself around and my GP told me to wait it out. Three sessions in and the fatigue started lifting. Seeing my cellular age drop from 47 to 40 was proof the intervention actually worked.",
    attribution: "Daniel, 38 — NAD+ Post-illness Patient",
  },
  {
    title: "Emma, 46. Cellular age at scan: 53. After 6 sessions over 8 weeks: 47.",
    profile:
      "Female, 46. Cellular age at scan: 53 — seven years ahead of chronological. Unrefreshing sleep for over a year, word-recall lapses, and mid-afternoon crashes despite a disciplined sleep routine and supplement stack (oral NMN + NR for 9 months).",
    assessment:
      "Bio-age report flagged mitochondrial strain and slow cellular repair consistent with under-conversion of oral NAD+ precursors. Ideal candidate for direct IV substrate delivery to bypass the precursor-to-NAD+ conversion bottleneck.",
    protocol: [
      "Advanced NAD+ IV Drip × 6 sessions over 8 weeks",
      "B-Complex and electrolyte carrier optimised per scan",
      "Re-scan at week 8 to reassess cellular age",
    ],
    outcome:
      "Sleep depth visibly improved from session 2. Afternoon crashes resolved by session 4. Re-scan at week 8 placed cellular age at 47 — a 6-year drop, and within one year of chronological.",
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
        <StatHook />
        <HowTheScanWorks pixelSource="iv-nad-how" />
        <Ingredients />
        <Benefits />
        <WhoIsItFor />
        <Comparison />
        <Protocol />
        <Pricing />
        <CaseStudies />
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
              Physician-Led IV Therapy · UK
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
    <section id="top" className="section-white px-4 pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        {/* Left column: pitch */}
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-[rgba(196,146,42,0.08)] px-3 py-1">
            <Syringe size={12} className="text-gold" />
            <span className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#a87820]">
              NAD+ IV Clinic · London &amp; Glasgow
            </span>
          </div>

          <h1 className="font-heading text-[30px] font-bold leading-[1.08] text-navy sm:text-5xl md:text-[54px]">
            Unlock Cellular Rejuvenation &amp; Peak Energy
          </h1>

          <p className="mt-3 text-[14px] font-semibold uppercase tracking-[1.5px] text-gold">
            Physician-Led NAD+ IV Drip Therapy · From £{PRICE}
          </p>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-[17px]">
            <strong className="text-navy">NAD+ IV</strong> is the most direct way to restore cellular
            NAD+ — but only for the right cellular profile. Before you book, see your biological age.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {TRUST_PILLS.map((pill) => (
              <span key={pill} className="trust-pill">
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

          <div className="mt-6 flex flex-wrap items-center gap-4 text-[13px] text-muted">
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

        {/* Right column: embedded NAD+ assessment quiz */}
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
          <ScanFlow initialGoalSlug="nad-iv" />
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
    <section className="bg-navy px-4 py-12 text-white sm:py-16">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-8 md:grid-cols-[auto_1fr]">
        <div className="text-center md:text-left">
          <div className="font-heading text-[72px] font-bold leading-none text-gold sm:text-[96px]">
            ~50%
          </div>
          <div className="mt-1 text-[11px] font-bold uppercase tracking-[2px] text-white/50">
            NAD+ levels drop roughly in half between age 40 and 60
          </div>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-white/80 sm:text-[17px]">
          NAD+ IV is the most direct restoration protocol in clinical use today. See your cellular
          age before you decide on a dose protocol.
        </p>
      </div>
    </section>
  );
}

// ── INGREDIENTS ─────────────────────────────────────────────────────────────────
function Ingredients() {
  const items = [
    {
      icon: Dna,
      title: "NAD+",
      body:
        "Pure Nicotinamide Adenine Dinucleotide — the coenzyme every cell needs for ATP production, DNA repair, and Sirtuin activation.",
      bioAge:
        "Direct substrate replacement for the co-enzyme that halves between age 40 and 60.",
    },
    {
      icon: Battery,
      title: "NMN / NR precursors",
      body:
        "Nicotinamide Mononucleotide and Nicotinamide Riboside — precursor molecules the body uses to synthesise NAD+ when direct substrate is limited.",
      bioAge:
        "Oral precursors raise NAD+ only modestly. IV is the most direct delivery route.",
    },
    {
      icon: Zap,
      title: "B3 / Nicotinamide",
      body:
        "Vitamin B3 in its Nicotinamide form — a supporting substrate along the NAD+ salvage pathway.",
      bioAge:
        "Downstream NAD+ support for sustained elevation.",
    },
    {
      icon: Sparkles,
      title: "Glutathione + High-Dose Vitamin C",
      body:
        "The 'master antioxidant' plus high-dose Vitamin C — synergistic co-factors that clear the oxidative stress NAD+ cycles would otherwise spend on damage repair.",
      bioAge:
        "Spare NAD+ for DNA repair instead of oxidative-damage clearance.",
    },
    {
      icon: Shield,
      title: "B-Complex",
      body:
        "Full B-vitamin support — cofactors across the methylation and energy-metabolism pathways that NAD+ feeds into.",
      bioAge:
        "Methylation support — a measurable cellular-age marker on the scan.",
    },
    {
      icon: Droplets,
      title: "Electrolytes / carrier fluid",
      body:
        "Sterile carrier solution calibrated for slow infusion — minimising the flushing and pressure changes that can occur during a rapid NAD+ push.",
      bioAge:
        "Ensures rapid uptake and comfort during the session.",
    },
  ];
  return (
    <section id="ingredients" className="section-white px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            Cellular Restoration Protocol
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            What&apos;s in Your NAD+ IV Drip?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-muted sm:text-[15px]">
            Every NAD+ infusion pairs the active coenzyme with the co-factors that help your cells
            spend it on repair — not on clearing oxidative damage.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, body, bioAge }) => (
            <div key={title} className="clinical-card p-6">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-gold/25 bg-[rgba(196,146,42,0.08)]">
                <Icon size={20} strokeWidth={1.8} className="text-gold" />
              </div>
              <h3 className="font-heading text-[15px] font-bold text-navy">{title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{body}</p>
              <p className="mt-2 text-[12px] italic leading-relaxed text-[#7a5a18]">{bioAge}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <ScanCTA pixelSource="iv-nad-ingredients-cta" />
        </div>
      </div>
    </section>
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
    <section id="benefits" className="section-grey px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            Cellular Optimisation
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            NAD+ IV Drip Benefits — In Bio-Age Units
          </h2>
          <p className="mt-2 text-[14px] text-muted">
            What our patients see on re-scan after a NAD+ loading course plus maintenance.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {groups.map(({ title, items }) => (
            <div key={title} className="clinical-card p-6">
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
  const personas = [
    {
      tag: "Cellular age 5+ years ahead",
      title: "Persistent fatigue",
      body:
        "Low cellular NAD+ manifests as fatigue that rest doesn't fix.",
    },
    {
      tag: "Mitochondrial strain",
      title: "Brain fog",
      body:
        "Cognitive clarity tracks with mitochondrial output. NAD+ is the substrate for every ATP cycle.",
    },
    {
      tag: "Age 40+",
      title: "Longevity protocol",
      body:
        "The single largest physiological change between 40 and 60 is NAD+ depletion.",
    },
  ];
  return (
    <section id="who-for" className="section-white px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            Who Is It For?
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            Is a NAD+ IV Drip Right For You?
          </h2>
          <p className="mt-2 text-[14px] text-muted">
            Three cellular-age profiles that see the biggest change from a NAD+ IV loading course.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {personas.map(({ tag, title, body }) => (
            <div key={title} className="clinical-card p-6">
              <p className="text-[11px] font-bold uppercase tracking-[2px] text-gold">{tag}</p>
              <h3 className="mt-1 font-heading text-[20px] font-bold text-navy sm:text-[22px]">
                {title}
              </h3>
              <p className="mt-3 text-[13px] leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── COMPARISON TABLE ────────────────────────────────────────────────────────────
function Comparison() {
  return (
    <section id="comparison" className="section-grey px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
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
    <section id="protocol" className="section-white px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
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

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PROTOCOL_STEPS.map(({ num, title, body }) => (
            <div key={num} className="clinical-card p-6">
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
    <section id="pricing" className="section-grey px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            Transparent NAD+ IV Pricing
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            How Much Does NAD+ IV Drip Cost in the UK?
          </h2>
          <p className="mt-2 text-[14px] text-muted">
            NAD+ IV therapy from £{PRICE} per session. All prices include a free consultation with
            our GMC-registered doctors.
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <span className="trust-pill">
              <CheckCircle2 size={12} className="text-gold" />
              Results in 24–48 hours
            </span>
            <span className="trust-pill">
              <CheckCircle2 size={12} className="text-gold" />
              100% Absorption
            </span>
          </div>
        </div>

        <div className="mx-auto max-w-md">
          <div className="clinical-card relative overflow-hidden p-7 ring-2 ring-gold/30">
            <div className="badge-gold absolute -top-3 left-7">NAD+ Session</div>
            <p className="mb-1 mt-4 text-[12px] font-semibold uppercase tracking-[1.5px] text-gold">
              Includes your free biological age report (£149 value)
            </p>
            <div className="flex items-baseline gap-2">
              <span className="font-heading text-[44px] font-bold text-navy">£{PRICE}</span>
              <span className="text-[13px] text-muted">/ session</span>
            </div>
            <p className="mt-1 text-[12px] text-muted">2–3 hours · Private suite</p>

            <ul className="mt-5 space-y-2 border-t border-[#f0f2f5] pt-5">
              {[
                "Full NAD+ infusion",
                "Cellular energy boost",
                "DNA repair activation",
                "GMC-registered doctor",
                "Comfortable private suite",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2 text-[13px] text-navy">
                  <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0 text-gold" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <ConsultCTA pixelSource="iv-nad-pricing-consult" variant="full" />
            </div>
          </div>

          <p className="mt-4 text-center text-[11px] text-muted">
            Prices include VAT. Klarna, Clearpay and medical financing available for courses.
          </p>
        </div>
      </div>
    </section>
  );
}

// ── CASE STUDIES ────────────────────────────────────────────────────────────────
function CaseStudies() {
  const [active, setActive] = useState(0);
  const cs = CASE_STUDIES[active];
  return (
    <section id="case-studies" className="section-white px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            NAD+ IV Before &amp; After
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            NAD+ IV Results — Real Patient Before &amp; After Journeys
          </h2>
          <p className="mt-2 text-[14px] text-muted">
            Every NAD+ IV case is unique. These are real patient outcomes from our clinics.
          </p>
        </div>

        <div className="mb-5 flex flex-wrap gap-2">
          {CASE_STUDIES.map((c, i) => (
            <button
              key={c.title}
              onClick={() => setActive(i)}
              className={`rounded-full border px-4 py-2 text-[12px] font-semibold transition-colors ${
                i === active
                  ? "border-gold bg-[rgba(196,146,42,0.08)] text-gold"
                  : "border-border bg-white text-muted hover:border-gold/40"
              }`}
            >
              Case Study {i + 1}: {c.title}
            </button>
          ))}
        </div>

        <div className="clinical-card p-6 sm:p-8">
          <h3 className="font-heading text-[22px] font-bold text-navy">{cs.title}</h3>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-gold">
                Patient Profile
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">{cs.profile}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-gold">
                Initial Assessment
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">{cs.assessment}</p>
            </div>
          </div>

          <div className="mt-5">
            <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-gold">
              Treatment Protocol
            </p>
            <ul className="mt-2 space-y-2">
              {cs.protocol.map((p) => (
                <li key={p} className="flex items-start gap-2 text-[13px] text-navy">
                  <span className="mt-0.5 text-gold">✦</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5">
            <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-gold">Outcome</p>
            <p className="mt-1 text-[13px] leading-relaxed text-muted">{cs.outcome}</p>
          </div>

          <blockquote className="mt-6 rounded-xl border border-gold/20 bg-[rgba(196,146,42,0.04)] p-5">
            <Quote size={18} className="mb-2 text-gold/50" />
            <p className="text-[14px] italic leading-relaxed text-navy">
              &ldquo;{cs.quote}&rdquo;
            </p>
            <p className="mt-3 text-[12px] font-semibold text-muted">— {cs.attribution}</p>
          </blockquote>

          <div className="mt-5">
            <ScanCTA pixelSource="iv-nad-cases-cta" />
          </div>
        </div>

        <p className="mt-6 text-center text-[11px] italic text-muted">
          Representative outcomes based on anonymised patient data; individual results vary.
        </p>
      </div>
    </section>
  );
}

// ── TESTIMONIALS ────────────────────────────────────────────────────────────────
function Testimonials() {
  return (
    <section id="testimonials" className="section-grey px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            NAD+ IV Reviews
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            NAD+ IV Drip Reviews — What Our Patients Say
          </h2>
          <div className="mt-3 flex items-center justify-center gap-2">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={14} fill="#f59e0b" strokeWidth={0} />
              ))}
            </div>
            <span className="text-[13px] text-muted">
              4.9 out of 5 — Based on 200+ verified reviews
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <article key={t.author} className="clinical-card flex flex-col p-6">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={13} fill="#f59e0b" strokeWidth={0} />
                ))}
              </div>
              <h3 className="mt-3 font-heading text-[15px] font-bold text-navy">
                &ldquo;{t.headline}&rdquo;
              </h3>
              <p className="mt-3 flex-1 text-[13px] italic leading-relaxed text-muted">
                &ldquo;{t.body}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3 border-t border-[#f0f2f5] pt-4">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-navy text-[12px] font-bold text-white">
                  {t.initial}
                </div>
                <div className="flex-1">
                  <div className="text-[13px] font-semibold text-navy">{t.author}</div>
                  <div className="text-[10px] text-muted">Verified Patient · Google</div>
                </div>
              </div>
              <p className="mt-2 text-[10px] text-muted">
                {t.treatment} · {t.month}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <ScanCTA pixelSource="iv-nad-testimonials-cta" />
        </div>
      </div>
    </section>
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
      name: "Medical Financing",
      title: "Loans over £500",
      body: "Flexible medical loans with competitive rates and fast decisions.",
      badge: "Available at Checkout",
    },
  ];
  return (
    <section id="payments" className="section-white px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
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

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {options.map(({ name, title, body, badge }) => (
            <div key={name} className="clinical-card p-6">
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
    <section id="doctors" className="section-grey px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            Wellness Experts
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            Meet Your NAD+ Specialists
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-[14px] text-muted">
            Our NAD+ IV drip protocols are administered exclusively by GMC-registered doctors
            specialising in NAD+ therapy, regenerative medicine, and functional wellness.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {DOCTORS.slice(0, 4).map((doc) => (
            <div key={doc.initials} className="clinical-card flex gap-4 p-5">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-navy text-[16px] font-bold text-white">
                {doc.initials}
              </div>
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
      </div>
    </section>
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
    <section id="heritage" className="section-white px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            Established Clinical Standards
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            Clinical Rigour. The UK&apos;s Longevity Specialists.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">
            Harley Street Wellness is a dedicated <strong className="text-navy">NAD+ clinic</strong>{" "}
            built on the principle that true wellness starts at the cellular level. Our physician-led
            NAD+ IV therapy, Myers Cocktail, Methylene Blue, and advanced infusion protocols are
            delivered by GMC-registered doctors across our London and Glasgow clinics.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map(({ v, l }) => (
            <div key={l} className="clinical-card p-5 text-center">
              <div className="font-heading text-[26px] font-bold text-navy">{v}</div>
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
    <section id="faq" className="section-grey px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            NAD+ IV FAQs
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            NAD+ IV Drip FAQs — Cost, Near Me, Side Effects &amp; Safety
          </h2>
          <p className="mt-2 text-[14px] text-muted">
            Everything you need to know about NAD+ IV therapy, NAD+ infusions, and NAD+ treatment
            at our London and Glasgow clinics.
          </p>
        </div>

        <div className="space-y-2">
          {FAQS.map(({ q, a }, i) => (
            <div key={i} className="clinical-card overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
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
              {open === i && (
                <div className="border-t border-[#f0f2f5] px-5 pb-5 pt-3">
                  <p className="text-[13px] leading-relaxed text-muted">{a}</p>
                </div>
              )}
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
    <section id="contact" className="bg-navy px-4 py-14 text-white sm:py-20">
      <div className="mx-auto max-w-5xl">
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

        {/* Locations grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {LONDON_CLINICS.map((c) => (
            <div
              key={c.address}
              className="rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.03)] p-6"
            >
              <div className="flex items-center gap-2 text-gold">
                <MapPin size={18} />
                <span className="text-[11px] font-bold uppercase tracking-[1.5px]">London</span>
              </div>
              <h3 className="mt-3 font-heading text-[15px] font-bold">{c.name}</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-white/60">{c.address}</p>
            </div>
          ))}

          <div className="rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.03)] p-6">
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
          <ConsultCTA pixelSource="iv-nad-faq-consult" variant="lg" />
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

// ── SHARED CTA (unused — kept for Task 9 removal) ───────────────────────────────
function BookCTA({
  label,
  variant = "default",
}: {
  label: string;
  variant?: "default" | "full" | "lg";
}) {
  const onClick = useCallback(() => {
    if (typeof window === "undefined") return;
    PixelEvents.bookingClick("iv-nad-lp-cta");
    const el = document.getElementById("booking-form");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const base =
    "gold-gradient inline-flex items-center justify-center gap-2 rounded-xl font-heading font-bold text-white transition-opacity hover:opacity-95";
  const sizing =
    variant === "full"
      ? "w-full px-6 py-4 text-[14px] uppercase tracking-[1px]"
      : variant === "lg"
        ? "px-10 py-4 text-[15px] uppercase tracking-[1px]"
        : "px-7 py-3.5 text-[14px]";
  return (
    <button onClick={onClick} className={`${base} ${sizing}`}>
      {label}
      <ChevronRight size={16} />
    </button>
  );
}
