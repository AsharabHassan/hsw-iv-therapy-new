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
  Sparkles,
  Droplets,
  Droplet,
  Heart,
  Sun,
  Scissors,
  Gem,
  Atom,
  Hexagon,
  Zap,
  Boxes,
  ChevronDown,
  Check,
  X,
  Clock,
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
import { BEAUTY_SCIENCE } from "@/lib/scienceContent";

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
    oral: "&lt;20% for Glutathione; similar for oral collagen",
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

const CASE_STUDIES: CaseStudy[] = [
  {
    patientName: "Sarah",
    patientAge: 38,
    context: "Photo-damage · uneven tone · acne scarring · thousands spent on creams + facials",
    metricLabel: "Skin Age",
    beforeValue: 46,
    afterValue: 39,
    sessionsLabel: "After 6 weekly sessions",
    protocol: [
      "Skin Glow IV × 6 sessions (weekly)",
      "High-dose Vitamin C boost added from session 3",
      "Re-scan at week 6 to reassess skin age",
    ],
    outcome:
      "By session 3, visibly brighter tone and reduced scarring. Re-scan at week 6 put skin age at 39 — a 7-year drop, within one year of chronological.",
    quote:
      "I&apos;d spent thousands on creams, facials, peels. Seeing my skin age drop 7 years on the re-scan was the proof I hadn&apos;t been getting anywhere else.",
    attribution: "Sarah, 38 — Skin Glow Patient",
  },
  {
    patientName: "Priya",
    patientAge: 41,
    context: "5-year melasma history · resistant to topical hydroquinone + multiple laser treatments",
    metricLabel: "Skin Age",
    beforeValue: 48,
    afterValue: 42,
    sessionsLabel: "After 8 sessions over 8 weeks",
    protocol: [
      "Skin Glow IV × 8 sessions over 8 weeks",
      "Continued topical tyrosinase inhibitor (prescribed separately)",
      "Re-scan at week 8; monthly maintenance thereafter",
    ],
    outcome:
      "Visible reduction in melasma intensity by session 4. Re-scan at week 8 placed skin age at 42 — went without foundation for the first time in 5 years.",
    quote:
      "After years of topicals and lasers barely shifting the pigmentation, the IV course was the thing that finally moved the needle. The bio-age number is what made me commit.",
    attribution: "Priya, 41 — Melasma / Skin Glow Protocol",
  },
  {
    patientName: "Charlotte",
    patientAge: 29,
    context: "6 weeks to her wedding · dull complexion · brittle nails · mild hair shedding",
    metricLabel: "Skin Age",
    beforeValue: 34,
    afterValue: 28,
    sessionsLabel: "After 6 sessions · finished week of wedding",
    protocol: [
      "Bridal Glow IV × 6 sessions over 6 weeks",
      "Final session 7 days before wedding for peak luminosity",
      "Re-scan at week 6",
    ],
    outcome:
      "Skin clarity, hair shine returned, nails stopped splitting. Re-scan the week of the wedding put her skin age at 28 — under her chronological age.",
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
    a: "Glutathione is your body&apos;s 'master antioxidant'. It neutralises oxidative stress AND inhibits tyrosinase, the enzyme that drives melanin production. IV Glutathione delivers clinical doses straight to the bloodstream — achieving results that oral Glutathione cannot because of its &lt;20% absorption rate.",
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
        <ScienceSection data={BEAUTY_SCIENCE} />
        <StatHook />
        <HowTheScanWorks pixelSource="iv-beauty-how" />
        <Ingredients />
        <Benefits />
        <WhoIsItFor />
        <Comparison />
        <Protocol />
        <Pricing />
        <CaseStudyShowcase
          sectionLabel="Beauty IV · Real Results"
          sectionHeading="Beauty IV Results — Real Patient Outcomes"
          sectionSubheading="Every skin is unique. These are real patient outcomes from our clinics."
          cases={CASE_STUDIES}
          ctaLabel="See your skin age"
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
              Glutathione Beauty IV · Harley Street London & Glasgow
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
            <Sparkles size={12} className="text-gold" />
            <span className="text-[11px] font-bold uppercase tracking-[1.5px] text-gold">
              Beauty IV Drip · Glutathione IV · London &amp; Glasgow
            </span>
          </div>

          <h1 className="font-heading text-[30px] font-bold leading-[1.08] text-white sm:text-5xl md:text-[54px]">
            Glutathione IV London — Beauty Drip at Harley Street & Chancery Lane
          </h1>

          <p className="mt-3 text-[14px] font-semibold uppercase tracking-[1.5px] text-gold">
            Glutathione + Vitamin C + Biotin IV · From £{PRICE}
          </p>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/60 sm:text-[17px]">
            <strong className="text-white">Glutathione, Vitamin C and Biotin</strong> delivered at
            our Harley Street (W1G) and Chancery Lane (EC1N) London clinics. Proven to reverse
            markers of skin aging — for the right skin profile. Before you book, see your biological
            age.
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
            title="Your skin has a biological age."
            claim="Patients whose skin is aging 5+ years ahead of schedule see the biggest change from Glutathione IV."
            closingLine="See your number in 2 minutes."
            pixelSource="iv-beauty-hero-hook"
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
          2 min · Biological age score · Drip recommendation
        </p>
      </div>
      <div className="bg-white" style={{ ["--quiz-min-h" as string]: "480px" }}>
        <Suspense fallback={<QuizLoading />}>
          <ScanFlow initialGoalSlug="beauty-iv" pageSource="iv-beauty" />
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
      statValue="73%"
      statCaption="Of adults scan with skin aging ahead of their birth certificate"
      body="Glutathione is the most-prescribed intervention for oxidative skin aging. See where your skin age lands before you book."
      ctaLabel="See my skin age"
      ctaHref="#booking-form"
    />
  );
}

function Ingredients() {
  return (
    <InteractiveIngredients
      eyebrow="Scientifically Formulated"
      heading="What's in Your Beauty IV Drip?"
      subheading="Our proprietary Glutathione-led blend combines pharmaceutical-grade components that work synergistically — something oral supplements and topical skincare cannot replicate."
      ingredients={[
        {
          icon: Sparkles,
          name: "Glutathione",
          role: "Master Antioxidant",
          description: "The 'master antioxidant' — neutralises oxidative stress and inhibits tyrosinase (melanin production). The hero of every Beauty IV.",
          bioAgeNote: "Master antioxidant. Directly targets oxidative stress — the #1 driver of skin aging ahead of chronological age.",
          hue: 140,
          molecule: "tripeptide",
          formula: "C₁₀H₁₇N₃O₆S",
        },
        {
          icon: Atom,
          name: "Vitamin C",
          role: "Collagen Cofactor",
          description: "Essential for collagen production, a potent antioxidant, and key for skin brightness at doses oral supplements physically cannot reach.",
          bioAgeNote: "Rate-limiting cofactor for collagen synthesis. Slowed turnover is a measurable bio-age marker.",
          hue: 40,
          molecule: "ring",
          formula: "C₆H₈O₆",
        },
        {
          icon: Hexagon,
          name: "Biotin (B7)",
          role: "Keratin Builder",
          description: "Famously strengthens keratin structure — the protein that forms your hair, nail beds, and skin resilience.",
          bioAgeNote: "Supports keratin production — the raw material for hair and nail structural repair.",
          hue: 320,
          molecule: "ring",
          formula: "C₁₀H₁₆N₂O₃S",
        },
        {
          icon: Zap,
          name: "B-Complex",
          role: "Methylation Support",
          description: "Crucial for energy metabolism and overall cellular health, reflecting in skin vitality and luminosity.",
          bioAgeNote: "Methylation support — an epigenetic-aging factor.",
          hue: 280,
          molecule: "chain",
          formula: "B₁-B₁₂",
        },
        {
          icon: Boxes,
          name: "Amino Acids",
          role: "Protein Backbone",
          description: "Glycine, L-Arginine, L-Methionine, Taurine, Proline-Lysine — vital building blocks for collagen and keratin.",
          bioAgeNote: "Supply the nitrogen backbone for collagen and keratin — the structural proteins that flag a bio-age gap first.",
          hue: 220,
          molecule: "branched",
          formula: "NH₂-CHR-COOH",
        },
        {
          icon: Droplet,
          name: "Hydration Base",
          role: "Cellular Carrier",
          description: "Sterile saline carrier supports cellular hydration — often the immediate-visible effect within 24–48 hours.",
          bioAgeNote: "Cellular hydration is one of the earliest markers lifted on the skin-age axis of the scan.",
          hue: 180,
          molecule: "hub",
          formula: "0.9% NaCl",
        },
      ]}
      ctaLabel="Get My Biological Age Report"
      ctaHref="#booking-form"
    />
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
        "Biotin delivered at serum concentrations oral routes can't reach.*",
        "Nail-bed structural markers improve across the series.*",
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
              The Transformative Benefits
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              Glow, Shine &amp; Strengthen
            </h2>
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
          <ScanCTA pixelSource="iv-beauty-benefits-cta" />
        </div>
      </div>
    </section>
  );
}

function WhoIsItFor() {
  return (
    <CinematicPersonas
      eyebrow="Who Is It For?"
      heading="Is a Beauty IV Drip Right For You?"
      subheading="Three bio-age profiles that see the biggest change from Glutathione + Vitamin C + Biotin IV."
      personas={[
        {
          icon: Sun,
          flag: "Skin Age 5+ Years Ahead",
          title: "Photo-aged skin",
          description:
            "Sun exposure, pollution, or decades of cumulative oxidative stress are showing. Glutathione IV directly targets oxidative damage at the cellular level — where oral supplements can't reach.",
          improvements: [
            "Neutralises UV-driven oxidative damage",
            "Brightens sun-induced pigmentation",
            "Restores dermal Vitamin C stores",
            "Strengthens the skin's antioxidant defence",
          ],
          scene: "photoaged",
          hue: 40,
        },
        {
          icon: Sparkles,
          flag: "High Oxidative Stress Score",
          title: "Dull / uneven tone",
          description:
            "Your scan flags elevated oxidative markers. Glutathione plus Vitamin C is the most-studied pairing for pigment evenness — they quench free radicals before they reach your melanocytes.",
          improvements: [
            "Quenches circulating free radicals",
            "Evens out hyperpigmentation",
            "Reduces reactive oxygen species load",
            "Restores skin luminosity within 1–2 sessions",
          ],
          scene: "oxidative",
          hue: 140,
        },
        {
          icon: Atom,
          flag: "Low Collagen Turnover",
          title: "Early fine lines",
          description:
            "Collagen synthesis slows from your mid-20s onward. Vitamin C + Biotin IV supports the raw-material side of skin repair — delivered at doses that actually reach the dermis.",
          improvements: [
            "Activates fibroblast collagen synthesis",
            "Supports keratin production (hair + nails)",
            "Restores dermal matrix integrity",
            "Smooths fine lines over 4–6 weeks",
          ],
          scene: "collagen",
          hue: 320,
        },
      ]}
      ctaLabel="Get My Biological Age Report"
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
        </RevealSection>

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
    <section id="protocol" className="section-white px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <RevealSection>
          <div className="mb-8 text-center">
            <RevealDivider />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
              Your Beauty IV Experience
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              From Scan to Visible Results in 4 Steps
            </h2>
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
  return (
    <section id="pricing" className="pricing-dark px-4 py-20 sm:py-28">
      <div className="relative z-10 mx-auto max-w-4xl">
        <RevealSection>
          <div className="mb-12 text-center">
            <RevealDivider />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold/70">
              Transparent Beauty IV Pricing
            </p>
            <h2 className="mt-2 font-heading text-[28px] font-bold text-white sm:text-4xl">
              How Much Does a Glutathione IV Drip Cost in London?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[14px] leading-relaxed text-white/50">
              Skin Glow IV from £{PRICE}. All sessions include a free GMC-registered doctor consultation.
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
              <span className="pricing-badge">Skin Glow Session</span>
            </div>
            <p className="mb-2 mt-2 text-[11px] font-semibold uppercase tracking-[1.5px] text-gold/80">
              Includes free biological age report (£149 value)
            </p>
            <div className="flex items-baseline gap-2">
              <span className="font-heading text-[48px] font-bold text-white">£{PRICE}</span>
              <span className="text-[13px] text-white/40">/ session</span>
            </div>
            <p className="mt-1 text-[12px] text-white/40">45–60 mins · Private suite</p>

            <div className="pricing-divider my-5" />

            <ul className="space-y-2.5">
              {[
                "Glutathione for skin brightening",
                "Biotin for hair & nails",
                "Vitamin C collagen boost",
                "Amino acid complex for keratin",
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
              <ConsultCTA pixelSource="iv-beauty-pricing-consult" variant="full" />
            </div>
          </div>

          <p className="mt-6 text-center text-[11px] text-white/35">
            Course pricing (Bridal Glow ×6, Advanced Programme) discussed at consultation. Klarna,
            Clearpay and Ideal Finance (interest free up to £1,000) available.
          </p>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <CinematicTestimonials
      eyebrow="Beauty IV Reviews"
      heading="Skin Glow IV Reviews — What Our Patients Say"
      subheading="Real patients. Verified on Google. Read what they had to say."
      testimonials={TESTIMONIALS}
      aggregateRating={4.9}
      reviewCount="200+"
      ctaLabel="Get My Biological Age Report"
      ctaHref="#booking-form"
    />
  );
}

function Payments() {
  const options = [
    { name: "Klarna", title: "Pay in 3", body: "Spread the cost over 3 interest-free instalments.", badge: "0% Interest" },
    { name: "Clearpay", title: "Pay in 4", body: "4 equal payments, due every 2 weeks.", badge: "Interest Free" },
    { name: "Ideal Finance", title: "Loans over £500", body: "Interest free up to £1,000. Flexible medical loans with fast decisions.", badge: "0% up to £1K" },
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
  const docs = DOCTORS.slice(0, 4);
  const { ref: staggerRef, visibleItems } = useStaggerReveal(docs.length);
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
              Meet Your Harley Street Beauty IV Doctors
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-[14px] text-muted">
              Our Glutathione IV, Skin Glow, and Bridal Glow protocols are administered exclusively
              by GMC-registered doctors.
            </p>
          </div>
        </RevealSection>

        <div ref={staggerRef} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {docs.map((doc, idx) => (
            <div key={doc.initials} className={`clinical-card card-lift flex gap-4 p-5 stagger-item ${visibleItems[idx] ? "is-visible" : ""}`}>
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
    <section id="heritage" className="section-white px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <RevealSection>
          <div className="mb-8 text-center">
            <RevealDivider />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
              Established Excellence
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              A Harley Street Dermatology Heritage — Pioneering Beauty IV in London
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">
              Harley Street Wellness is built on a foundation of advanced dermatology and aesthetic
              medicine — now extended to physician-led Glutathione IV, Skin Glow, Bridal Glow, and
              complementary IV protocols. Same GMC-registered doctors, same uncompromising standards.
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
          <ScanCTA pixelSource="iv-beauty-heritage-cta" />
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
              Beauty IV / Glutathione IV FAQs
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              Glutathione IV London FAQs — Cost, Beauty Drip Results, Safety
            </h2>
            <p className="mt-2 text-[14px] text-muted">
              Everything you need to know about our Glutathione IV, Skin Glow Drip, and Bridal Glow
              courses at our London and Glasgow clinics.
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
          <ScanCTA pixelSource="iv-beauty-faq-cta" />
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
            <h2 className="mt-1 font-heading text-[26px] font-bold sm:text-4xl">Visit Our Clinics</h2>
            <p className="mx-auto mt-2 max-w-xl text-[13px] text-white/60">
              Three UK locations across London and Glasgow — our team will match you to the nearest
              clinic after your free assessment.
            </p>
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {LONDON_CLINICS.map((c, idx) => (
            <div key={c.address} className="overflow-hidden rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.03)]">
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
              <p className="mt-1 text-[13px] leading-relaxed text-white/60">{GLASGOW_CLINIC.address}</p>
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
          <ConsultCTA pixelSource="iv-beauty-contact-consult" variant="lg" />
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

