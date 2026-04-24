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
  Zap,
  Droplets,
  ChevronDown,
  Check,
  X,
  Clock,
  Heart,
  Atom,
  Hexagon,
  Sparkles,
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
import { IMMUNITY_SCIENCE } from "@/lib/scienceContent";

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

const SINGLE_PRICE = 375;
const PACK_PRICE = 999;
const ANNUAL_PRICE = 3750;

const PHONE_DISPLAY = "020 4628 3165";
const PHONE_TEL = "02046283165";

const LONDON_CLINICS = [
  { name: "Harley Street", address: "10 Harley Street, London W1G 9PF" },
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

const COMPARISON_ROWS = [
  {
    category: "Personalized via biological age scan",
    iv: "✅ Protocol matched to your bio-age report",
    oral: "❌ One-size-fits-all, no pre-screen",
  },
  {
    category: "Dose of Vitamin C",
    iv: "15,000 mg delivered directly to bloodstream",
    oral: "~200–400 mg absorbed per oral dose (gut transporter limit)",
  },
  {
    category: "Absorption",
    iv: "100% bioavailability — bypasses digestion entirely",
    oral: "5–15% for most oral vitamins; much lower for iron and B12",
  },
  {
    category: "Time to Effect",
    iv: "24–48 hours — immune cells resourced within the session",
    oral: "Weeks of consistent daily dosing, if absorption is even adequate",
  },
  {
    category: "Session Time",
    iv: "Single 45–60 minute IV session",
    oral: "Daily tablets, inconsistent effect, ongoing cost",
  },
];

const PROTOCOL_STEPS = [
  {
    num: "01",
    title: "Scan",
    body: "2-minute immune age assessment. No cameras, no labs.",
  },
  {
    num: "02",
    title: "Report",
    body:
      "Your immune age score plus inflammation markers and drip-match recommendation.",
  },
  {
    num: "03",
    title: "Consultation",
    body:
      "Our GMC-registered doctor reviews your report and tailors the Mega Boost protocol.",
  },
  {
    num: "04",
    title: "Drip session",
    body:
      "Administered in clinic by a specialist nurse. Sessions ~45 minutes.",
  },
];

const CASE_STUDIES: CaseStudy[] = [
  {
    patientName: "Marcus",
    patientAge: 42,
    context: "Busy parent · 2 young children · 8 months of constant low-grade illness",
    metricLabel: "Immune Age",
    beforeValue: 51,
    afterValue: 44,
    sessionsLabel: "After 4 sessions + lifestyle plan",
    protocol: [
      "Immunity Mega Boost × 4 sessions over 4 weeks (Vitamin C 15g + Zinc + Glutathione)",
      "B12 IV boost on alternating weeks",
      "Vitamin D IV loading dose in session 1",
      "Re-scan at week 5 to reassess immune age",
    ],
    outcome:
      "By session 2, energy was 'back to his 20s'. Re-scan at week 5 put immune age at 44 — within two years of chronological. Now on monthly maintenance.",
    quote:
      "Watching my immune age drop from 51 to 44 on the re-scan was the single best proof point. I wasn&apos;t just feeling better — the number moved.",
    attribution: "Marcus, 42 — Immunity Mega Boost Patient",
  },
  {
    patientName: "Helena",
    patientAge: 44,
    context: "Management consultant · 80+ flights/year · infection every 6 weeks",
    metricLabel: "Immune Age",
    beforeValue: 52,
    afterValue: 46,
    sessionsLabel: "After 6 sessions over 12 weeks",
    protocol: [
      "Immunity Mega Boost × 6 sessions over 12 weeks",
      "Session timed 48 hours before each long-haul trip",
      "Follow-up Immunity IV within 72 hours of return",
      "Re-scan at week 12",
    ],
    outcome:
      "Infection rate dropped from once every 6 weeks to zero. Re-scan at week 12 placed immune age at 46 — a 6-year drop, within two years of chronological.",
    quote:
      "I used to plan for being ill after every international trip. The Mega Boost changed that completely — and the re-scan put a number on it.",
    attribution: "Helena, 44 — Immunity Mega Boost Patient",
  },
  {
    patientName: "Ravi",
    patientAge: 36,
    context: "Post-COVID fatigue · 6 weeks in · depleted Vitamin C + Zinc after antibiotic course",
    metricLabel: "Immune Age",
    beforeValue: 45,
    afterValue: 38,
    sessionsLabel: "After 3 sessions post-COVID",
    protocol: [
      "Immunity Mega Boost × 3 sessions over 3 weeks",
      "Glutathione boost added from session 2 for oxidative-stress clearance",
      "Re-scan at week 4 to reassess immune age",
    ],
    outcome:
      "By session 2, post-viral fatigue was lifting. Re-scan at week 4 placed immune age at 38 — a 7-year drop, within two years of chronological. Back to pre-illness baseline.",
    quote:
      "Six weeks of dragging myself around. Three sessions in and the fatigue lifted. Seeing my immune age drop to 38 was the proof the intervention actually worked.",
    attribution: "Ravi, 36 — Post-illness Mega Boost Patient",
  },
];

const TESTIMONIALS = [
  {
    headline: "Back to feeling like myself.",
    body:
      "After a nasty flu in January I just couldn&apos;t shake the tiredness. Three Immunity IV sessions and I felt normal again within two weeks. The team was brilliant — everything explained, no pressure.",
    initial: "L",
    author: "Laura W.",
    treatment: "Immunity Pack × 3",
    month: "February 2026",
  },
  {
    headline: "Finally, a B12 that actually works.",
    body:
      "I&apos;ve been on oral B12 for years with no difference. One IV session and the tingling in my fingers started easing by the next morning. Night and day vs tablets.",
    initial: "R",
    author: "Ravi S.",
    treatment: "B12 + Immunity IV",
    month: "January 2026",
  },
  {
    headline: "My winter-illness record is broken.",
    body:
      "I catch everything our kids bring home from school. Started the Annual Shield in October and I&apos;m on session 5 — haven&apos;t had a single real illness this winter. That&apos;s never happened.",
    initial: "H",
    author: "Hannah P.",
    treatment: "Annual Shield",
    month: "March 2026",
  },
];

const FAQS = [
  {
    q: "How much does an Immunity IV Drip cost in the UK?",
    a: `A single Immunity IV Drip is £${SINGLE_PRICE}. The Immunity Pack (3 sessions) is £${PACK_PRICE} — our best value, saving £126. The Annual Shield (12 monthly sessions) is £${ANNUAL_PRICE}, saving £750. All prices include a free consultation with a GMC-registered doctor. Klarna, Clearpay, and medical financing are available.`,
  },
  {
    q: "Where can I get an Immunity IV Drip near me?",
    a: "We have clinics in London (Harley Street W1G and Chancery Lane EC1N) and Glasgow (City Centre G1). Complete the free assessment and we&apos;ll match you to the nearest available clinic based on your postcode.",
  },
  {
    q: "Is an Immunity IV Drip better than Vitamin C tablets or a multivitamin?",
    a: "Yes — for therapeutic-level immune support. Your gut caps Vitamin C absorption at around 200–400 mg per oral dose regardless of how much you take. Our IV delivers 15,000 mg directly into the bloodstream — serum concentrations that oral supplements physically cannot achieve. The same absorption ceiling applies to iron and B12 tablets.",
  },
  {
    q: "What&apos;s in your Immunity IV Drip?",
    a: "Our core Immunity IV contains high-dose Vitamin C (15g), Zinc, Glutathione (the 'master antioxidant'), and a B-Complex. Your doctor can add Vitamin B12, Vitamin D, or Iron to the protocol if clinically indicated.",
  },
  {
    q: "How quickly does an Immunity IV drip work?",
    a: "Most patients report feeling more energised within 24–48 hours. For active illness recovery, a single high-dose session often noticeably shortens the illness duration. For prevention, we recommend timing a course to flu-season onset or pre-travel.",
  },
  {
    q: "Can I get a Vitamin B12 injection or Vitamin D injection separately?",
    a: "Yes. We offer B12 injections and Vitamin D IV loading as standalone treatments or as add-ons to an Immunity IV. B12 injection is particularly effective for diagnosed B12 deficiency where oral tablets aren&apos;t correcting your levels.",
  },
  {
    q: "Do you offer iron infusions?",
    a: "Yes. We offer private iron infusions for confirmed iron deficiency where oral iron has caused side effects or hasn&apos;t raised ferritin levels adequately. Iron IV is assessed individually — your doctor reviews recent bloods before agreeing to proceed.",
  },
  {
    q: "Is the Immunity IV Drip safe? What are the side effects?",
    a: "Yes. All sessions are delivered by GMC-registered doctors under continuous monitoring in a sterile clinical environment. The most common experience is a cool sensation at the IV site and a mild mineral taste during infusion. Your full medical history is reviewed before any treatment is recommended.",
  },
  {
    q: "Can an Immunity Drip guarantee I won&apos;t get sick?",
    a: "No — no treatment can guarantee that. What our Immunity IV does is give your immune cells the raw materials they need to respond faster and harder when challenged. Patients on regular courses consistently report fewer illnesses and faster recovery when they do get ill.",
  },
  {
    q: "How long does an Immunity IV session take?",
    a: "A typical Immunity IV session is 45–60 minutes in a private treatment room. You can read, work on your laptop, or simply relax during the infusion.",
  },
  {
    q: "How often should I get an Immunity IV Drip?",
    a: "Depends on your goals. For active recovery: 1 session as needed. For flu-season protection: 3 sessions across 6 weeks (Immunity Pack). For high-exposure lifestyles: monthly maintenance (Annual Shield). Your doctor will recommend the right cadence at your free assessment.",
  },
  {
    q: "Can I have an Immunity Drip at home?",
    a: "We deliberately do not offer at-home Immunity IV. A private clinical setting is safer (monitoring, reaction management, sterile environment) and allows us to deliver therapeutic doses that wouldn&apos;t be advisable in a home setting.",
  },
  {
    q: "What&apos;s in the biological age report?",
    a: "Your biological age score, a breakdown by body system (skin, immune, cellular, metabolic), and a specific IV-protocol recommendation.",
  },
  {
    q: "How accurate is the scan?",
    a: "It&apos;s based on validated survey instruments our clinical team adapted from peer-reviewed biological-age research. It&apos;s a screen, not a diagnostic blood test — but it&apos;s the starting point every patient at our clinic goes through.",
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

const TRUST_PILLS = [
  "GMC Registered Doctors",
  "5★ Patient Reviews",
  "200+ Patients Treated",
  "Results in 24–48 Hours",
  `From £${SINGLE_PRICE}`,
];

// ═══════════════════════════════════════════════════════════════════════════════

export default function ImmunityLanding() {
  return (
    <div className="min-h-screen bg-white">
      <MiniHeader />
      <main>
        <Hero />
        <ScienceSection data={IMMUNITY_SCIENCE} />
        <StatHook />
        <HowTheScanWorks pixelSource="iv-immunity-how" />
        <Ingredients />
        <Benefits />
        <WhoIsItFor />
        <Comparison />
        <Protocol />
        <Pricing />
        <CaseStudyShowcase
          sectionLabel="Immunity IV · Real Results"
          sectionHeading="Immunity IV Results — Real Patient Outcomes"
          sectionSubheading="Every case is unique. These are real patient outcomes from our clinics."
          cases={CASE_STUDIES}
          ctaLabel="See your immune age"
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
              Immunity IV Drip · Harley Street London & Glasgow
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
            <Shield size={12} className="text-gold" />
            <span className="text-[11px] font-bold uppercase tracking-[1.5px] text-gold">
              Immunity IV Drip · London &amp; Glasgow
            </span>
          </div>

          <h1 className="font-heading text-[30px] font-bold leading-[1.08] text-white sm:text-5xl md:text-[54px]">
            Immunity IV Drip London — Harley Street Vitamin C & Glutathione IV
          </h1>

          <p className="mt-3 text-[14px] font-semibold uppercase tracking-[1.5px] text-gold">
            High-Dose Vitamin C · Zinc · Glutathione · B12 · From £{SINGLE_PRICE}
          </p>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/60 sm:text-[17px]">
            <strong className="text-white">Our Immunity Mega Boost</strong> — high-dose Vitamin C,
            Zinc, Glutathione and B-Complex — delivered at our Harley Street (W1G) and Chancery
            Lane (EC1N) London clinics. Proven to reduce inflammaging markers for the right immune
            profile. Before you book, see your biological age.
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
            title="Your immune system has a biological age."
            claim="Adults with an immune age 5+ years older than chronological report 3× more sick days per year."
            closingLine="See your immune age in 2 minutes."
            pixelSource="iv-immunity-hero-hook"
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

function QuizPanel() {
  return (
    <div id="booking-form" className="clinical-card overflow-hidden p-0">
      <div className="bg-navy px-6 py-4">
        <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-gold">
          Biological Age Scan · Free
        </p>
        <p className="mt-1 text-[13px] text-white/70">
          2 min · Immune age score · Drip recommendation
        </p>
      </div>
      <div className="bg-white" style={{ ["--quiz-min-h" as string]: "480px" }}>
        <Suspense fallback={<QuizLoading />}>
          <ScanFlow initialGoalSlug="immunity-iv" pageSource="iv-immunity" />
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

function StatHook() {
  return (
    <StatHookSection
      eyebrow="Clinical Evidence"
      statValue="2×"
      statCaption="Average difference in sick days per year between adults with younger vs older immune ages"
      body="The Immunity Mega Boost is our most-prescribed intervention for inflammaging. See where your immune age lands before you book."
      ctaLabel="See my immune age"
      ctaHref="#booking-form"
    />
  );
}

function Ingredients() {
  return (
    <InteractiveIngredients
      eyebrow="Healthy Immunity Shield"
      heading="What's in Your Immunity IV Drip?"
      subheading="Every Immunity IV infusion contains evidence-based immune nutrients at therapeutic doses — with Vitamin B12, Vitamin D, and Iron IV available as add-ons."
      ingredients={[
        {
          icon: Atom,
          name: "Vitamin C (15g)",
          role: "Immune Powerhouse",
          description: "Powerful antioxidant crucial for white blood cell production and function — delivered at 15 grams, a dose oral tablets physically can't match due to gut absorption limits.",
          bioAgeNote: "Reduces circulating inflammaging markers in controlled studies.",
          hue: 40,
          molecule: "ring",
          formula: "C₆H₈O₆",
        },
        {
          icon: Hexagon,
          name: "Zinc",
          role: "T-Cell Activator",
          description: "Essential mineral for immune cell activity, signalling, and pathogen response. Central to thymic function — where naive T-cells mature.",
          bioAgeNote: "Central to T-cell function. Deficiency accelerates immune age.",
          hue: 200,
          molecule: "hub",
          formula: "Zn²⁺",
        },
        {
          icon: Sparkles,
          name: "Glutathione",
          role: "Master Antioxidant",
          description: "The 'master antioxidant' — protects immune cells from oxidative damage and regenerates Vitamin C and E. Directly tackles the oxidative root of chronic inflammation.",
          bioAgeNote: "Master antioxidant. Inflammation is an oxidative process.",
          hue: 140,
          molecule: "tripeptide",
          formula: "C₁₀H₁₇N₃O₆S",
        },
        {
          icon: Zap,
          name: "B-Complex + Add-ons",
          role: "Methylation Support",
          description: "B-Complex core in every Immunity IV. B12 injection, Vitamin D IV, and Iron IV available as add-ons when clinically indicated by your scan.",
          bioAgeNote: "Supports methylation — a core immune-aging pathway.",
          hue: 280,
          molecule: "chain",
          formula: "B₁-B₁₂",
        },
      ]}
      ctaLabel="See My Immune Age"
      ctaHref="#booking-form"
    />
  );
}

function Benefits() {
  const groups = [
    {
      title: "Fewer Sick Days",
      items: [
        "Fewer sick days — adults with younger immune ages report 2× fewer per year.*",
        "Reduced frequency of seasonal viral illness post-series.*",
        "Lower rate of secondary infections in high-exposure households.*",
        "Shorter average illness duration in the 12 months post-course.*",
      ],
    },
    {
      title: "Faster Recovery",
      items: [
        "Faster recovery — inflammation clearance is the bottleneck.*",
        "Oxidative-stress markers drop in line with a younger immune age.*",
        "Return-to-baseline energy measured in days, not weeks.*",
        "Reduced post-viral fatigue — a key inflammaging signal.*",
      ],
    },
    {
      title: "Stronger Rebound",
      items: [
        "Stronger post-viral rebound — especially after long antibiotic or viral courses.*",
        "Convalescent repletion of Vitamin C, Zinc, B12 at therapeutic doses.*",
        "T-cell function supported by direct Zinc and Glutathione delivery.*",
        "Resilience through travel, flu-season, and high-exposure windows.*",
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
              Stay Resilient
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              Key Benefits of Our London Immunity IV Drip
            </h2>
            <p className="mt-2 text-[14px] text-muted">
              Designed to support your body&apos;s natural barriers and cellular defences.
            </p>
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {groups.map(({ title, items }) => (
            <div key={title} className="clinical-card card-lift p-6">
              <h3 className="font-heading text-[16px] font-bold text-navy">{title}</h3>
              <ul className="mt-4 space-y-2.5">
                {items.map((i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-[13px] text-navy"
                  >
                    <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0 text-gold" />
                    <span dangerouslySetInnerHTML={{ __html: i }} />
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
          <ScanCTA pixelSource="iv-immunity-benefits-cta" />
        </div>
      </div>
    </section>
  );
}

function WhoIsItFor() {
  return (
    <CinematicPersonas
      eyebrow="Who Is It For?"
      heading="Is an Immunity IV Drip Right For You?"
      subheading="Three immune-age profiles that see the biggest change from the Immunity Mega Boost."
      personas={[
        {
          icon: Shield,
          flag: "Immune Age 5+ Years Ahead",
          title: "Frequent illness",
          description:
            "Your immune system is aging faster than you are. Catching infections repeatedly, slow recovery, run-down energy — classic inflammaging signs. The Mega Boost directly targets the markers driving this.",
          improvements: [
            "Reduces circulating inflammation markers",
            "Supports T-cell maturation and activity",
            "Restores intracellular Vitamin C levels",
            "Fewer sick days per year — clinically observed",
          ],
          scene: "inflammaging",
          hue: 190,
        },
        {
          icon: Zap,
          flag: "High Stress / Poor Sleep",
          title: "Cortisol-immune strain",
          description:
            "Chronic stress and under-6h sleep suppress immune function measurably. Your scan likely flags elevated cortisol markers. The IV protocol delivers high-dose antioxidants that the stress response is depleting.",
          improvements: [
            "Calms cortisol-driven inflammation",
            "Replenishes stress-depleted antioxidants",
            "Supports HPA axis recovery",
            "Restores natural killer cell activity",
          ],
          scene: "stress",
          hue: 280,
        },
        {
          icon: Sparkles,
          flag: "Post-Illness Depletion",
          title: "Convalescent support",
          description:
            "After a bad flu, post-COVID, or a long antibiotic course, your intracellular nutrient stores are depleted. Oral replacement takes weeks. IV is the fastest repletion pathway — often felt within 48 hours.",
          improvements: [
            "Rapid intracellular repletion",
            "Clears post-viral oxidative load",
            "Accelerates energy/mood return",
            "Shortens recovery timeline measurably",
          ],
          scene: "postillness",
          hue: 140,
        },
      ]}
      ctaLabel="See My Immune Age"
      ctaHref="#booking-form"
    />
  );
}

function Comparison() {
  return (
    <section id="comparison" className="section-grey px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <RevealSection>
          <div className="mb-8 text-center">
            <RevealDivider />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
              Immunity IV vs Oral Supplements
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              Immunity IV Drip vs Vitamin C Tablets &amp; Oral Supplements
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-[14px] text-muted">
              Oral Vitamin C, Zinc, B12, and Iron supplements are capped by gut absorption. IV
              bypasses that bottleneck entirely.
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
              Immunity IV Drip
            </div>
            <div className="flex items-center gap-2 border-l border-white/10 px-4 py-3 text-[12px] font-semibold sm:px-5 sm:py-4">
              <X size={13} strokeWidth={2} className="text-white/40" />
              Oral Vitamin C / Multivitamin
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
          &ldquo;The Immunity IV isn&apos;t a stronger vitamin tablet — it&apos;s a completely
          different delivery route, achieving doses oral supplements physically cannot.&rdquo;
        </p>
      </div>
    </section>
  );
}

function Protocol() {
  return (
    <section id="protocol" className="section-white px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <RevealSection>
          <div className="mb-8 text-center">
            <RevealDivider />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
              Bespoke Immunity IV Protocol
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              From Scan to Visible Results in 4 Steps
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-[14px] text-muted">
              A physician-led protocol — not a one-size-fits-all vitamin bag.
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

function Pricing() {
  const tiers = [
    {
      name: "Single Session",
      price: SINGLE_PRICE,
      duration: "45–60 mins",
      tagline: "Perfect for first-timers or an occasional boost",
      bullets: [
        "High-Dose Vitamin C (15g)",
        "Zinc & B-Complex",
        "Glutathione Boost",
        "GMC-Registered Doctor",
        "Comfortable private room",
      ],
      highlight: false,
      save: null,
    },
    {
      name: "Immunity Pack",
      price: PACK_PRICE,
      duration: "3 Sessions",
      tagline: "Best value for ongoing protection or flu-season prep",
      bullets: [
        "Everything in Single Session",
        "3 sessions (save £126)",
        "Priority booking",
        "Results in 24–48 hours",
        "Perfect for flu season",
      ],
      highlight: true,
      save: "Save £126",
    },
    {
      name: "Annual Shield",
      price: ANNUAL_PRICE,
      duration: "12 Sessions",
      tagline: "Year-round monthly immunity protection",
      bullets: [
        "Everything in Immunity Pack",
        "Monthly sessions (save £750)",
        "Dedicated wellness advisor",
        "Free health check-ups",
        "VIP scheduling",
      ],
      highlight: false,
      save: "Save £750",
    },
  ];
  return (
    <section id="pricing" className="pricing-dark px-4 py-20 sm:py-28">
      <div className="relative z-10 mx-auto max-w-6xl">
        <RevealSection>
          <div className="mb-12 text-center">
            <RevealDivider />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold/70">
              Transparent Immunity IV Pricing
            </p>
            <h2 className="mt-2 font-heading text-[28px] font-bold text-white sm:text-4xl">
              How Much Does an Immunity IV Drip Cost in London?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[14px] leading-relaxed text-white/50">
              Three pricing tiers. All include a free consultation with our GMC-registered doctors.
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

        <div className="grid grid-cols-1 items-center gap-5 pt-4 md:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative p-7 sm:p-8 ${t.highlight ? "pricing-card-featured md:-my-4 md:py-10" : "pricing-card"}`}
            >
              {t.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="pricing-badge">Most Popular</span>
                </div>
              )}
              {t.save && !t.highlight && (
                <div className="mb-3 inline-block rounded-full border border-gold/20 bg-gold/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gold">
                  {t.save}
                </div>
              )}
              <h3 className="font-heading text-[17px] font-bold text-white">{t.name}</h3>
              <p className="mb-2 mt-3 text-[11px] font-semibold uppercase tracking-[1.5px] text-gold/80">
                Includes free biological age report (£149 value)
              </p>
              <div className="flex items-baseline gap-2">
                <span className="font-heading text-[40px] font-bold text-white">
                  £{t.price.toLocaleString()}
                </span>
                {t.highlight && (
                  <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[10px] font-bold text-gold">
                    BEST VALUE
                  </span>
                )}
              </div>
              <p className="mt-1 text-[12px] text-white/40">{t.duration}</p>
              <p className="mt-3 text-[13px] leading-relaxed text-white/55">{t.tagline}</p>

              <div className="pricing-divider my-5" />

              <ul className="space-y-2.5">
                {t.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-[13px] text-white/80">
                    <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0 text-gold" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <ConsultCTA pixelSource="iv-immunity-pricing-consult" variant="full" />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-[11px] text-white/35">
          Prices include VAT. Klarna, Clearpay and Ideal Finance (interest free up to £1,000) available for courses.
        </p>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <CinematicTestimonials
      eyebrow="Immunity IV Drip Reviews"
      heading="What Immunity IV Patients Say"
      subheading="Real patients. Verified on Google. Read what they had to say."
      testimonials={TESTIMONIALS}
      aggregateRating={4.9}
      reviewCount="200+"
      ctaLabel="See My Immune Age"
      ctaHref="#booking-form"
    />
  );
}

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
              Meet Your Harley Street Immunity IV Doctors
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-[14px] text-muted">
              Immunity IV drip, B12 injection, Vitamin D IV, and Iron infusion protocols are
              administered exclusively by GMC-registered doctors.
            </p>
          </div>
        </RevealSection>

        <DoctorsGrid />
      </div>
    </section>
  );
}

function DoctorsGrid() {
  const docs = DOCTORS.slice(0, 4);
  const { ref, visibleItems } = useStaggerReveal(docs.length);
  return (
    <div ref={ref} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {docs.map((doc, i) => (
        <div key={doc.initials} className={`clinical-card card-lift stagger-item flex gap-4 p-5 ${visibleItems[i] ? "is-visible" : ""}`}>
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
              A Dedicated Vitamin IV, B12 &amp; Iron Infusion Clinic
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">
              Harley Street Wellness is a dedicated{" "}
              <strong className="text-navy">Immunity IV drip clinic</strong>. Our physician-led
              Vitamin C, Zinc, B-Complex, B12 injection, Vitamin D IV, and private iron infusion
              protocols are delivered by GMC-registered doctors across our London and Glasgow clinics.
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
          <ScanCTA pixelSource="iv-immunity-heritage-cta" />
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section-grey px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <RevealSection>
          <div className="mb-8 text-center">
            <RevealDivider />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
              Immunity IV FAQs
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              Immunity IV Drip London FAQs — Cost, Near Me, B12, Iron Infusion
            </h2>
            <p className="mt-2 text-[14px] text-muted">
              Everything you need to know about Immunity IV therapy, Vitamin B12 injection, Vitamin D
              IV, and private iron infusion at our London and Glasgow clinics.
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
                <span
                  className="text-[14px] font-semibold text-navy"
                  dangerouslySetInnerHTML={{ __html: q }}
                />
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
                    <p
                      className="text-[13px] leading-relaxed text-muted"
                      dangerouslySetInnerHTML={{ __html: a }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <ScanCTA pixelSource="iv-immunity-faq-cta" />
        </div>
      </div>
    </section>
  );
}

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

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {LONDON_CLINICS.map((c, idx) => {
            const clinicImages = ["/images/clinic/10-harley-street.png", "/images/clinic/chancery-lane.png"];
            return (
              <div
                key={c.address}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.03)]"
              >
                <div className="img-hover-zoom overflow-hidden">
                  <Image
                    src={clinicImages[idx]}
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
            );
          })}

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
          <ConsultCTA pixelSource="iv-immunity-contact-consult" variant="lg" />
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

