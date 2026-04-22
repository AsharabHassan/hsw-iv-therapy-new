"use client";

import { Suspense, useState, useCallback } from "react";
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
import { PixelEvents } from "@/lib/pixel";
import ScanFlow from "@/components/quiz/ScanFlow";
import { ScanCTA, ConsultCTA } from "@/components/iv/CTAButtons";
import { BioAgeHookCard } from "@/components/iv/BioAgeHookCard";
import { ReportPreviewStrip } from "@/components/iv/ReportPreviewStrip";
import { HowTheScanWorks } from "@/components/iv/HowTheScanWorks";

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
const CASE_STUDIES = [
  {
    tabLabel: "Immune age ahead → Immunity Mega Boost",
    title: "Priya, 34. Scan flagged immune age at 42. Routed to Immunity Mega Boost. After 4 sessions: immune age 36.",
    profile:
      "Female, 34. Recurrent colds, 3+ per winter, slow recovery. Came in for a general IV consultation expecting to pick NAD+ or a hydration drip.",
    assessment:
      "Bio-age scan flagged immune age at 42 — eight years ahead of chronological. Skin, cellular, metabolic scores all in-band. Clear single-component gap. Routed to Immunity Mega Boost rather than NAD+.",
    protocol: [
      "Immunity Mega Boost IV × 4 sessions over 4 weeks",
      "High-dose Vitamin C + Zinc + Glutathione",
      "Re-scan at week 4 to reassess immune age",
    ],
    outcome:
      "No colds during the 4-week course. Re-scan placed immune age at 36 — a 6-year drop, within two years of chronological.",
    quote:
      "I came in thinking I needed NAD+ because everyone talks about it. The scan pointed me at my immune system instead. That single re-route was the whole value of doing this at a proper clinic.",
    attribution: "Priya, 34 — Immunity Mega Boost Patient",
  },
  {
    tabLabel: "Skin age ahead → Beauty IV",
    title: "Sarah, 38. Scan flagged skin age at 46. Routed to Beauty IV. After 6 sessions: skin age 39.",
    profile:
      "Female, 38. Visible photo-damage, uneven tone, and the general lack of 'glow' despite years of skincare spend. Originally considered booking an NAD+ drip for 'anti-aging'.",
    assessment:
      "Bio-age scan flagged skin age at 46 — eight years ahead of chronological — while cellular and metabolic scores were in-band. Skin was the weakest component. Routed to Beauty IV (Glutathione) rather than NAD+.",
    protocol: [
      "Beauty IV (Glutathione + Vitamin C + Biotin) × 6 sessions weekly",
      "Re-scan at week 6 to reassess skin age",
    ],
    outcome:
      "Visible brightening by session 3. Re-scan at week 6 put skin age at 39 — a 7-year drop, within one year of chronological.",
    quote:
      "The scan stopped me spending £395 on a NAD+ drip I didn't need. It told me my skin was the issue — and the Beauty IV was the fix.",
    attribution: "Sarah, 38 — Beauty IV Patient",
  },
  {
    tabLabel: "Cellular age ahead → NAD+ IV",
    title: "Daniel, 47. Scan flagged cellular age at 55. Routed to NAD+ IV. After 5 sessions: cellular age 48.",
    profile:
      "Male, 47. Finance professional. Persistent fatigue, 3pm energy crashes, and slow workout recovery. Originally considered the Immunity drip for 'energy'.",
    assessment:
      "Bio-age scan flagged cellular age at 55 — eight years ahead of chronological. Immune and skin scores were fine. Classic NAD+-depletion pattern. Routed to NAD+ IV rather than Immunity.",
    protocol: [
      "NAD+ IV — 5-session loading course over 2 weeks",
      "Monthly NAD+ maintenance thereafter",
      "Re-scan at week 6 to reassess cellular age",
    ],
    outcome:
      "Energy and cognitive clarity returned by session 3. Re-scan at week 6 placed cellular age at 48 — a 7-year drop, within one year of chronological.",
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
        <TrustRow />
        <HowTheScanWorks pixelSource="iv-therapy-how" />
        <AbsorptionTruth />
        <Protocols />
        <WhoIsItFor />
        <NotADripBar />
        <Protocol />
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
    <section id="top" className="section-white px-4 pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-[rgba(196,146,42,0.08)] px-3 py-1">
            <Syringe size={12} className="text-gold" />
            <span className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#a87820]">
              Doctor-Led IV Therapy · Harley Street &amp; Glasgow
            </span>
          </div>

          <h1 className="font-heading text-[30px] font-bold leading-[1.05] text-navy sm:text-5xl md:text-[54px]">
            Your Body Deserves More Than Ordinary.
          </h1>

          <p className="mt-3 text-[14px] font-semibold uppercase tracking-[1.5px] text-gold">
            Physician-Formulated IV Drip Protocols · From £375
          </p>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-[17px]">
            IV therapy works best when matched to your biological age profile. Before you book, see
            yours.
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
          2 min · Full biological age breakdown
        </p>
      </div>
      <div className="bg-white" style={{ ["--quiz-min-h" as string]: "480px" }}>
        <Suspense fallback={<QuizLoading />}>
          <ScanFlow initialGoalSlug="iv-therapy-general" />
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
  return (
    <section className="section-grey px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            The Truth About Your Health
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            You&apos;ve Tried Everything. Here&apos;s Why Nothing Has Worked.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-muted sm:text-[15px]">
            You sleep 8 hours and still wake up exhausted. Your skin looks dull despite an
            expensive skincare routine. Brain fog follows you through every meeting. You&apos;ve been
            told your bloodwork is &ldquo;normal&rdquo; — but you know something isn&apos;t right.
          </p>
          <p className="mx-auto mt-5 max-w-3xl text-[14px] font-medium italic leading-relaxed text-navy">
            The problem isn&apos;t willpower — it&apos;s absorption. When you take oral vitamins,
            your digestive system destroys up to 80% before it ever reaches your cells. IV therapy
            bypasses that barrier entirely, delivering nutrients directly into your bloodstream for
            100% bioavailability.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {ABSORPTION_BULLETS.map(({ icon: Icon, title, body }) => (
            <div key={title} className="clinical-card p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-gold/25 bg-[rgba(196,146,42,0.08)]">
                <Icon size={18} strokeWidth={1.8} className="text-gold" />
              </div>
              <h3 className="font-heading text-[15px] font-bold text-navy">{title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>

        <blockquote className="mx-auto mt-10 max-w-3xl rounded-xl border border-gold/20 bg-white p-6">
          <Quote size={20} className="mb-2 text-gold/50" />
          <p className="text-[14px] italic leading-relaxed text-navy sm:text-[15px]">
            &ldquo;This isn&apos;t a wellness trend. It&apos;s precision medicine — and it&apos;s
            why the world&apos;s top performers, executives, and athletes trust intravenous delivery
            over pills.&rdquo;
          </p>
        </blockquote>
      </div>
    </section>
  );
}

function Protocols() {
  return (
    <section id="protocols" className="section-white px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            The Harley Street Protocols
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            Four Pillars of Cellular Restoration
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">
            Every IV protocol is formulated by our medical team and tailored to your unique
            physiology. We don&apos;t offer one-size-fits-all drips — we engineer targeted solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {PROTOCOLS.map(({ icon: Icon, badge, title, tagline, body, href, live }) => {
            const CardInner = (
              <div
                className={`clinical-card relative flex h-full flex-col p-6 transition-all hover:shadow-md ${
                  badge ? "ring-2 ring-gold/30" : ""
                }`}
              >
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
                    {live ? "Learn More" : "Book Free Consultation"}
                  </span>
                  <ChevronRight size={14} className="text-gold" />
                </div>
              </div>
            );

            return live ? (
              <Link key={title} href={href} className="block">
                {CardInner}
              </Link>
            ) : (
              <a key={title} href={href} className="block">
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
  return (
    <section className="section-grey px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            Why Us
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            This Isn&apos;t a Drip Bar. It&apos;s a Medical Clinic.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">
            Walk-in drip lounges and mobile IV services have flooded the wellness market. They
            offer convenience. We offer clinical precision.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ icon: Icon, title, body }) => (
            <div key={title} className="clinical-card p-6">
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
  const personas = [
    {
      tag: "Skin age ahead",
      title: "Consider Beauty IV",
      body:
        "Glutathione + Vitamin C + Biotin. The most direct intervention for oxidative skin aging.",
      href: "/iv/beauty",
      cta: "See Beauty IV →",
    },
    {
      tag: "Immune age ahead",
      title: "Consider Immunity Mega Boost",
      body:
        "High-dose Vitamin C + Zinc + glutathione. The most-prescribed inflammaging intervention.",
      href: "/iv/immunity",
      cta: "See Immunity Mega Boost →",
    },
    {
      tag: "Cellular age ahead",
      title: "Consider NAD+ IV",
      body:
        "Direct NAD+ restoration. The single most-studied cellular aging intervention.",
      href: "/iv/nad",
      cta: "See NAD+ IV →",
    },
  ];
  return (
    <section id="who-for" className="section-white px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            Match Your Scan To A Drip
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            Which IV Is Right For You?
          </h2>
          <p className="mt-2 text-[14px] text-muted">
            Your scan flags which component of biological age is aging fastest. Each points to a
            specific drip.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {personas.map(({ tag, title, body, href, cta }) => (
            <div key={title} className="clinical-card flex flex-col p-6">
              <p className="text-[11px] font-bold uppercase tracking-[2px] text-gold">{tag}</p>
              <h3 className="mt-1 font-heading text-[20px] font-bold text-navy sm:text-[22px]">
                {title}
              </h3>
              <p className="mt-3 flex-1 text-[13px] leading-relaxed text-muted">{body}</p>
              <Link
                href={href}
                className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-gold transition-colors hover:text-[#a87820]"
              >
                {cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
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
  return (
    <section id="protocol" className="section-white px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            Your IV Therapy Experience
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            From Scan to Visible Results in 4 Steps
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ num, title, body }) => (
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

function CaseStudies() {
  const [active, setActive] = useState(0);
  const cs = CASE_STUDIES[active];
  return (
    <section id="case-studies" className="section-white px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            Scan → Triage → Drip
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            Three Patients. Three Different Drips. One Scan.
          </h2>
          <p className="mt-2 text-[14px] text-muted">
            Each patient came in expecting a different drip. The scan rerouted them.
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
              Case Study {i + 1}: {c.tabLabel}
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
            <ScanCTA pixelSource="iv-therapy-cases-cta" />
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
            Trusted by Our Patients
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            IV Therapy Reviews — What Our Patients Say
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

        <div className="mx-auto mt-8 max-w-md">
          <ConsultCTA pixelSource="iv-therapy-testimonials-consult" variant="full" />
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
            Meet Our IV Therapy Specialists
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-[14px] text-muted">
            Every IV protocol is administered exclusively by GMC-registered doctors specialising
            in regenerative medicine and functional wellness.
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
            Trusted in Dermatology. Now Pioneering IV Wellness.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">
            Harley Street Wellness expanded our mission from advanced dermatology and aesthetic
            medicine into cellular health. Same GMC-registered doctors. Same uncompromising
            standards. Now delivering NAD+, Immunity, Skin Brightening, and EBOO IV therapies —
            treating root causes, not just symptoms.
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
          <ScanCTA pixelSource="iv-therapy-heritage-cta" />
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
            IV Therapy FAQs
          </p>
          <h2 className="mt-1 font-heading text-[26px] font-bold text-navy sm:text-4xl">
            IV Drip FAQs — Cost, Near Me, Drip Bar vs Clinic
          </h2>
          <p className="mt-2 text-[14px] text-muted">
            Everything you need to know about IV drip therapy at our London and Glasgow clinics.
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
          <ScanCTA pixelSource="iv-therapy-faq-cta" />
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
            Three UK locations across London and Glasgow — we&apos;ll match you to the nearest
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

function BookCTA({ label, variant = "default" }: { label: string; variant?: "default" | "full" | "lg" }) {
  const onClick = useCallback(() => {
    if (typeof window === "undefined") return;
    PixelEvents.bookingClick("iv-therapy-lp-cta");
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
