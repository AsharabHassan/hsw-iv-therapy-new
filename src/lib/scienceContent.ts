export interface ScienceCard {
  icon: string;
  title: string;
  description: string;
  citation: string;
}

export interface ScienceSectionData {
  heading: string;
  subheading: string;
  cards: ScienceCard[];
}

export const IMMUNITY_SCIENCE: ScienceSectionData = {
  heading: "The Science Behind Your Immune Age",
  subheading: "Peer-reviewed research on how your immune system ages — and what accelerates or slows it",
  cards: [
    {
      icon: "flame",
      title: "Inflammaging",
      description:
        "Your immune system produces low-level inflammation that increases with age. Elevated IL-6 and CRP — measured in blood tests — are hallmarks of an immune system aging faster than your body. This \"inflammaging\" predicts infection risk, chronic disease, and recovery time.",
      citation: "Franceschi et al., 2000, Annals of the New York Academy of Sciences",
    },
    {
      icon: "shield",
      title: "Thymic Decline",
      description:
        "Your thymus — the organ that trains new immune cells — shrinks with age, reducing thymic output by ~95% between ages 20 and 60. Active adults maintain thymic function comparable to people 20–30 years younger, preserving the supply of naive T-cells that fight new infections.",
      citation: "Duggal et al., 2018, Aging Cell",
    },
    {
      icon: "moon",
      title: "Sleep & Immunity",
      description:
        "Adults sleeping less than 6 hours are 4.2× more likely to catch a cold when exposed to rhinovirus — demonstrated in an experimental infection study. Sleep is when your immune system produces infection-fighting cytokines and consolidates immunological memory.",
      citation: "Prather et al., 2015, Sleep",
    },
    {
      icon: "droplets",
      title: "IV Nutrient Science",
      description:
        "IV Vitamin C at 15,000mg achieves plasma concentrations 30–70× higher than any oral dose. Vitamin C accumulates in immune cells at 10–100× plasma levels. Zinc activates thymulin — the thymic hormone — and reduced infections by 66% in zinc-deficient elderly in a clinical trial.",
      citation: "Padayatty et al., 2004; Barnett et al., 2016",
    },
  ],
};

export const BEAUTY_SCIENCE: ScienceSectionData = {
  heading: "The Science Behind Your Skin Age",
  subheading: "Dermatological research on what ages your skin — and how to measure and slow it",
  cards: [
    {
      icon: "sun",
      title: "UV = ~80% of Visible Aging",
      description:
        "Photoaging from UV exposure accounts for approximately 80% of visible facial aging in lighter skin types — more than genetics, diet, or any other factor. UV activates matrix metalloproteinases (MMPs) that break down collagen fibres. A 4.5-year randomised trial proved daily sunscreen use slowed aging by 24%.",
      citation: "Flament et al., 2013; Hughes et al., 2013",
    },
    {
      icon: "trending-down",
      title: "Collagen Decline",
      description:
        "After age 30, collagen production drops approximately 1% per year. By 50, you've lost roughly 20% of your dermal collagen. This decline accelerates with UV exposure, smoking (which adds ~2.5 years of skin aging per decade), sugar consumption, and chronic stress.",
      citation: "Varani et al., 2006; Morita, 2007",
    },
    {
      icon: "candy",
      title: "Glycation & AGEs",
      description:
        "Sugar molecules bind permanently to collagen and elastin, creating Advanced Glycation End-products (AGEs) that stiffen and yellow the skin. In the Leiden Longevity Study, each 1 mmol/L increase in blood glucose was associated with looking 5 months older.",
      citation: "Danby, 2010; Noordam et al., 2013",
    },
    {
      icon: "syringe",
      title: "IV vs Oral Vitamin C",
      description:
        "IV Vitamin C achieves plasma levels 30–70× higher than maximum oral dosing — the intestine has a saturation limit that IV delivery bypasses. Vitamin C is a required cofactor for prolyl hydroxylase, the enzyme that stabilises the collagen triple helix.",
      citation: "Padayatty et al., 2004; Nusgens et al., 2001",
    },
  ],
};

export const NAD_SCIENCE: ScienceSectionData = {
  heading: "The Science Behind Your Cellular Age",
  subheading: "Published research on NAD+ decline, sirtuin biology, and why your cells age",
  cards: [
    {
      icon: "battery-low",
      title: "The NAD+ Decline",
      description:
        "NAD+ — the coenzyme powering 500+ metabolic reactions — declines approximately 10–25% per decade from your 30s onward. By age 60, cumulative reductions of 40–60% impair DNA repair, mitochondrial energy production, and the sirtuin enzymes that regulate aging.",
      citation: "Massudi et al., 2012; Camacho-Pereira et al., 2016",
    },
    {
      icon: "dna",
      title: "Sirtuins — Your Longevity Regulators",
      description:
        "The 7 sirtuin enzymes (SIRT1–7) regulate DNA repair, inflammation control, and mitochondrial biogenesis. Every sirtuin requires NAD+ as a consumed co-substrate. In animal studies, boosting sirtuin activity extends lifespan and reverses multiple aging markers.",
      citation: "Imai & Guarente, 2014; Kanfi et al., 2012",
    },
    {
      icon: "skull",
      title: "CD38 — The NAD+ Destroyer",
      description:
        "CD38, an enzyme on immune cells with ~100× higher NADase activity than any other consumer, is the primary driver of age-related NAD+ decline. Chronic inflammation upregulates CD38, creating a vicious cycle: inflammation depletes NAD+, depleted NAD+ impairs inflammation control.",
      citation: "Chini et al., 2020; Covarrubias et al., 2020",
    },
    {
      icon: "syringe",
      title: "Why IV, Not Oral",
      description:
        "Oral NAD+ precursors (NMN, NR) face variable bioavailability — partially degraded by gut enzymes and subject to liver first-pass metabolism. Clinical trials show oral NR increases blood NAD+ by ~100% at 1000mg/day. IV NAD+ delivers the molecule directly into circulation.",
      citation: "Airhart et al., 2017; Trammell et al., 2016",
    },
  ],
};

export const COMPOSITE_SCIENCE: ScienceSectionData = {
  heading: "The Science Behind Your Biological Age",
  subheading: "Your body ages across three measurable dimensions — each responding to different interventions",
  cards: [
    IMMUNITY_SCIENCE.cards[0],
    BEAUTY_SCIENCE.cards[0],
    NAD_SCIENCE.cards[0],
    {
      icon: "scan-line",
      title: "Why a Multi-Dimensional Scan",
      description:
        "Biological age isn't a single number — it's a composite of immune resilience, skin health, and cellular energy. Each dimension has distinct biomarkers, distinct accelerators, and responds to a different IV protocol. Your scan identifies which system needs attention first.",
      citation: "Levine et al., 2018; Belsky et al., 2022",
    },
  ],
};

export function getScienceForSlug(slug: string): ScienceSectionData {
  switch (slug) {
    case "immunity-iv": return IMMUNITY_SCIENCE;
    case "beauty-iv": return BEAUTY_SCIENCE;
    case "nad-iv": return NAD_SCIENCE;
    case "iv-therapy-general": return COMPOSITE_SCIENCE;
    default: return COMPOSITE_SCIENCE;
  }
}
