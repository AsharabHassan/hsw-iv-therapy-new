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
  Sparkles,
  Droplets,
  Heart,
  Sun,
  Scissors,
  Gem,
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

const PRICE = 299;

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

// ── Symptom / "who it's for" carousel ───────────────────────────────────────────
const SYMPTOM_SLIDES = [
  {
    tag: "DULL SKIN",
    title: "Your Skin Has Lost Its Glow",
    body:
      "Even the best skincare routine hits a wall when oxidative damage, UV exposure, and cellular depletion outpace what topical products can reach. A Glutathione IV restores the 'master antioxidant' your cells need to neutralise damage and rebuild radiance from the inside.",
    symptoms: [
      "Dull complexion despite daily skincare",
      "Skin looks tired even after good sleep",
      "Lost the 'bounce' and luminosity you used to have",
      "Makeup doesn&apos;t sit right anymore",
    ],
  },
  {
    tag: "HYPERPIGMENTATION",
    title: "Uneven Tone, Dark Spots &amp; Melasma",
    body:
      "Hyperpigmentation is driven by melanocyte overactivity — often triggered by UV, hormones, or post-inflammatory pigmentation from acne. Glutathione inhibits the enzyme (tyrosinase) that produces melanin, gradually evening skin tone over 4–8 sessions.",
    symptoms: [
      "Dark spots from old acne",
      "Melasma / hormonal pigmentation",
      "Sun damage from years of exposure",
      "Uneven tone across the face",
    ],
  },
  {
    tag: "ANTI-AGING",
    title: "Fine Lines &amp; Loss of Firmness",
    body:
      "Collagen declines ~1% per year after age 25. Vitamin C IV at therapeutic doses actively supports collagen synthesis, while Glutathione protects existing collagen from free-radical breakdown.",
    symptoms: [
      "Fine lines around eyes &amp; mouth",
      "Skin feels less firm than it used to",
      "Premature aging despite good habits",
      "Sagging or loss of facial volume",
    ],
  },
  {
    tag: "HAIR &amp; NAILS",
    title: "Brittle Hair &amp; Weak Nails",
    body:
      "Biotin (Vitamin B7) strengthens keratin infrastructure — the protein that makes up hair and nails. Experience reduced hair breakage, faster growth, and nails that no longer chip or split.",
    symptoms: [
      "Hair breakage and thinning",
      "Slow hair growth",
      "Nails that chip or split easily",
      "Brittle, slow-growing nails",
    ],
  },
  {
    tag: "PRE-EVENT GLOW",
    title: "Bridal, Photoshoot &amp; Special Events",
    body:
      "A timed Beauty IV course (4–6 sessions over 4–6 weeks) delivers visible skin clarity, hydration, and luminosity in a window no topical skincare can match. The clinically favoured protocol for bridal prep and media appearances.",
    symptoms: [
      "Wedding within 3 months",
      "Photoshoot or media appearance",
      "Holiday / summer prep",
      "Milestone birthday or event",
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
    category: "Active Ingredient",
    iv: "Pure Glutathione + Vitamin C + Biotin + amino acids",
    oral: "Glutathione or collagen pills (largely destroyed by digestion)",
  },
  {
    category: "Absorption",
    iv: "100% bioavailability via bloodstream",
    oral: "<20% for Glutathione; similar for oral collagen",
  },
  {
    category: "Mechanism",
    iv: "Inhibits melanin production &amp; boosts collagen synthesis directly",
    oral: "Topical: surface-only. Oral: gut absorption limits clinical effect.",
  },
  {
    category: "Visible Results",
    iv: "Hydration 24–48h · Brightening 3–4 sessions · Full effect 6–8",
    oral: "6+ months for creams to show modest change, if any",
  },
];

const PROTOCOL_STEPS = [
  {
    num: "01",
    title: "Scan",
    body: "2-minute biological age assessment. No cameras, no labs.",
  },
  {
    num: "02",
    title: "Report",
    body:
      "Your bio-age score, system breakdown, and drip-match recommendation.",
  },
  {
    num: "03",
    title: "Consultation",
    body:
      "Our GMC-registered doctor reviews your report and tailors the protocol.",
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
    title: "Sarah, 38. Skin age at scan: 46. After 6 sessions: 39.",
    profile:
      "Female, 38. Skin age at scan: 46 — eight years ahead of chronological age. Visible photo-damage, uneven tone, acne scarring from her 20s, and general lack of 'glow' despite heavy skincare spend.",
    assessment:
      "Bio-age report flagged elevated oxidative stress and sub-optimal intracellular Vitamin C. Prime candidate for a Glutathione + Vitamin C IV course to close the skin-age gap.",
    protocol: [
      "Skin Glow IV × 6 sessions (weekly)",
      "High-dose Vitamin C boost added from session 3",
      "Re-scan at week 6 to reassess skin age",
    ],
    outcome:
      "By session 3, visibly brighter tone and reduced scarring visibility. Re-scan at week 6 put her skin age at 39 — a 7-year drop, and within one year of chronological.",
    quote:
      "I&apos;d spent thousands on creams, facials, peels. Seeing my skin age drop 7 years on the re-scan was the proof I hadn&apos;t been getting anywhere else.",
    attribution: "Sarah, 38 — Skin Glow Patient",
  },
  {
    title: "Priya, 41. Skin age at scan: 48. After 8 sessions: 42.",
    profile:
      "Female, 41. Skin age at scan: 48. 5-year history of melasma resistant to topical hydroquinone and multiple laser treatments. Mild post-inflammatory hyperpigmentation further darkened after pregnancy.",
    assessment:
      "Bio-age scan flagged high oxidative-stress markers and sluggish pigment turnover. Systemic Glutathione IV indicated as a complementary adjunct to topical and in-clinic treatment.",
    protocol: [
      "Skin Glow IV × 8 sessions over 8 weeks",
      "Continued topical tyrosinase inhibitor (prescribed separately)",
      "Re-scan at week 8; monthly maintenance thereafter",
    ],
    outcome:
      "Visible reduction in melasma intensity by session 4. Re-scan at week 8 placed skin age at 42 — a 6-year drop — with patient reporting confidence to go without foundation for the first time in 5 years.",
    quote:
      "After years of topicals and lasers barely shifting the pigmentation, the IV course was the thing that finally moved the needle. The bio-age number is what made me commit.",
    attribution: "Priya, 41 — Melasma / Skin Glow Protocol",
  },
  {
    title: "Charlotte, 29. Skin age at scan: 34. After 6 sessions: 28.",
    profile:
      "Female, 29. Six weeks to her wedding. Skin age at scan: 34 — five years ahead of her chronological age despite a diligent skincare routine. Dull complexion, brittle nails, and mild hair shedding.",
    assessment:
      "Bio-age report flagged low collagen turnover and high oxidative load from chronic stress. Ideal candidate for a pre-event Glutathione + Biotin + Vitamin C course.",
    protocol: [
      "Bridal Glow IV × 6 sessions over 6 weeks",
      "Final session 7 days before wedding for peak luminosity",
      "Re-scan at week 6",
    ],
    outcome:
      "Skin clarity, shine returned to hair, and nails stopped splitting. Re-scan the week of the wedding put her skin age at 28 — six years down from her initial scan, and under her chronological.",
    quote:
      "I glowed on the day. Seeing the bio-age number drop from 34 to 28 on the re-scan was the single best proof point of my entire wedding prep.",
    attribution: "Charlotte, 29 — Bridal Glow Patient",
  },
];

const TESTIMONIALS = [
  {
    headline: "My skin has never looked this good.",
    body:
      "I started the Skin Glow drip for hyperpigmentation from old acne scars. By session 4 I could already see the difference — my skin was more even and had this glow that no amount of serums had ever given me. The clinic is beautiful, private, and the staff made me feel completely at ease.",
    initial: "P",
    author: "Priya K.",
    treatment: "Skin Glow IV (Course of 8)",
    month: "December 2025",
  },
  {
    headline: "The glow is REAL.",
    body:
      "I had my first Beauty IV before a big event and honestly didn&apos;t expect much. By the next morning my skin looked different — plumper, clearer, genuinely radiant. I&apos;ve now booked a full course. My aesthetician noticed the difference before I even told her.",
    initial: "A",
    author: "Amira H.",
    treatment: "Skin Glow IV",
    month: "February 2026",
  },
  {
    headline: "Exactly what my bridal prep needed.",
    body:
      "Skin clarity, hair finally looking shiny again, and my nails stopped splitting for the first time in years. Everyone in my bridal party commented on how well I looked. Single best decision in my wedding prep.",
    initial: "C",
    author: "Charlotte W.",
    treatment: "Bridal Glow Course (×6)",
    month: "January 2026",
  },
];

const FAQS = [
  {
    q: "How much does a Beauty IV Drip or Glutathione Drip cost?",
    a: `A single Skin Glow IV (Beauty Drip) is £${PRICE}. Courses — including the 6-session Bridal Glow — are priced at consultation. All treatments include a free consultation with a GMC-registered doctor. Klarna, Clearpay, and medical financing are available for courses.`,
  },
  {
    q: "Where can I get a Glutathione Drip or Beauty IV near me?",
    a: "We operate clinics in London (10 Harley Street W1G and Chancery Lane EC1N) and Glasgow (City Centre G1). The assessment matches you to the nearest clinic based on your postcode.",
  },
  {
    q: "How quickly will I see results from a Beauty Drip?",
    a: "Most patients notice hydration and radiance within 24–48 hours. Visible brightening of uneven tone and pigmentation typically appears across sessions 3–4, with maximum effect at 6–8 sessions.",
  },
  {
    q: "What is a Glutathione Drip and how does it brighten skin?",
    a: "Glutathione is your body&apos;s 'master antioxidant'. It neutralises oxidative stress AND inhibits tyrosinase, the enzyme that drives melanin production. IV Glutathione delivers clinical doses straight to the bloodstream — achieving results that oral Glutathione cannot because of its <20% absorption rate.",
  },
  {
    q: "Is a Beauty IV Drip better than expensive skincare creams?",
    a: "They work on different layers. Skincare acts on the top of the skin. Beauty IV works inside-out — supporting collagen synthesis, neutralising oxidative damage, and delivering nutrients directly to cells. Most patients combine both: IV for cellular transformation, skincare for daily barrier support.",
  },
  {
    q: "Can a Beauty Drip help with hair loss or weak nails?",
    a: "Yes. Biotin is one of the core ingredients, along with amino acids (glycine, L-arginine, L-methionine, proline-lysine) that form the keratin structure in hair and nails. Most patients see reduced breakage and stronger nails across 3–4 sessions.",
  },
  {
    q: "Is a Beauty IV Drip good for anti-aging?",
    a: "Yes — it directly addresses three drivers of visible aging: oxidative damage (Glutathione &amp; Vitamin C), collagen decline (Vitamin C at IV-level doses actively supports collagen synthesis), and cellular hydration.",
  },
  {
    q: "Can I get a Beauty Drip before my wedding or special event?",
    a: "Yes — this is one of our most popular use cases. We recommend starting 4–6 weeks before the event with weekly sessions for best results. Our Bridal Glow protocol is a 6-session course designed specifically for pre-event timing.",
  },
  {
    q: "What&apos;s the difference between Glutathione tablets and IV Glutathione?",
    a: "Oral Glutathione is broken down by digestive enzymes — actual bioavailability is under 20%, and even less reaches the skin. IV Glutathione bypasses digestion entirely, achieving serum concentrations oral supplements physically cannot reach.",
  },
  {
    q: "How long does a Beauty IV Drip session take?",
    a: "45–60 minutes in a private treatment room. You can read, work on your laptop, or simply relax.",
  },
  {
    q: "How often should I get a Beauty IV Drip?",
    a: "For visible transformation: 6–8 sessions over 6–8 weeks. For maintenance after a course: monthly sessions. Your doctor will recommend a cadence at your free consultation.",
  },
  {
    q: "Is the Beauty IV Drip safe? Side effects?",
    a: "Yes. All sessions are delivered by GMC-registered doctors under continuous monitoring. Minor effects (cool sensation at infusion site, mild sulfurous taste from Glutathione) are the most common.",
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
  `From £${PRICE}`,
];

// ═══════════════════════════════════════════════════════════════════════════════

export default function BeautyLanding() {
  return (
    <div className="min-h-screen bg-white">
      <MiniHeader />
      <main>
        <Hero />
        <StatHook />
        <HowTheScanWorks pixelSource="iv-beauty-how" />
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
            <Sparkles size={12} className="text-gold" />
            <span className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#a87820]">
              Beauty IV Drip · Glutathione IV · London &amp; Glasgow
            </span>
          </div>

          <h1 className="font-heading text-[30px] font-bold leading-[1.08] text-navy sm:text-5xl md:text-[54px]">
            For Radiant Skin, Lustrous Hair &amp; Strong Nails
          </h1>

          <p className="mt-3 text-[14px] font-semibold uppercase tracking-[1.5px] text-gold">
            Glutathione + Vitamin C + Biotin IV · From £{PRICE}
          </p>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-[17px]">
            <strong className="text-navy">Glutathione, Vitamin C and Biotin</strong> are proven to
            reverse markers of skin aging — but only for the right skin profile. Before you book, see
            your biological age.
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
            title="Your skin has a biological age."
            claim="Patients whose skin is aging 5+ years ahead of schedule see the biggest change from Glutathione IV."
            closingLine="See your number in 2 minutes."
            pixelSource="iv-beauty-hero-hook"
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
          2 min · Biological age score · Drip recommendation
        </p>
      </div>
      <div className="bg-white" style={{ ["--quiz-min-h" as string]: "480px" }}>
        <Suspense fallback={<QuizLoading />}>
          <ScanFlow initialGoalSlug="beauty-iv" />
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
            73%
          </div>
          <div className="mt-1 text-[11px] font-bold uppercase tracking-[2px] text-white/50">
            of adults scan with skin aging ahead of their birth certificate
          </div>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-white/80 sm:text-[17px]">
          Glutathione is the most-prescribed intervention for oxidative skin aging. See where your
          skin age lands before you book.
        </p>
      </div>
    </section>
  );
}

function Ingredients() {
  const items = [
    {
      icon: Gem,
      title: "Glutathione",
      body:
        "The 'master antioxidant' — neutralises oxidative stress and inhibits tyrosinase (melanin production). The hero of every Beauty IV.",
      bioAge:
        "Master antioxidant. Directly targets oxidative stress — the #1 driver of skin aging ahead of chronological age.",
    },
    {
      icon: Sun,
      title: "Vitamin C",
      body:
        "Essential for collagen production, a potent antioxidant, and key for skin brightness at doses oral supplements can&apos;t reach.",
      bioAge:
        "Rate-limiting cofactor for collagen synthesis. Slowed turnover is a measurable bio-age marker.",
    },
    {
      icon: Scissors,
      title: "Biotin (Vitamin B7)",
      body:
        "Famously strengthens keratin structure — hair, nail beds, and skin resilience.",
      bioAge:
        "Supports keratin production — the raw material for hair and nail structural repair.",
    },
    {
      icon: Heart,
      title: "B-Complex Vitamins",
      body:
        "Crucial for energy metabolism and overall cellular health, reflecting in skin vitality and luminosity.",
      bioAge: "Methylation support — an epigenetic-aging factor.",
    },
    {
      icon: Droplets,
      title: "Amino Acids Complex",
      body:
        "Glycine, L-Arginine, L-Methionine, Taurine, Proline-Lysine — vital building blocks for collagen and keratin.",
      bioAge:
        "Supply the nitrogen backbone for collagen and keratin — the structural proteins that flag a bio-age gap first.",
    },
    {
      icon: Sparkles,
      title: "Skin Hydration Base",
      body:
        "Sterile saline carrier supports cellular hydration — often the immediate-visible effect within 24–48 hours.",
      bioAge:
        "Cellular hydration is one of the earliest markers lifted on the skin-age axis of the scan.",
    },
  ];
  return (
    <section id="ingredients" className="section-white px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            Scientifically Formulated
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            What&apos;s in Your Beauty IV Drip?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-muted sm:text-[15px]">
            Our proprietary Glutathione-led blend combines pharmaceutical-grade components that work
            synergistically — something oral supplements and topical skincare cannot replicate.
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
          <ScanCTA pixelSource="iv-beauty-ingredients-cta" />
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const groups = [
    {
      title: "Luminous Skin",
      items: [
        "Skin clarity equivalent to ~4 years younger at the 6-week mark.*",
        "Fine-line visibility reduced on par with a 3-year bio-age drop.*",
        "Collagen synthesis rate lifts by measurable units post-series.*",
        "Oxidative stress markers drop — the single biggest skin-aging driver.*",
      ],
    },
    {
      title: "Lustrous Hair",
      items: [
        "Keratin regrowth markers improve within one treatment cycle.*",
        "Follicle-cycle efficiency tracked via hair-age markers.*",
        "Breakage rates reduce in line with a younger keratin profile.*",
        "Scalp-hydration bio-markers lift post-series.*",
      ],
    },
    {
      title: "Healthy Nails",
      items: [
        "Nail-plate resilience shifts toward a younger bio-age band.*",
        "Growth rate accelerates to youthful reference ranges.*",
        "Biotin delivered at serum concentrations oral routes can&apos;t reach.*",
        "Nail-bed structural markers improve across the series.*",
      ],
    },
  ];
  return (
    <section id="benefits" className="section-grey px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            The Transformative Benefits
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            Glow, Shine &amp; Strengthen
          </h2>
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
          <ScanCTA pixelSource="iv-beauty-benefits-cta" />
        </div>
      </div>
    </section>
  );
}

function WhoIsItFor() {
  const personas = [
    {
      tag: "Skin age 5+ years ahead",
      title: "Photo-aged skin",
      body:
        "Sun exposure, pollution, or decades of cumulative oxidative stress are showing. Glutathione IV directly targets oxidative damage.",
    },
    {
      tag: "High oxidative stress score",
      title: "Dull / uneven tone",
      body:
        "Your scan flags elevated oxidative markers. Glutathione plus Vitamin C is the most-studied pairing for pigment evenness.",
    },
    {
      tag: "Low collagen turnover",
      title: "Early fine lines",
      body:
        "Collagen synthesis slows from your mid-20s. Vitamin C + Biotin IV supports the raw-material side of skin repair.",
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
            Is a Beauty IV Drip Right For You?
          </h2>
          <p className="mt-2 text-[14px] text-muted">
            Three bio-age profiles that see the biggest change from Glutathione + Vitamin C + Biotin IV.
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
            Glutathione IV vs Creams &amp; Oral Supplements
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            Beauty IV vs Topical Skincare &amp; Glutathione Tablets
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-[14px] text-muted">
            Creams work on the surface. Pills are mostly destroyed by digestion. IV delivers
            clinical-dose Glutathione directly to the cells.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white">
          <div className="grid grid-cols-3 bg-navy text-white">
            <div className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-white/50 sm:px-5 sm:py-4">
              Feature
            </div>
            <div className="flex items-center gap-2 border-l border-white/10 bg-[rgba(196,146,42,0.15)] px-4 py-3 text-[12px] font-semibold text-gold sm:px-5 sm:py-4">
              <Check size={13} strokeWidth={2.5} />
              Beauty IV Drip
            </div>
            <div className="flex items-center gap-2 border-l border-white/10 px-4 py-3 text-[12px] font-semibold sm:px-5 sm:py-4">
              <X size={13} strokeWidth={2} className="text-white/40" />
              Creams / Tablets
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
              <div
                className="border-l border-[#e5e7eb] bg-[rgba(196,146,42,0.03)] px-4 py-4 text-[12px] text-navy sm:px-5"
                dangerouslySetInnerHTML={{ __html: iv }}
              />
              <div
                className="border-l border-[#e5e7eb] px-4 py-4 text-[12px] text-muted sm:px-5"
                dangerouslySetInnerHTML={{ __html: oral }}
              />
            </div>
          ))}
        </div>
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
            Your Beauty IV Experience
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            From Scan to Visible Results in 4 Steps
          </h2>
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
  return (
    <section id="pricing" className="section-grey px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            Transparent Beauty IV Pricing
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            How Much Does a Glutathione IV Drip Cost in the UK?
          </h2>
          <p className="mt-2 text-[14px] text-muted">
            Skin Glow IV from £{PRICE}. All sessions include a free GMC-registered doctor consultation.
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
            <div className="badge-gold absolute -top-3 left-7">Skin Glow Session</div>
            <p className="mt-4 mb-1 text-[12px] font-semibold uppercase tracking-[1.5px] text-gold">
              Includes your free biological age report (£149 value)
            </p>
            <div className="flex items-baseline gap-2">
              <span className="font-heading text-[44px] font-bold text-navy">£{PRICE}</span>
              <span className="text-[13px] text-muted">/ session</span>
            </div>
            <p className="mt-1 text-[12px] text-muted">45–60 mins · Private suite</p>

            <ul className="mt-5 space-y-2 border-t border-[#f0f2f5] pt-5">
              {[
                "Glutathione for skin brightening",
                "Biotin for hair &amp; nails",
                "Vitamin C collagen boost",
                "Amino acid complex for keratin",
                "GMC-registered doctor",
                "Comfortable private suite",
              ].map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2 text-[13px] text-navy"
                >
                  <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0 text-gold" />
                  <span dangerouslySetInnerHTML={{ __html: b }} />
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <ConsultCTA pixelSource="iv-beauty-pricing-consult" variant="full" />
            </div>
          </div>

          <p className="mt-4 text-center text-[11px] text-muted">
            Course pricing (Bridal Glow ×6, Advanced Programme) discussed at consultation. Klarna,
            Clearpay and medical financing available.
          </p>
        </div>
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
            Beauty IV Before &amp; After
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            Real Results. Real Transformations.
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
              <p
                className="mt-1 text-[13px] leading-relaxed text-muted"
                dangerouslySetInnerHTML={{ __html: cs.profile }}
              />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-gold">
                Initial Assessment
              </p>
              <p
                className="mt-1 text-[13px] leading-relaxed text-muted"
                dangerouslySetInnerHTML={{ __html: cs.assessment }}
              />
            </div>
          </div>

          <div className="mt-5">
            <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-gold">
              Treatment Protocol
            </p>
            <ul className="mt-2 space-y-2">
              {cs.protocol.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-2 text-[13px] text-navy"
                >
                  <span className="mt-0.5 text-gold">✦</span>
                  <span dangerouslySetInnerHTML={{ __html: p }} />
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5">
            <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-gold">Outcome</p>
            <p
              className="mt-1 text-[13px] leading-relaxed text-muted"
              dangerouslySetInnerHTML={{ __html: cs.outcome }}
            />
          </div>

          <blockquote className="mt-6 rounded-xl border border-gold/20 bg-[rgba(196,146,42,0.04)] p-5">
            <Quote size={18} className="mb-2 text-gold/50" />
            <p
              className="text-[14px] italic leading-relaxed text-navy"
              dangerouslySetInnerHTML={{ __html: `&ldquo;${cs.quote}&rdquo;` }}
            />
            <p className="mt-3 text-[12px] font-semibold text-muted">— {cs.attribution}</p>
          </blockquote>

          <div className="mt-5">
            <ScanCTA pixelSource="iv-beauty-cases-cta" />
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
            Beauty IV Reviews
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            Skin Glow IV Reviews — What Our Patients Say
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
              <p
                className="mt-3 flex-1 text-[13px] italic leading-relaxed text-muted"
                dangerouslySetInnerHTML={{ __html: `&ldquo;${t.body}&rdquo;` }}
              />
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
          <ScanCTA pixelSource="iv-beauty-testimonials-cta" />
        </div>
      </div>
    </section>
  );
}

function Payments() {
  const options = [
    { name: "Klarna", title: "Pay in 3", body: "Spread the cost over 3 interest-free instalments.", badge: "0% Interest" },
    { name: "Clearpay", title: "Pay in 4", body: "4 equal payments, due every 2 weeks.", badge: "Interest Free" },
    { name: "Medical Financing", title: "Loans over £500", body: "Flexible medical loans, fast decisions.", badge: "At Checkout" },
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
            Meet Your Beauty IV Specialists
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-[14px] text-muted">
            Our Glutathione IV, Skin Glow, and Bridal Glow protocols are administered exclusively
            by GMC-registered doctors.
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
    { v: "10+", l: "Years of Excellence" },
    { v: "50K+", l: "Patients Treated" },
    { v: "5★", l: "Patient Rating" },
    { v: "GMC", l: "Registered Doctors" },
  ];
  return (
    <section id="heritage" className="section-white px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            Established Excellence
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            Rooted in Dermatology. Pioneering Beauty IV.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">
            Harley Street Wellness is built on a foundation of advanced dermatology and aesthetic
            medicine — now extended to physician-led Glutathione IV, Skin Glow, Bridal Glow, and
            complementary IV protocols. Same GMC-registered doctors, same uncompromising standards.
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
          <ScanCTA pixelSource="iv-beauty-doctors-cta" />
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
            Beauty IV / Glutathione IV FAQs
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            Beauty IV &amp; Glutathione Drip FAQs — Cost, Results, Safety
          </h2>
          <p className="mt-2 text-[14px] text-muted">
            Everything you need to know about our Glutathione IV, Skin Glow Drip, and Bridal Glow
            courses at our London and Glasgow clinics.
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
          <ScanCTA pixelSource="iv-beauty-heritage-cta" />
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
          <h2 className="mt-1 font-heading text-[26px] font-bold sm:text-4xl">Visit Our Clinics</h2>
          <p className="mx-auto mt-2 max-w-xl text-[13px] text-white/60">
            Three UK locations across London and Glasgow — our team will match you to the nearest
            clinic after your free assessment.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {LONDON_CLINICS.map((c) => (
            <div key={c.address} className="rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.03)] p-6">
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
            <p className="mt-1 text-[13px] leading-relaxed text-white/60">{GLASGOW_CLINIC.address}</p>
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
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="#25D366">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.002-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[1.5px] text-white/50">WhatsApp</div>
              <div className="text-[15px] font-semibold text-white">{PHONES.whatsappDisplay}</div>
            </div>
          </a>
        </div>

        <div className="mt-10 text-center">
          <ConsultCTA pixelSource="iv-beauty-faq-consult" variant="lg" />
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

function BookCTA({ label, variant = "default" }: { label: string; variant?: "default" | "full" | "lg" }) {
  const onClick = useCallback(() => {
    if (typeof window === "undefined") return;
    PixelEvents.bookingClick("iv-beauty-lp-cta");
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
