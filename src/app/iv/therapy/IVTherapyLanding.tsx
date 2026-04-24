"use client";

import { Suspense, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Phone,
  MapPin,
  Star,
  Quote,
  Shield,
  Sparkles,
  Atom,
  Dna,
  Droplets,
  Stethoscope,
  Syringe,
  Lock,
  ChevronDown,
  ChevronRight,
  Clock,
  AlertTriangle,
  Microscope,
  FlaskConical,
  GraduationCap,
} from "lucide-react";
import { DOCTORS } from "@/lib/goalData";
import ScanFlow from "@/components/quiz/ScanFlow";
import { ScanCTA, ConsultCTA } from "@/components/iv/CTAButtons";
import CaseStudyShowcase, { type CaseStudy } from "@/components/iv/CaseStudyShowcase";
import CinematicTestimonials from "@/components/iv/CinematicTestimonials";
import CinematicPersonas from "@/components/iv/CinematicPersonas";
import AbsorptionTruthSection from "@/components/iv/AbsorptionTruthSection";
import { BioAgeHookCard } from "@/components/iv/BioAgeHookCard";
import { ReportPreviewStrip } from "@/components/iv/ReportPreviewStrip";
import { HowTheScanWorks } from "@/components/iv/HowTheScanWorks";
import { useScrollReveal, useStaggerReveal } from "@/hooks/useScrollReveal";
// ImagePlaceholder available for sections without real images yet
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import ScienceSection from "@/components/iv/ScienceSection";
import { COMPOSITE_SCIENCE } from "@/lib/scienceContent";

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

// ── 4 Pillars (treatment cards) ─────────────────────────────────────────────────
const PROTOCOLS = [
  {
    icon: Sparkles,
    badge: "Most Popular",
    title: "Beauty IV / Skin Glow Drip",
    tagline: "Radiance From Within",
    body:
      "Glutathione IV, high-dose Vitamin C, Biotin, and amino acid support for skin brightening, collagen, hair and nails — from £299.",
    href: "/iv/beauty",
    live: true,
    imageUrl: "/images/treatments/beauty-glow.png",
    imageAlt: "Beauty IV / Skin Glow Drip",
  },
  {
    icon: Dna,
    badge: null,
    title: "Advanced NAD+ IV Drip",
    tagline: "Recharge Your Biology at the Source",
    body:
      "Pure NAD+ plus synergistic co-factors — the coenzyme your mitochondria need to produce ATP, repair DNA, and activate your longevity genes.",
    href: "/iv/nad",
    live: true,
    imageUrl: "/images/treatments/nad-dna.png",
    imageAlt: "Advanced NAD+ IV Drip",
  },
  {
    icon: Shield,
    badge: null,
    title: "Immunity IV Drip",
    tagline: "Fortify Your Defences",
    body:
      "High-dose Vitamin C, Zinc, Glutathione, and B-Complex — plus B12, Vitamin D, and private Iron IV add-ons.",
    href: "/iv/immunity",
    live: true,
    imageUrl: "/images/treatments/immunity-shield.png",
    imageAlt: "Immunity IV Drip",
  },
  {
    icon: Atom,
    badge: null,
    title: "Advanced EBOO Therapy",
    tagline: "When Everything Else Has Failed",
    body:
      "Extracorporeal Blood Oxygenation & Ozonation — systemic filtration and enrichment reserved for complex chronic presentations.",
    href: "#booking-form",
    live: false,
    imageUrl: "/images/treatments/iv-drip-closeup.png",
    imageAlt: "Advanced EBOO Therapy",
  },
];

// ── 4 Pillars (differentiation) ─────────────────────────────────────────────────
const PILLARS = [
  {
    icon: FlaskConical,
    title: "Physician-Formulated",
    body:
      "Designed by our medical director based on your history, bloodwork, and health goals — not a generic 'menu' drip.",
  },
  {
    icon: Stethoscope,
    title: "Administered by Medical Professionals",
    body:
      "Not just trained staff — our team includes GMC-registered doctors, nurse practitioners, and clinical pharmacists who understand the science.",
  },
  {
    icon: Microscope,
    title: "Tailored, Not Templated",
    body:
      "No fixed menu. A consultation-first approach that builds your IV protocol from scratch around who you are and what you need.",
  },
  {
    icon: Lock,
    title: "Sterile, Private Environment",
    body:
      "Private treatment rooms, medical-grade equipment, and the discretion you'd expect from a Harley Street address.",
  },
];

// ── Truth / Absorption bullets ──────────────────────────────────────────────────
const ABSORPTION_BULLETS = [
  {
    icon: AlertTriangle,
    title: "Your body absorbs only 5–15% of oral vitamins",
    body:
      "Your digestive system destroys up to 80% of oral supplements before they reach your cells — meaning most of what you take is wasted.",
  },
  {
    icon: AlertTriangle,
    title: "'Normal' bloodwork doesn't tell the whole story",
    body:
      "Standard panels miss intracellular deficiencies, mitochondrial dysfunction, and subclinical depletion that cause real, felt symptoms.",
  },
  {
    icon: AlertTriangle,
    title: "Oral supplements can't reach therapeutic levels",
    body:
      "Many nutrients require high blood concentrations to produce clinical effects — concentrations that the oral route physically cannot achieve.",
  },
  {
    icon: CheckCircle2,
    title: "IV therapy is the only way to guarantee delivery",
    body:
      "100% bioavailability. Every molecule goes directly into your bloodstream — at the concentration it needs to be, exactly where it needs to be.",
  },
];

// ── Case studies (triage-framed — routed by bio-age weakest component) ─────────
const CASE_STUDIES: CaseStudy[] = [
  {
    patientName: "Priya",
    patientAge: 34,
    context: "Recurrent colds · 3+ per winter · expected to book NAD+ or hydration",
    metricLabel: "Immune Age",
    beforeValue: 42,
    afterValue: 36,
    sessionsLabel: "Scan → Immunity Mega Boost · 4 sessions",
    protocol: [
      "Immunity Mega Boost IV × 4 sessions over 4 weeks",
      "High-dose Vitamin C + Zinc + Glutathione",
      "Re-scan at week 4 to reassess immune age",
    ],
    outcome:
      "No colds during the 4-week course. Re-scan placed immune age at 36 — within two years of chronological.",
    quote:
      "I came in thinking I needed NAD+ because everyone talks about it. The scan pointed me at my immune system instead. That single re-route was the whole value of doing this at a proper clinic.",
    attribution: "Priya, 34 — Immunity Mega Boost Patient",
  },
  {
    patientName: "Sarah",
    patientAge: 38,
    context: "Photo-damage · uneven tone · considered NAD+ drip for 'anti-aging'",
    metricLabel: "Skin Age",
    beforeValue: 46,
    afterValue: 39,
    sessionsLabel: "Scan → Beauty IV · 6 sessions",
    protocol: [
      "Beauty IV (Glutathione + Vitamin C + Biotin) × 6 sessions weekly",
      "Re-scan at week 6 to reassess skin age",
    ],
    outcome:
      "Visible brightening by session 3. Re-scan at week 6 put skin age at 39 — within one year of chronological.",
    quote:
      "The scan stopped me spending £395 on a NAD+ drip I didn't need. It told me my skin was the issue — and the Beauty IV was the fix.",
    attribution: "Sarah, 38 — Beauty IV Patient",
  },
  {
    patientName: "Daniel",
    patientAge: 47,
    context: "Finance · persistent fatigue · 3pm crashes · considered Immunity for 'energy'",
    metricLabel: "Cellular Age",
    beforeValue: 55,
    afterValue: 48,
    sessionsLabel: "Scan → NAD+ IV · 5 sessions",
    protocol: [
      "NAD+ IV — 5-session loading course over 2 weeks",
      "Monthly NAD+ maintenance thereafter",
      "Re-scan at week 6 to reassess cellular age",
    ],
    outcome:
      "Energy and cognitive clarity returned by session 3. Re-scan at week 6 placed cellular age at 48 — within one year of chronological.",
    quote:
      "I would have booked the wrong drip without the scan. It told me my cells were tired — not my immune system. NAD+ was the right call.",
    attribution: "Daniel, 47 — NAD+ IV Patient",
  },
];

const TESTIMONIALS = [
  {
    headline: "Genuinely life-changing.",
    body:
      "After 2 years of chronic fatigue and being bounced between GPs, I came here as a last resort. Three NAD+ sessions in, the brain fog started lifting. By session 5 I was waking up with energy I hadn't felt since my twenties. They actually listened.",
    initial: "S",
    author: "Sarah M.",
    treatment: "Advanced NAD+ IV Drip",
    month: "January 2026",
  },
  {
    headline: "Professional, discreet, and actually works.",
    body:
      "As a finance professional working 70+ hour weeks, I needed something beyond supplements. The NAD+ drip combined with light therapy has noticeably improved my focus, sleep, and recovery. The clinic is impeccable — private rooms, doctors actually explain the science.",
    initial: "D",
    author: "Daniel R.",
    treatment: "NAD+ IV Drip + Hemaolumen",
    month: "January 2026",
  },
  {
    headline: "Not a wellness fad — actual medicine.",
    body:
      "I'd tried a drip bar before and it was a gimmick. This is completely different. Full consultation, doctor formulates the protocol, private room. The difference is obvious from the first appointment. Serious people doing serious medicine.",
    initial: "M",
    author: "Michael T.",
    treatment: "IV Therapy Programme",
    month: "February 2026",
  },
];

const FAQS = [
  {
    q: "How much does IV drip therapy cost in London?",
    a: "Single sessions range from £375 for an Immunity IV Drip to £395 for a NAD+ IV. Advanced protocols including EBOO and multi-session courses are priced at consultation. All treatments include a free consultation with a GMC-registered doctor. Klarna, Clearpay, and medical financing are available for courses.",
  },
  {
    q: "Where can I get IV therapy near me?",
    a: "We operate clinics in London (10 Harley Street W1G and Chancery Lane EC1N) and Glasgow (City Centre G1). Complete the free assessment and we'll confirm the nearest clinic based on your postcode.",
  },
  {
    q: "Is this different from a drip bar?",
    a: "Fundamentally, yes. Drip bars offer a fixed menu, administered by trained staff, in a lounge setting. Our IV therapy clinic is physician-led — your protocol is formulated by a GMC-registered doctor based on a full consultation, administered by medical professionals in a private clinical suite. Different service, different outcomes.",
  },
  {
    q: "Do you offer IV drip at home or mobile IV therapy?",
    a: "No. Certain protocols (particularly NAD+ and EBOO) require medical monitoring and rate adjustments that are unsafe in a non-clinical environment. Our private treatment rooms are specifically designed for safe, effective delivery.",
  },
  {
    q: "What IV therapy protocols do you offer?",
    a: "Our four core protocols are NAD+ IV Drip (energy, cognition, anti-aging), Immunity IV Drip (with B12 / Vitamin D / Iron IV add-ons), Skin Brightening Drip (Glutathione + Vitamin C), and Advanced EBOO Therapy (for complex chronic presentations). Your doctor will match you to the right protocol at your free consultation.",
  },
  {
    q: "How long does an IV therapy session take?",
    a: "Depends on the protocol. Immunity IV: 45–60 minutes. Skin Brightening: 60 minutes. NAD+ IV: 2–3 hours (NAD+ must be infused slowly). EBOO: 90–120 minutes. Most patients treat it as a reset day — bring a laptop or book.",
  },
  {
    q: "Is IV therapy actually better than taking vitamin supplements?",
    a: "For therapeutic effect, yes. Oral vitamin absorption is capped at roughly 5–15% by gut transporters. IV delivers 100% bioavailability, achieving serum concentrations 50× higher than oral supplements — the only route that reliably reaches clinical-effect levels.",
  },
  {
    q: "Are there side effects?",
    a: "IV therapy has an excellent safety profile when administered in a clinical setting. Minor, short-lived effects (cool sensation at the IV site, mild flushing with NAD+, mineral taste) are most common. All our sessions are continuously monitored by GMC-registered doctors. Your full medical history is reviewed before any treatment.",
  },
  {
    q: "What's in the biological age report?",
    a: "Four scores — skin, immune, cellular, metabolic — plus a recommendation for the specific IV protocol matched to your weakest component.",
  },
  {
    q: "How accurate is the scan?",
    a: "It's based on validated survey instruments adapted from peer-reviewed biological-age research. A screen, not a blood test — but the starting point every patient at our clinic goes through.",
  },
  {
    q: "Does the scan cost extra?",
    a: "No. The scan and report are free, regardless of whether you book any drip afterwards.",
  },
  {
    q: "Which drip will the scan recommend?",
    a: "That depends on your scores. Skin age high → Beauty IV (Glutathione). Immune age high → Immunity Mega Boost. Cellular age high → NAD+ IV. The report explains the specific reasoning.",
  },
];

const TRUST_PILLS = [
  "Harley Street's Premier IV Clinic",
  "Doctor-Led & Physician-Supervised",
  "Bespoke Protocols",
  "1,200+ Patients Treated",
];

// ═══════════════════════════════════════════════════════════════════════════════

export default function IVTherapyLanding() {
  return (
    <div className="min-h-screen bg-white">
      <MiniHeader />
      <main>
        <Hero />
        <ScienceSection data={COMPOSITE_SCIENCE} />
        <TrustRow />
        <HowTheScanWorks pixelSource="iv-therapy-how" />
        <AbsorptionTruth />
        <Protocols />
        <WhoIsItFor />
        <NotADripBar />
        <Protocol />
        <CaseStudyShowcase
          sectionLabel="IV Therapy · Real Results"
          sectionHeading="Scan Routed to the Right Drip — Real Outcomes"
          sectionSubheading="Three patients. Three different scans. Three different protocols. All from the same starting point."
          cases={CASE_STUDIES}
          ctaLabel="See your biological age"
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
              Physician-Led IV Therapy · London &amp; Glasgow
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
        <Image
          src="/images/clinic/iv-hero-bg.png"
          alt="IV drip therapy at Harley Street Wellness"
          fill
          className="hero-bg-image object-cover"
          priority
          sizes="100vw"
        />
      </div>
      <div className="hero-light-sweep" />
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="hero-stagger">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1">
            <Syringe size={12} className="text-gold" />
            <span className="text-[11px] font-bold uppercase tracking-[1.5px] text-gold">
              Doctor-Led IV Therapy · Harley Street &amp; Glasgow
            </span>
          </div>

          <h1 className="font-heading text-[30px] font-bold leading-[1.05] text-white sm:text-5xl md:text-[54px]">
            IV Therapy London — Harley Street & Chancery Lane Clinics
          </h1>

          <p className="mt-3 text-[14px] font-semibold uppercase tracking-[1.5px] text-gold">
            Physician-Formulated IV Drip Protocols · From £375
          </p>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/60 sm:text-[17px]">
            Physician-led IV drip therapy from our Harley Street (W1G) and Chancery Lane (EC1N) clinics in Central London, plus Glasgow. IV therapy works best when matched to your biological age profile — before you book, see yours.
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
          Pick your focus · Tailored scan
        </p>
      </div>
      <div className="bg-white" style={{ ["--quiz-min-h" as string]: "480px" }}>
        <Suspense fallback={<QuizLoading />}>
          {/* No initialGoalSlug → ScanFlow renders GoalRouter first.
              User picks Immunity / Beauty / NAD+ / Full scan, then the matching lens flow runs. */}
          <ScanFlow pageSource="iv-therapy" />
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

function TrustRow() {
  return (
    <section className="border-y border-border bg-white/50 px-4 py-5">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] font-medium text-muted">
        <div className="flex items-center gap-1.5">
          <GraduationCap size={14} className="text-gold" />
          GMC Registered Doctors
        </div>
        <div className="h-4 w-px bg-border" />
        <div className="flex items-center gap-1.5">
          <Star size={14} fill="#f59e0b" strokeWidth={0} />
          5★ Patient Reviews
        </div>
        <div className="h-4 w-px bg-border" />
        <div>200+ Patients Treated</div>
        <div className="h-4 w-px bg-border" />
        <div>Results in 24–48 Hours</div>
        <div className="h-4 w-px bg-border" />
        <div>Harley Street Quality</div>
      </div>
    </section>
  );
}

function AbsorptionTruth() {
  return <AbsorptionTruthSection ctaHref="#booking-form" />;
}

function Protocols() {
  const PROTOCOL_GRADIENTS: Record<string, string> = {
    "Beauty IV / Skin Glow Drip": "from-[#1a1535] to-[#162040]",
    "Advanced NAD+ IV Drip": "from-[#0d1225] to-[#162040]",
    "Immunity IV Drip": "from-[#162040] to-[#0f1729]",
    "Advanced EBOO Therapy": "from-[#1a1020] to-[#162040]",
  };
  const { ref, visibleItems } = useStaggerReveal(PROTOCOLS.length, 150);
  return (
    <section id="protocols" className="section-white px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <RevealSection>
          <div className="mb-10 text-center">
            <RevealDivider />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
              The Harley Street Protocols
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              Four IV Drip Protocols at Our Harley Street London Clinic
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">
              Every IV protocol is formulated by our medical team and tailored to your unique
              physiology. We don&apos;t offer one-size-fits-all drips — we engineer targeted solutions.
            </p>
          </div>
        </RevealSection>

        <div ref={ref} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {PROTOCOLS.map(({ icon: Icon, badge, title, tagline, body, href, live, imageUrl, imageAlt }, i) => {
            const CardInner = (
              <div
                className={`clinical-card card-lift group/card relative flex h-full flex-col overflow-hidden stagger-item ${
                  visibleItems[i] ? "is-visible" : ""
                } ${badge ? "ring-2 ring-gold/30" : ""}`}
              >
                <div className={`relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-gradient-to-br ${PROTOCOL_GRADIENTS[title] || "from-navy to-[#162040]"}`}>
                  {/* Generated product image */}
                  <Image
                    src={imageUrl}
                    alt={imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-[1.06]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
                  />
                  {/* Subtle navy vignette for legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-navy/10 to-transparent pointer-events-none" />
                  {/* Gold radial accent glow */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(196,146,42,0.08)_0%,transparent_70%)] pointer-events-none" />
                  {/* Floating glassmorphic icon badge — top right */}
                  <div className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-gold/30 bg-navy/55 backdrop-blur-md transition-colors duration-300 group-hover/card:border-gold/60 group-hover/card:bg-navy/70">
                    <Icon size={18} strokeWidth={1.6} className="text-gold" />
                  </div>
                </div>
                <div className="relative flex flex-1 flex-col p-6">
                  {badge && <div className="badge-gold absolute -top-3 left-6">{badge}</div>}
                  {!live && (
                    <div className="absolute -top-3 right-6 rounded-full border border-border bg-white px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
                      Book to Discuss
                    </div>
                  )}
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-[rgba(196,146,42,0.08)]">
                      <Icon size={22} strokeWidth={1.8} className="text-gold" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading text-[17px] font-bold text-navy">{title}</h3>
                      <p className="mt-0.5 text-[12px] font-medium text-gold">{tagline}</p>
                    </div>
                  </div>
                  <p className="mt-4 flex-1 text-[13px] leading-relaxed text-muted">{body}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#f0f2f5] pt-4">
                    <span className="text-[12px] font-semibold text-navy">
                      {live ? "Learn More" : "Book a Consultation"}
                    </span>
                    <ChevronRight size={14} className="text-gold transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            );

            return live ? (
              <Link key={title} href={href} className="group block">
                {CardInner}
              </Link>
            ) : (
              <a key={title} href={href} className="group block">
                {CardInner}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function NotADripBar() {
  const { ref, visibleItems } = useStaggerReveal(PILLARS.length, 120);
  return (
    <section className="section-grey px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <RevealSection>
          <div className="mb-10 text-center">
            <RevealDivider />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
              Why Us
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              This Isn&apos;t a London Drip Bar. It&apos;s a Harley Street Medical Clinic.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">
              Walk-in drip lounges and mobile IV services have flooded the wellness market. They
              offer convenience. We offer clinical precision.
            </p>
          </div>
        </RevealSection>

        <RevealSection>
          <div className="mb-8 img-hover-zoom overflow-hidden rounded-xl">
            <Image
              src="/images/clinic/treatment-suite.png"
              alt="Private IV therapy treatment suite at Harley Street Wellness"
              width={1200}
              height={514}
              className="aspect-[21/9] w-full object-cover"
              sizes="(max-width: 768px) 100vw, 896px"
            />
          </div>
        </RevealSection>

        <div ref={ref} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ icon: Icon, title, body }, i) => (
            <div
              key={title}
              className={`clinical-card card-lift p-6 stagger-item ${visibleItems[i] ? "is-visible" : ""}`}
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-gold/25 bg-[rgba(196,146,42,0.08)]">
                <Icon size={20} strokeWidth={1.8} className="text-gold" />
              </div>
              <h3 className="font-heading text-[14px] font-bold text-navy">{title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <ScanCTA pixelSource="iv-therapy-notabar-cta" />
        </div>
      </div>
    </section>
  );
}

function WhoIsItFor() {
  return (
    <CinematicPersonas
      eyebrow="Match Your Scan To A Drip"
      heading="Which IV Is Right For You?"
      subheading="Your scan flags which component of biological age is aging fastest. Each profile points to a specific drip."
      personas={[
        {
          icon: Shield,
          flag: "Immune Age Ahead",
          title: "Immunity Mega Boost",
          description:
            "Your immune age scoring higher than chronological means inflammaging is the dominant factor. The Mega Boost delivers high-dose Vitamin C + Zinc + Glutathione — the most-prescribed inflammaging intervention.",
          improvements: [
            "Reduces inflammation markers measurably",
            "Supports T-cell maturation",
            "Restores intracellular Vitamin C",
            "Fewer sick days — clinically observed",
          ],
          scene: "inflammaging",
          hue: 190,
        },
        {
          icon: Sparkles,
          flag: "Skin Age Ahead",
          title: "Beauty IV",
          description:
            "If the scan flags oxidative skin aging, your cells are losing the antioxidant war. Glutathione + Vitamin C + Biotin IV is the most direct intervention for photo-damage and dullness.",
          improvements: [
            "Neutralises UV-driven oxidation",
            "Evens pigmentation + brightens tone",
            "Activates collagen synthesis",
            "Supports keratin (hair + nails)",
          ],
          scene: "collagen",
          hue: 320,
        },
        {
          icon: Dna,
          flag: "Cellular Age Ahead",
          title: "NAD+ IV",
          description:
            "When cellular age runs ahead, mitochondrial NAD+ is depleted. Direct NAD+ IV restoration is the single most-studied cellular-aging intervention — bypassing oral precursor conversion bottlenecks.",
          improvements: [
            "Restores mitochondrial NAD+ substrate",
            "Powers ATP production at scale",
            "Supports DNA repair + Sirtuin activity",
            "Lifts cognitive fog + fatigue",
          ],
          scene: "composite",
          hue: 140,
        },
      ]}
      ctaLabel="See My Biological Age"
      ctaHref="#booking-form"
    />
  );
}

function Protocol() {
  const steps = [
    {
      num: "01",
      title: "Scan",
      body: "2-minute biological age assessment. No cameras, no labs.",
    },
    {
      num: "02",
      title: "Report",
      body:
        "Full bio-age breakdown — skin, immune, cellular, metabolic — with drip-match recommendation.",
    },
    {
      num: "03",
      title: "Consultation",
      body:
        "Our GMC-registered doctor reviews your report and picks the right IV protocol for you.",
    },
    {
      num: "04",
      title: "Drip session",
      body: "Administered in clinic by a specialist nurse.",
    },
  ];
  const { ref, visibleItems } = useStaggerReveal(steps.length, 120);
  return (
    <section id="protocol" className="section-white px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <RevealSection>
          <div className="mb-8 text-center">
            <RevealDivider />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
              Your IV Therapy Experience
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              Your IV Therapy Journey in London — From Scan to Results in 4 Steps
            </h2>
          </div>
        </RevealSection>

        <div ref={ref} className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ num, title, body }, i) => (
            <div
              key={num}
              className={`clinical-card card-lift p-6 stagger-item ${visibleItems[i] ? "is-visible" : ""}`}
            >
              <div className="font-heading text-[40px] font-bold gold-text">{num}</div>
              <h3 className="mt-1 font-heading text-[16px] font-bold text-navy">{title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <CinematicTestimonials
      eyebrow="Trusted by Our Patients"
      heading="IV Therapy Reviews — What Our Patients Say"
      subheading="Real patients. Verified on Google. Read what they had to say."
      testimonials={TESTIMONIALS}
      aggregateRating={4.9}
      reviewCount="200+"
      ctaLabel="See My Biological Age"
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
  const { ref, visibleItems } = useStaggerReveal(options.length, 120);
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
        <div ref={ref} className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {options.map(({ name, title, body, badge }, i) => (
            <div
              key={name}
              className={`clinical-card card-lift p-6 stagger-item ${visibleItems[i] ? "is-visible" : ""}`}
            >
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
  const { ref, visibleItems } = useStaggerReveal(4, 150);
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
              Meet Our Harley Street IV Therapy Doctors
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-[14px] text-muted">
              Every IV protocol is administered exclusively by GMC-registered doctors specialising
              in regenerative medicine and functional wellness.
            </p>
          </div>
        </RevealSection>

        <div ref={ref} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {DOCTORS.slice(0, 4).map((doc, i) => (
            <div
              key={doc.initials}
              className={`clinical-card card-lift flex gap-4 p-5 stagger-item ${visibleItems[i] ? "is-visible" : ""}`}
            >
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
  const { ref, visibleItems } = useStaggerReveal(stats.length, 120);
  return (
    <section id="heritage" className="relative overflow-hidden px-4 py-16 sm:py-24">
      <div className="absolute inset-0 z-0 opacity-[0.05]">
        <Image
          src="/images/clinic/harley-street-exterior.png"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>
      <div className="relative z-10 mx-auto max-w-5xl">
        <RevealSection>
          <div className="mb-8 text-center">
            <RevealDivider />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
              Established Excellence
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              A Harley Street Heritage — Now Pioneering IV Wellness in London
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">
              Harley Street Wellness expanded our mission from advanced dermatology and aesthetic
              medicine into cellular health. Same GMC-registered doctors. Same uncompromising
              standards. Now delivering NAD+, Immunity, Skin Brightening, and EBOO IV therapies —
              treating root causes, not just symptoms.
            </p>
          </div>
        </RevealSection>

        <div ref={ref} className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map(({ v, l }, i) => (
            <div
              key={l}
              className={`clinical-card card-lift p-5 text-center stagger-item ${visibleItems[i] ? "is-visible" : ""}`}
            >
              <div className="font-heading text-[26px] font-bold gold-text">
                <AnimatedCounter value={v} />
              </div>
              <div className="mt-1 text-[11px] text-muted">{l}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <ScanCTA pixelSource="iv-therapy-heritage-cta" />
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
              IV Therapy FAQs
            </p>
            <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
              IV Drip London FAQs — Cost, Clinics Near Me, Drip Bar vs Clinic
            </h2>
            <p className="mt-2 text-[14px] text-muted">
              Everything you need to know about IV drip therapy at our London and Glasgow clinics.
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
              <div
                className={`grid transition-all duration-200 ease-out ${
                  open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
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
          <ScanCTA pixelSource="iv-therapy-faq-cta" />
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
              Three UK locations across London and Glasgow — we&apos;ll match you to the nearest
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
                alt="Glasgow Day Surgery Centre"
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
          <ConsultCTA pixelSource="iv-therapy-contact-consult" variant="lg" />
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

