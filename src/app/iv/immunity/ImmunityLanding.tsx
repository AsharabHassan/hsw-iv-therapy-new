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
  Zap,
  Droplets,
  Plane,
  Baby,
  Briefcase,
  ChevronDown,
  ChevronRight,
  Check,
  X,
  Clock,
  Heart,
} from "lucide-react";
import { DOCTORS } from "@/lib/goalData";
import { PixelEvents } from "@/lib/pixel";
import ScanFlow from "@/components/quiz/ScanFlow";
import { ScanCTA, ConsultCTA } from "@/components/iv/CTAButtons";
import { BioAgeHookCard } from "@/components/iv/BioAgeHookCard";
import { ReportPreviewStrip } from "@/components/iv/ReportPreviewStrip";
import { HowTheScanWorks } from "@/components/iv/HowTheScanWorks";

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

// ── WHO IT'S FOR / SYMPTOM CAROUSEL ─────────────────────────────────────────────
const SYMPTOM_SLIDES = [
  {
    tag: "FREQUENT ILLNESS",
    title: "You Catch Every Cold Going Around",
    body:
      "If it feels like you pick up every bug in circulation — and it takes longer to shake them off — your immune cells are likely running on low reserves of Vitamin C, Zinc, and Glutathione. An Immunity IV drip restores all three in a single session.",
    symptoms: [
      "Frequent colds, sore throats, flu",
      "Lingering symptoms that outlast others'",
      "Constant run-down feeling",
      "Slow wound healing and recovery",
    ],
  },
  {
    tag: "VITAMIN B12 / D DEFICIENCY",
    title: "B12 Injection, Vitamin D or Iron Infusion Needed",
    body:
      "B12 deficiency, Vitamin D deficiency, and iron deficiency are three of the most common UK causes of fatigue and immune weakness. Oral tablets often fail — especially for iron and B12. An IV drip delivers what your gut can't reliably absorb.",
    symptoms: [
      "Low B12 / tingling / mood changes",
      "Low Vitamin D / winter fatigue / bone aches",
      "Iron deficiency / pale skin / breathlessness",
      "GP said 'normal' but you still feel depleted",
    ],
  },
  {
    tag: "TRAVELLERS",
    title: "Frequent Flyers & International Travellers",
    body:
      "Planes, airports, crowded commutes, and time-zone shifts all hammer your immune system. A pre-travel Immunity IV gives your immune cells the raw materials to respond when you need them most.",
    symptoms: [
      "Getting sick after every flight",
      "Jet-lag + immune dip combination",
      "Illness on holiday or business trips",
      "Slow recovery on return",
    ],
  },
  {
    tag: "PARENTS & HIGH-EXPOSURE",
    title: "Parents, Teachers & Public-Facing Professionals",
    body:
      "Young children are walking petri dishes. Teachers, healthcare staff, customer-facing professionals face the same constant pathogen load. An Immunity IV course helps break the endless cycle of illness in the household.",
    symptoms: [
      "Your kids bring home every bug",
      "Back-to-back illnesses in the house",
      "Colleagues spreading seasonal illness",
      "Exhaustion from repeated recovery",
    ],
  },
  {
    tag: "HIGH-STRESS LIFESTYLES",
    title: "Burnt-Out Professionals & Post-Illness Recovery",
    body:
      "Chronic stress depletes immune reserves rapidly — the same way intense training or illness does. Whether you&apos;re pushing through 70-hour weeks or rebuilding after an illness, IV immunity support replenishes what life has drained.",
    symptoms: [
      "Pushing through high-stakes work",
      "Run-down after a recent illness",
      "Poor sleep and high cortisol",
      "Feeling 'tired but wired' most days",
    ],
  },
];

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

const CASE_STUDIES = [
  {
    title: "Marcus, 42. Immune age at scan: 51. After 4 sessions + lifestyle plan: 44.",
    profile:
      "Male, 42. Immune age at scan: 51 — nine years ahead of chronological. Two young children in primary school, full-time job, constant low-grade illness for 8 months. Classic inflammaging pattern.",
    assessment:
      "Bio-age report flagged elevated inflammaging markers, depleted Vitamin D, and low-normal B12. Prime candidate for the Immunity Mega Boost protocol to close the immune-age gap.",
    protocol: [
      "Immunity Mega Boost × 4 sessions over 4 weeks (Vitamin C 15g + Zinc + Glutathione)",
      "B12 IV boost on alternating weeks",
      "Vitamin D IV loading dose in session 1",
      "Re-scan at week 5 to reassess immune age",
    ],
    outcome:
      "By session 2, patient reported his energy was 'back to his 20s'. Re-scan at week 5 put his immune age at 44 — a 7-year drop, within two years of chronological. Transitioned to monthly maintenance.",
    quote:
      "Watching my immune age drop from 51 to 44 on the re-scan was the single best proof point. I wasn&apos;t just feeling better — the number moved.",
    attribution: "Marcus, 42 — Immunity Mega Boost Patient",
  },
  {
    title: "Helena, 44. Immune age at scan: 52. After 6 sessions: 46.",
    profile:
      "Female, 44. Immune age at scan: 52. Management consultant, 80+ flights a year. Catching respiratory infections at a rate of roughly once every 6 weeks, usually coinciding with long-haul trips.",
    assessment:
      "No clinical deficiencies on bloods but bio-age scan flagged high oxidative-stress markers and a clear travel-induced immune-age gap. Ideal candidate for pre-emptive Mega Boost protocol.",
    protocol: [
      "Immunity Mega Boost × 6 sessions over 12 weeks",
      "Session timed 48 hours before each long-haul trip",
      "Follow-up Immunity IV within 72 hours of return",
      "Re-scan at week 12",
    ],
    outcome:
      "Over a 12-week period, infection rate dropped from one every 6 weeks to zero. Re-scan at week 12 placed her immune age at 46 — a 6-year drop from baseline, and within two years of chronological.",
    quote:
      "I used to plan for being ill after every international trip. The Mega Boost changed that completely — and the re-scan put a number on it.",
    attribution: "Helena, 44 — Immunity Mega Boost Patient",
  },
  {
    title: "Ravi, 36. Immune age at scan: 45. After 3 sessions post-COVID: 38.",
    profile:
      "Male, 36. Immune age at scan: 45 — nine years ahead of chronological — taken six weeks into persistent post-COVID fatigue. Long antibiotic course in the prior year, depleted Vitamin C and Zinc.",
    assessment:
      "Bio-age report flagged textbook convalescent-depletion pattern: elevated inflammaging markers plus sub-optimal intracellular Vitamin C. Clear indication for IV repletion via the Mega Boost.",
    protocol: [
      "Immunity Mega Boost × 3 sessions over 3 weeks",
      "Glutathione boost added from session 2 for oxidative-stress clearance",
      "Re-scan at week 4 to reassess immune age",
    ],
    outcome:
      "By session 2, post-viral fatigue was visibly lifting. Re-scan at week 4 placed his immune age at 38 — a 7-year drop, and within two years of chronological. Returned to pre-illness baseline.",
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
        <StatHook />
        <HowTheScanWorks pixelSource="iv-immunity-how" />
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

function Hero() {
  return (
    <section id="top" className="section-white px-4 pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-[rgba(196,146,42,0.08)] px-3 py-1">
            <Shield size={12} className="text-gold" />
            <span className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#a87820]">
              Immunity IV Drip · London &amp; Glasgow
            </span>
          </div>

          <h1 className="font-heading text-[30px] font-bold leading-[1.08] text-navy sm:text-5xl md:text-[54px]">
            Fortify Your Immune System with a Physician-Led IV Drip
          </h1>

          <p className="mt-3 text-[14px] font-semibold uppercase tracking-[1.5px] text-gold">
            High-Dose Vitamin C · Zinc · Glutathione · B12 · From £{SINGLE_PRICE}
          </p>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-[17px]">
            <strong className="text-navy">Our Immunity Mega Boost</strong> is proven to reduce
            inflammaging markers — but only for the right immune profile. Before you book, see your
            biological age.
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
            title="Your immune system has a biological age."
            claim="Adults with an immune age 5+ years older than chronological report 3× more sick days per year."
            closingLine="See your immune age in 2 minutes."
            pixelSource="iv-immunity-hero-hook"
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
          <ScanFlow initialGoalSlug="immunity-iv" />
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
    <section className="bg-navy px-4 py-12 text-white sm:py-16">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-8 md:grid-cols-[auto_1fr]">
        <div className="text-center md:text-left">
          <div className="font-heading text-[72px] font-bold leading-none text-gold sm:text-[96px]">
            2×
          </div>
          <div className="mt-1 text-[11px] font-bold uppercase tracking-[2px] text-white/50">
            average difference in sick days per year between adults with younger vs older immune ages
          </div>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-white/80 sm:text-[17px]">
          The Immunity Mega Boost is our most-prescribed intervention for inflammaging. See where
          your immune age lands before you book.
        </p>
      </div>
    </section>
  );
}

function Ingredients() {
  const items = [
    {
      icon: Zap,
      title: "High-Dose Vitamin C (15g)",
      body:
        "Powerful antioxidant crucial for white blood cell production and function — at a dose oral tablets physically can't match.",
      bioAge:
        "Reduces circulating inflammaging markers in controlled studies.",
    },
    {
      icon: Shield,
      title: "Zinc",
      body:
        "Essential mineral for immune cell activity, communication, and pathogen response.",
      bioAge:
        "Central to T-cell function. Deficiency accelerates immune age.",
    },
    {
      icon: Heart,
      title: "Glutathione",
      body:
        "The 'master antioxidant' — protects immune cells from oxidative damage and restores Vitamin C and E.",
      bioAge:
        "Master antioxidant. Inflammation is an oxidative process.",
    },
    {
      icon: Droplets,
      title: "B-Complex + Optional B12, Vitamin D, Iron",
      body:
        "B-Complex core in every Immunity IV. B12 injection, Vitamin D IV, and Iron IV available as add-ons when clinically indicated.",
      bioAge:
        "Supports methylation — a core immune-aging pathway.",
    },
  ];
  return (
    <section id="ingredients" className="section-white px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            Healthy Immunity Shield
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            What&apos;s in Your Immunity IV Drip?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-muted sm:text-[15px]">
            Every Immunity IV infusion contains evidence-based immune nutrients at therapeutic
            doses — with Vitamin B12, Vitamin D, and Iron IV available as add-ons.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
          <ScanCTA pixelSource="iv-immunity-ingredients-cta" />
        </div>
      </div>
    </section>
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
    <section id="benefits" className="section-grey px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            Stay Resilient
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            Key Benefits of an Immunity IV Drip
          </h2>
          <p className="mt-2 text-[14px] text-muted">
            Designed to support your body&apos;s natural barriers and cellular defences.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {groups.map(({ title, items }) => (
            <div key={title} className="clinical-card p-6">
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
  const personas = [
    {
      tag: "Immune age 5+ years ahead",
      title: "Frequent illness",
      body:
        "Your immune system is aging faster than you are. The Mega Boost directly targets inflammaging.",
    },
    {
      tag: "High inflammation markers",
      title: "Slow recovery",
      body:
        "Chronic low-grade inflammation slows recovery from everything. Vitamin C + Zinc IV targets the underlying mechanism.",
    },
    {
      tag: "Post-illness depletion",
      title: "Convalescent support",
      body:
        "After a bad flu, COVID, or long antibiotic course, the fastest repletion pathway is IV.",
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
            Is an Immunity IV Drip Right For You?
          </h2>
          <p className="mt-2 text-[14px] text-muted">
            Three immune-age profiles that see the biggest change from the Immunity Mega Boost.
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

function Comparison() {
  return (
    <section id="comparison" className="section-grey px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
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
    <section id="protocol" className="section-white px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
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
    },
  ];
  return (
    <section id="pricing" className="section-grey px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            Transparent Immunity IV Pricing
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            How Much Does an Immunity IV Drip Cost in the UK?
          </h2>
          <p className="mt-2 text-[14px] text-muted">
            Three pricing tiers. All include a free consultation with our GMC-registered doctors.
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

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`clinical-card relative p-7 ${t.highlight ? "ring-2 ring-gold" : ""}`}
            >
              {t.highlight && <div className="badge-gold absolute -top-3 left-7">Most Popular</div>}
              <h3 className="font-heading text-[16px] font-bold text-navy">{t.name}</h3>
              <p className="mb-1 mt-3 text-[12px] font-semibold uppercase tracking-[1.5px] text-gold">
                Includes your free biological age report (£149 value)
              </p>
              <div className="flex items-baseline gap-2">
                <span className="font-heading text-[36px] font-bold text-navy">
                  £{t.price.toLocaleString()}
                </span>
              </div>
              <p className="mt-1 text-[12px] text-muted">{t.duration}</p>
              <p className="mt-3 text-[13px] text-muted">{t.tagline}</p>

              <ul className="mt-5 space-y-2 border-t border-[#f0f2f5] pt-5">
                {t.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-[13px] text-navy">
                    <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0 text-gold" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-5">
                <ConsultCTA pixelSource="iv-immunity-pricing-consult" variant="full" />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-center text-[11px] text-muted">
          Prices include VAT. Klarna, Clearpay and medical financing available for courses.
        </p>
      </div>
    </section>
  );
}

function CaseStudies() {
  const [active, setActive] = useState(0);
  const cs = CASE_STUDIES[active];
  return (
    <section id="case-studies" className="section-white px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            Immunity IV Before &amp; After
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            Immunity IV Results — Real Patient Outcomes
          </h2>
          <p className="mt-2 text-[14px] text-muted">
            Every case is unique. These are real patient outcomes from our clinics.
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
            <ScanCTA pixelSource="iv-immunity-cases-cta" />
          </div>
        </div>

        <p className="mt-6 text-center text-[11px] italic text-muted">
          Representative outcomes based on anonymised patient data; individual results vary.
        </p>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="section-grey px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            Immunity IV Drip Reviews
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            What Immunity IV Patients Say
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
          <ScanCTA pixelSource="iv-immunity-testimonials-cta" />
        </div>
      </div>
    </section>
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
            Meet Your Immunity IV Specialists
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-[14px] text-muted">
            Immunity IV drip, B12 injection, Vitamin D IV, and Iron infusion protocols are
            administered exclusively by GMC-registered doctors.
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
            A Dedicated Vitamin IV, B12 &amp; Iron Infusion Clinic
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">
            Harley Street Wellness is a dedicated{" "}
            <strong className="text-navy">Immunity IV drip clinic</strong>. Our physician-led
            Vitamin C, Zinc, B-Complex, B12 injection, Vitamin D IV, and private iron infusion
            protocols are delivered by GMC-registered doctors across our London and Glasgow clinics.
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
          <ScanCTA pixelSource="iv-immunity-heritage-cta" />
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section-grey px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            Immunity IV FAQs
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            Immunity IV Drip FAQs — Cost, Near Me, B12, Iron Infusion
          </h2>
          <p className="mt-2 text-[14px] text-muted">
            Everything you need to know about Immunity IV therapy, Vitamin B12 injection, Vitamin D
            IV, and private iron infusion at our London and Glasgow clinics.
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
              {open === i && (
                <div className="border-t border-[#f0f2f5] px-5 pb-5 pt-3">
                  <p
                    className="text-[13px] leading-relaxed text-muted"
                    dangerouslySetInnerHTML={{ __html: a }}
                  />
                </div>
              )}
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
          <ConsultCTA pixelSource="iv-immunity-faq-consult" variant="lg" />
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

function BookCTA({
  label,
  variant = "default",
}: {
  label: string;
  variant?: "default" | "full" | "lg";
}) {
  const onClick = useCallback(() => {
    if (typeof window === "undefined") return;
    PixelEvents.bookingClick("iv-immunity-lp-cta");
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
