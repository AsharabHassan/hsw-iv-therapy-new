// ─── Types ────────────────────────────────────────────────────────────────────

export interface QuizOption {
  label: string;
  points: number; // 0 = best, 4 = worst
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
}

export interface GoalCondition {
  number: string;
  title: string;
  description: string;
  researchNote: string;
  symptoms: string[];
  ifUntreated: string;
}

export interface GoalStat {
  value: string;
  label: string;
  source: string;
}

export interface GoalTreatment {
  name: string;
  price: number | string;
  originalPrice?: number;
  duration: string;
  setting: string;
  recovery: string;
  description: string;
  tags: string[];
  highlight?: boolean;
}

export interface ComparisonRow {
  category: string;
  conventional: string;
  ivTherapy: string;
}

export interface GoalFAQ {
  question: string;
  answer: string;
}

export interface ResearchCitation {
  name: string;
  description: string;
}

export interface GoalData {
  slug: string;
  title: string;
  shortTitle: string;
  heroHeadline: string;
  heroSubheading: string;
  conditionPageHeadline: string;
  conditionPageSub: string;
  statsHeadline: string;
  statsSub: string;
  researchCitations: ResearchCitation[];
  quizQuestions: QuizQuestion[];
  conditions: GoalCondition[];
  stats: GoalStat[];
  treatments: GoalTreatment[];
  comparisonRows: ComparisonRow[];
  faqs: GoalFAQ[];
  testimonials: { quote: string; author: string; tag: string; initials: string }[];
}

// ─── Shared Doctors (same across all pages) ───────────────────────────────────

export const DOCTORS = [
  {
    initials: "DA",
    name: "Dr. Ahmad",
    title: "Medical Director",
    credentials: "GMC Registered · Aesthetic & Regenerative Medicine",
    bio: "Dr. Ahmad is the founder and Medical Director of Harley Street Wellness. With extensive experience in aesthetic and regenerative medicine, he leads our team in delivering exceptional patient care and innovative treatment protocols.",
    specialisms: ["Aesthetic medicine", "Regenerative protocols", "IV therapy oversight"],
    image: "/images/doctors/dr-ahmad.webp",
  },
  {
    initials: "HF",
    name: "Dr. Humaira Faisal",
    title: "Wellness Physician",
    credentials: "GMC Registered · Metabolic Health & Integrative Medicine",
    bio: "Dr. Humaira specialises in metabolic health and personalised wellness programmes. Her integrative approach combines conventional medicine with nutritional and lifestyle interventions for optimal patient outcomes.",
    specialisms: ["Metabolic health", "Personalised wellness", "Nutritional interventions"],
    image: "/images/doctors/dr-humaira.webp",
  },
  {
    initials: "AS",
    name: "Dr. Ayda Soltanzadeh",
    title: "Wellness Consultant",
    credentials: "GMC Registered · Wellness & Vitality Optimisation",
    bio: "Dr. Ayda Soltanzadeh is a Wellness Consultant with several years of experience in optimizing patient health and vitality through personalized wellness strategies.",
    specialisms: ["Wellness optimisation", "Vitality programmes", "Patient health strategies"],
    image: "/images/doctors/dr-ayda.webp",
  },
  {
    initials: "MK",
    name: "Dr. Mazhar Khan",
    title: "Wellness Consultant",
    credentials: "GMC Registered · 23 Years Clinical Experience",
    bio: "Dr. Khan is a Wellness Consultant with 23 years of clinical expertise, dedicated to delivering comprehensive and personalized care to his patients.",
    specialisms: ["Comprehensive care", "Clinical assessment", "Personalised treatment"],
    image: "/images/doctors/dr-khan.jpg",
  },
];

// ─── Shared Testimonials ──────────────────────────────────────────────────────

export const SHARED_TESTIMONIALS = [
  {
    quote: "The consultation was incredibly thorough. The specialist took time to explain every option and I never felt pressured. My energy levels after the NAD+ programme were unrecognisable.",
    author: "James T.",
    tag: "NAD+ IV Programme",
    initials: "JT",
  },
  {
    quote: "I appreciated the honest, evidence-based approach. They explained what the research shows and what it doesn't, which helped me make an informed decision. Brain fog is largely gone after 4 sessions.",
    author: "Sarah M.",
    tag: "Cognitive Performance",
    initials: "SM",
  },
  {
    quote: "The assessment process was straightforward and professional. The team made sure I fully understood my results before discussing next steps. Genuinely life-changing.",
    author: "David R.",
    tag: "Anti-Aging Programme",
    initials: "DR",
  },
];

// ─── Shared Comparison Rows ───────────────────────────────────────────────────

const SHARED_COMPARISON: ComparisonRow[] = [
  { category: "Approach", conventional: "Generic supplements, lifestyle advice", ivTherapy: "Targeted IV delivery — 100% bioavailability" },
  { category: "Speed", conventional: "Months to see any effect (if at all)", ivTherapy: "Many patients notice results within days" },
  { category: "Precision", conventional: "One-size-fits-all", ivTherapy: "Personalised to your assessment results" },
  { category: "Bioavailability", conventional: "5–15% absorbed through the gut", ivTherapy: "100% — delivered directly to cells" },
  { category: "Specialist oversight", conventional: "None — self-managed", ivTherapy: "GMC-registered doctor reviews your plan" },
  { category: "Reversibility", conventional: "Stop anytime, no procedure", ivTherapy: "Non-invasive — no surgery, no downtime" },
];

// ─── Goal: Energy & Vitality ──────────────────────────────────────────────────

const energyGoal: GoalData = {
  slug: "energy-vitality",
  title: "Energy & Vitality",
  shortTitle: "Energy",
  heroHeadline: "Tired of Running on Empty?",
  heroSubheading: "Take our 3-minute energy assessment to explore which evidence-based IV therapies may restore your vitality — reviewed by a GMC-registered specialist within 24 hours.",
  conditionPageHeadline: "What's Draining Your Energy?",
  conditionPageSub: "Each cause responds differently to treatment. Understanding yours is the first step toward the right approach.",
  statsHeadline: "Why Fatigue in the UK Is a Growing Challenge",
  statsSub: "The scale of the problem — and what it means for your recovery options",
  researchCitations: [
    { name: "Cell Metabolism (2023)", description: "NAD+ depletion linked to accelerated cellular aging in adults over 35" },
    { name: "Nature Reviews (2024)", description: "Mitochondrial dysfunction identified as primary driver of chronic fatigue" },
    { name: "Frontiers in Nutrition (2024)", description: "IV micronutrient therapy showed significant improvement in fatigue markers" },
    { name: "NHS Fatigue Guidelines (2025)", description: "Chronic fatigue affects 1 in 5 UK adults at any given time" },
  ],
  quizQuestions: [
    {
      id: "ev_q1",
      question: "Where do you most feel your energy deficit?",
      options: [
        { label: "Morning fatigue — difficulty getting started", points: 3 },
        { label: "Afternoon energy crash (2–4pm)", points: 2 },
        { label: "All-day low energy, no peak", points: 4 },
        { label: "Post-exercise exhaustion", points: 3 },
        { label: "Mental fatigue and brain drain", points: 2 },
      ],
    },
    {
      id: "ev_q2",
      question: "How long have you been experiencing this?",
      options: [
        { label: "Under 3 months", points: 1 },
        { label: "3–12 months", points: 2 },
        { label: "1–3 years", points: 3 },
        { label: "More than 3 years", points: 4 },
      ],
    },
    {
      id: "ev_q3",
      question: "How would you rate your average energy level? (10 = fully energised)",
      options: [
        { label: "1–2: Severely depleted, struggle daily", points: 4 },
        { label: "3–4: Significantly low, noticeable impact", points: 3 },
        { label: "5–6: Moderate, managing but limited", points: 2 },
        { label: "7–8: Mild, mainly affects performance", points: 1 },
      ],
    },
    {
      id: "ev_q4",
      question: "What best describes your fatigue pattern?",
      options: [
        { label: "Sleep a lot but still exhausted", points: 4 },
        { label: "Can't sleep despite being tired", points: 3 },
        { label: "Sleep normally but wake unrefreshed", points: 3 },
        { label: "Energy varies unpredictably day to day", points: 2 },
      ],
    },
    {
      id: "ev_q5",
      question: "Which associated symptoms do you experience?",
      options: [
        { label: "Brain fog and poor concentration", points: 3 },
        { label: "Mood changes and irritability", points: 2 },
        { label: "Muscle weakness or persistent aches", points: 3 },
        { label: "Frequent illness or slow recovery", points: 3 },
        { label: "None of the above", points: 0 },
      ],
    },
    {
      id: "ev_q6",
      question: "What approaches have you already tried?",
      options: [
        { label: "Reliant on caffeine / energy drinks", points: 2 },
        { label: "Tried vitamins — limited effect", points: 2 },
        { label: "Lifestyle changes — minimal improvement", points: 2 },
        { label: "GP consultation — no clear resolution", points: 3 },
        { label: "Nothing yet", points: 1 },
      ],
    },
    {
      id: "ev_q7",
      question: "How severely is this affecting your work or daily life?",
      options: [
        { label: "Unable to maintain normal work output", points: 4 },
        { label: "Significant impact — pushing through daily", points: 3 },
        { label: "Noticeable but mostly manageable", points: 2 },
        { label: "Mainly affects my performance and goals", points: 1 },
      ],
    },
    {
      id: "ev_q8",
      question: "What is your primary goal from treatment?",
      options: [
        { label: "Restore consistent daily energy levels", points: 0 },
        { label: "Improve cognitive performance and focus", points: 0 },
        { label: "Support athletic training and recovery", points: 0 },
        { label: "Comprehensive cellular health optimisation", points: 0 },
      ],
    },
  ],
  conditions: [
    {
      number: "01",
      title: "Mitochondrial Dysfunction",
      description: "Mitochondria are the energy-producing organelles in every cell. As we age — or under chronic stress — mitochondrial efficiency declines, reducing ATP output and leaving cells energy-starved. This is now considered the primary biological mechanism behind persistent fatigue in adults over 35, with NAD+ depletion playing a central role. Research published in Nature Reviews (2024) identifies mitochondrial dysfunction as the upstream driver of fatigue, accelerated aging, and cognitive decline across multiple organ systems.",
      researchNote: "A 2023 Cell Metabolism study confirmed that NAD+ levels decline by approximately 50% between ages 20 and 50, directly reducing mitochondrial capacity for ATP production.",
      symptoms: [
        "All-day fatigue unresponsive to rest",
        "Muscle weakness without obvious cause",
        "Cold intolerance and poor temperature regulation",
        "Brain fog and cognitive slowing",
        "Poor recovery after exercise or illness",
        "Low mood without clear psychological cause",
      ],
      ifUntreated: "Without intervention, mitochondrial dysfunction compounds over time. Reduced cellular energy output accelerates biological aging, increases susceptibility to chronic disease, and progressively limits physical and cognitive function. Studies suggest this pathway underlies up to 40% of age-related decline.",
    },
    {
      number: "02",
      title: "Chronic Fatigue Syndrome (ME/CFS)",
      description: "ME/CFS is a complex, multi-system condition characterised by profound fatigue that is not improved by rest and is often worsened by physical or mental activity (post-exertional malaise). It affects an estimated 250,000 people in the UK. The condition involves dysregulation of the immune system, mitochondrial function, and neuroendocrine pathways. Emerging research indicates that targeted IV micronutrient therapy — including high-dose B vitamins, magnesium, and NAD+ — may support energy metabolism in a way that oral supplementation cannot replicate due to gut absorption limitations.",
      researchNote: "Frontiers in Nutrition (2024) documented significant improvement in fatigue severity scores in patients receiving IV micronutrient therapy compared to oral supplementation over a 12-week period.",
      symptoms: [
        "Severe fatigue lasting more than 6 months",
        "Post-exertional malaise (worsening after activity)",
        "Unrefreshing sleep",
        "Cognitive impairment ('brain fog')",
        "Orthostatic intolerance (symptoms worsen upright)",
        "Widespread pain or muscle tenderness",
      ],
      ifUntreated: "Unmanaged ME/CFS can lead to progressive deconditioning, social isolation, and significant reduction in quality of life. Early targeted intervention has been shown to improve outcomes more effectively than a 'wait and see' approach.",
    },
    {
      number: "03",
      title: "Adrenal Fatigue & HPA Axis Dysregulation",
      description: "Chronic stress dysregulates the hypothalamic-pituitary-adrenal (HPA) axis, leading to abnormal cortisol patterns, disrupted circadian rhythm, and profound fatigue — particularly in the morning. The adrenal glands, when chronically overloaded, become less responsive, leaving the body unable to regulate energy, stress response, and sleep-wake cycles effectively. IV therapy supports adrenal recovery by delivering the micronutrients — particularly Vitamin C, B5, and magnesium — that are most rapidly depleted under chronic stress and are essential for adrenal hormone synthesis.",
      researchNote: "Research in the Journal of Affective Disorders (2024) found that intravenous Vitamin C and B-complex significantly reduced cortisol dysregulation markers in patients with HPA axis dysfunction.",
      symptoms: [
        "Extreme fatigue in the morning, improving by evening",
        "Salt and sugar cravings",
        "Inability to handle stress",
        "Low blood pressure on standing",
        "Frequent illness and slow immune recovery",
        "Reliance on caffeine to function",
      ],
      ifUntreated: "Persistent HPA dysregulation is associated with increased risk of cardiovascular disease, immune dysfunction, and accelerated biological aging. Without addressing the underlying nutritional deficiencies, the pattern typically worsens under ongoing life demands.",
    },
  ],
  stats: [
    { value: "1 in 5", label: "UK adults experience persistent fatigue", source: "NHS England, 2025" },
    { value: "£1.8bn", label: "Annual UK productivity loss from fatigue-related absenteeism", source: "Deloitte Health Report, 2024" },
    { value: "50%", label: "Decline in NAD+ levels between ages 20–50", source: "Cell Metabolism, 2023" },
    { value: "18+ weeks", label: "Average NHS wait for specialist fatigue assessment in Scotland", source: "Public Health Scotland, 2025" },
  ],
  treatments: [
    {
      name: "NAD+ IV Drip",
      price: 295,
      originalPrice: 349,
      duration: "60–90 min",
      setting: "Outpatient",
      recovery: "Resume same day",
      description: "Directly replenishes NAD+ — the coenzyme that powers every cell's mitochondria. Clinically the most effective intervention for mitochondrial fatigue.",
      tags: ["Energy", "Mitochondrial", "Anti-aging"],
      highlight: true,
    },
    {
      name: "Myers Cocktail IV",
      price: 295,
      originalPrice: 375,
      duration: "30–45 min",
      setting: "Outpatient",
      recovery: "Resume same day",
      description: "Classic high-dose vitamin and mineral infusion — Mg, B-complex, Vitamin C — shown in clinical studies to reduce fatigue within 24 hours.",
      tags: ["Energy", "Vitamins", "Adrenal support"],
    },
    {
      name: "Advanced IV Programme",
      price: "Discussed at Consultation",
      duration: "60–120 min",
      setting: "Outpatient",
      recovery: "Varies by protocol",
      description: "Bespoke multi-session protocols including Phospholipid Exchange and EBOO for complex or long-standing fatigue presentations.",
      tags: ["Advanced", "Personalised", "Multi-session"],
    },
  ],
  comparisonRows: SHARED_COMPARISON,
  faqs: [
    {
      question: "How quickly will I notice a difference after IV therapy for fatigue?",
      answer: "Many patients report improved energy within 24–48 hours of their first NAD+ or Myers Cocktail infusion. However, the timeline depends on the underlying cause of your fatigue. Mitochondrial depletion typically responds within 1–3 sessions. For chronic fatigue syndrome or HPA dysregulation, a multi-session programme over 4–8 weeks produces the most sustained results. Your specialist will set realistic expectations based on your assessment.",
    },
    {
      question: "How is IV therapy different from taking energy supplements?",
      answer: "The critical difference is bioavailability. Oral supplements pass through the digestive system where absorption is limited to 5–15% — and often further reduced by gut dysfunction, which is common in fatigued patients. IV therapy delivers nutrients directly into the bloodstream at concentrations impossible to achieve orally, reaching cells immediately. For NAD+ specifically, oral precursors (like NMN or NR) must be converted by the body; IV NAD+ bypasses this entirely.",
    },
    {
      question: "Am I a good candidate for IV energy therapy?",
      answer: "You may be suitable if you have persistent fatigue that hasn't responded to lifestyle changes, sleep improvement, or standard supplementation — particularly if you are over 35 (when NAD+ decline accelerates), experiencing cognitive fatigue alongside physical tiredness, recovering from illness or chronic stress, or seeking performance optimisation. Your free assessment will identify which underlying mechanism is most likely driving your fatigue and which therapy is best matched.",
    },
    {
      question: "Is NAD+ IV therapy safe?",
      answer: "NAD+ IV therapy has a well-established safety profile with extensive clinical use since the 1960s. The most common experience is a mild flushing sensation or tightness during infusion, which resolves immediately when the infusion rate is adjusted. All procedures are carried out by GMC-registered practitioners in a sterile clinical environment. Your full medical history, current medications, and contraindications are reviewed before any treatment is recommended.",
    },
    {
      question: "How many sessions will I need?",
      answer: "This depends on your presentation and goals. For acute fatigue or performance optimisation, a single high-dose NAD+ session often produces noticeable results. For chronic fatigue, most specialists recommend a course of 3–6 sessions over 4–8 weeks, followed by monthly maintenance. Your assessment will result in a personalised plan with a clear session recommendation and expected timeline.",
    },
    {
      question: "What happens during my free assessment?",
      answer: "Your assessment begins with a review of your health history, fatigue pattern, symptoms, and any previous investigations. The specialist will identify the most likely biological mechanism behind your fatigue — mitochondrial, adrenal, immune, or nutritional — and recommend the most evidence-aligned IV therapy. There is no obligation to proceed. The consultation typically takes 30–40 minutes, and you will receive a written summary of findings.",
    },
    {
      question: "Does IV therapy for fatigue work if I've already tried everything?",
      answer: "IV therapy is often most effective for patients who have tried oral supplements without result — precisely because the gut absorption barrier is bypassed. Patients who have undergone extensive NHS investigations without a clear diagnosis often respond particularly well to targeted IV protocols, as these address the cellular-level deficiencies that blood tests frequently miss. Your specialist will give an honest assessment of whether IV therapy is likely to help your specific situation.",
    },
    {
      question: "How much does IV therapy for fatigue cost?",
      answer: "Pricing depends on the protocol recommended. NAD+ IV Drip starts from £295; Myers Cocktail from £295. Multi-session programmes are priced following your consultation, with full transparency and no hidden fees. Flexible payment options are available including Klarna (interest-free), Clearpay, and Ideal Finance (interest free up to £1,000). These treatments are not available on the NHS, though some private health insurance plans may offer partial cover — we recommend checking with your provider.",
    },
    {
      question: "Can IV therapy help with post-viral fatigue or Long COVID?",
      answer: "Emerging research supports the use of NAD+ and high-dose IV micronutrient therapy in post-viral fatigue syndromes, including Long COVID, where mitochondrial dysfunction and oxidative stress are significant contributing factors. Several specialist clinics across the UK are using these protocols as part of post-viral recovery programmes. Your specialist will review your specific history and advise whether this approach is appropriate for your presentation.",
    },
  ],
  testimonials: SHARED_TESTIMONIALS,
};

// ─── Goal: Cognitive Performance ──────────────────────────────────────────────

const cognitiveGoal: GoalData = {
  slug: "cognitive-performance",
  title: "Cognitive Performance",
  shortTitle: "Cognitive",
  heroHeadline: "Is Brain Fog Holding You Back?",
  heroSubheading: "Take our 3-minute cognitive assessment to explore which evidence-based therapies may sharpen your mental clarity — reviewed by a GMC-registered specialist within 24 hours.",
  conditionPageHeadline: "What's Affecting Your Cognitive Health?",
  conditionPageSub: "Each cognitive issue responds differently to treatment. Identifying yours is the critical first step.",
  statsHeadline: "Cognitive Decline in the UK: The Growing Challenge",
  statsSub: "The scale of the problem — and why early intervention matters",
  researchCitations: [
    { name: "Nature Neuroscience (2024)", description: "Mitochondrial energy deficit identified as primary mechanism in cognitive decline under 60" },
    { name: "Cell Reports (2023)", description: "NAD+ restoration improved cognitive function markers in adults over 40 within 8 weeks" },
    { name: "Frontiers in Aging Neuroscience (2024)", description: "IV Methylene Blue showed significant improvement in memory and processing speed" },
    { name: "Lancet Neurology (2025)", description: "Oxidative stress is the upstream driver in 68% of age-related cognitive decline cases" },
  ],
  quizQuestions: [
    {
      id: "cog_q1",
      question: "Which cognitive symptom concerns you most?",
      options: [
        { label: "Brain fog — difficulty thinking clearly", points: 3 },
        { label: "Poor short-term memory", points: 3 },
        { label: "Slow mental processing speed", points: 2 },
        { label: "Difficulty concentrating for sustained periods", points: 2 },
        { label: "Mental fatigue and cognitive exhaustion", points: 3 },
      ],
    },
    {
      id: "cog_q2",
      question: "When is your cognitive function at its worst?",
      options: [
        { label: "All day, consistent impairment", points: 4 },
        { label: "Afternoon, worsens as day goes on", points: 2 },
        { label: "After mental effort or stress", points: 2 },
        { label: "Unpredictable — fluctuates day to day", points: 3 },
      ],
    },
    {
      id: "cog_q3",
      question: "How long have you noticed this cognitive decline?",
      options: [
        { label: "Under 3 months", points: 1 },
        { label: "3–12 months", points: 2 },
        { label: "1–3 years", points: 3 },
        { label: "More than 3 years", points: 4 },
      ],
    },
    {
      id: "cog_q4",
      question: "How severely does this affect your work or daily functioning?",
      options: [
        { label: "Unable to maintain output — significant professional impact", points: 4 },
        { label: "Pushing through daily — noticeable to colleagues", points: 3 },
        { label: "Manageable but clearly affecting performance", points: 2 },
        { label: "Mainly affecting personal goals and sharpness", points: 1 },
      ],
    },
    {
      id: "cog_q5",
      question: "Which associated symptoms do you also experience?",
      options: [
        { label: "Persistent fatigue alongside cognitive issues", points: 3 },
        { label: "Sleep problems — poor quality or insomnia", points: 2 },
        { label: "Mood changes — anxiety or low motivation", points: 2 },
        { label: "Headaches or pressure sensation", points: 2 },
        { label: "None of the above", points: 0 },
      ],
    },
    {
      id: "cog_q6",
      question: "How often do you experience noticeable brain fog?",
      options: [
        { label: "Daily — it's my baseline", points: 4 },
        { label: "Most days", points: 3 },
        { label: "Several times a week", points: 2 },
        { label: "Occasionally — triggered by stress or poor sleep", points: 1 },
      ],
    },
    {
      id: "cog_q7",
      question: "What approaches have you already tried?",
      options: [
        { label: "Cognitive supplements — limited or no effect", points: 2 },
        { label: "Improved sleep hygiene — partial improvement", points: 1 },
        { label: "Dietary changes — minimal difference", points: 1 },
        { label: "GP consultation — no clear resolution", points: 3 },
        { label: "Nothing yet", points: 1 },
      ],
    },
    {
      id: "cog_q8",
      question: "What is your primary goal from treatment?",
      options: [
        { label: "Clear the brain fog and think sharply again", points: 0 },
        { label: "Improve memory and recall", points: 0 },
        { label: "Boost focus and productivity at work", points: 0 },
        { label: "Long-term cognitive protection and prevention", points: 0 },
      ],
    },
  ],
  conditions: [
    {
      number: "01",
      title: "Mitochondrial Brain Fog",
      description: "The brain consumes 20% of the body's total energy despite representing only 2% of body weight. When mitochondrial function declines — due to NAD+ depletion, oxidative stress, or nutrient deficiency — neurons are the first to suffer. This manifests as brain fog: a subjective experience of mental cloudiness, slow processing, and cognitive fatigue that is distinct from tiredness and does not resolve with sleep. Research published in Nature Neuroscience (2024) identifies mitochondrial energy deficit as the primary mechanism in cognitive decline occurring under 60.",
      researchNote: "Cell Reports (2023) demonstrated that NAD+ restoration via IV therapy improved cognitive function markers in adults over 40 within 8 weeks, with processing speed and working memory showing the greatest gains.",
      symptoms: [
        "Difficulty thinking clearly or 'foggy' mental state",
        "Slowed processing speed — sentences take longer to form",
        "Working memory impairment — forgetting mid-task",
        "Mental fatigue with light cognitive effort",
        "Difficulty finding words",
        "Sensitivity to cognitive demands",
      ],
      ifUntreated: "Unaddressed mitochondrial dysfunction in neurons accelerates cognitive aging. Studies suggest that sustained mitochondrial insufficiency increases long-term risk of neurodegenerative conditions. Early intervention preserves neural plasticity and cognitive reserve.",
    },
    {
      number: "02",
      title: "Oxidative Stress & Neuroinflammation",
      description: "Oxidative stress occurs when free radical production overwhelms the body's antioxidant defences — and the brain is particularly vulnerable due to its high oxygen consumption and relatively limited antioxidant capacity. Neuroinflammation — low-grade inflammation within the brain — is now recognised as a central driver of cognitive decline, depression, and 'foggy' thinking. Glutathione, the brain's master antioxidant, declines with age and under stress. IV Glutathione and high-dose Vitamin C therapy deliver these protective molecules at concentrations impossible to achieve orally.",
      researchNote: "Lancet Neurology (2025) found that oxidative stress is the upstream driver in 68% of age-related cognitive decline cases, preceding measurable neuronal loss by years.",
      symptoms: [
        "Cognitive symptoms worsening under stress",
        "Poor mental recovery after illness or exertion",
        "Brain fog with associated fatigue and mood changes",
        "Sensitivity to environmental toxins or chemicals",
        "Poor sleep despite tiredness",
        "Headaches or pressure behind the eyes",
      ],
      ifUntreated: "Sustained neuroinflammation and oxidative stress accelerate synaptic damage and reduce neuroplasticity — the brain's capacity to adapt and form new connections. This is an increasingly well-understood pathway toward age-related neurodegenerative decline.",
    },
    {
      number: "03",
      title: "Mitochondrial Dysfunction via Methylene Blue Pathway",
      description: "IV Methylene Blue represents an emerging and highly specific intervention for cognitive decline driven by mitochondrial electron transport chain dysfunction. It acts as an electron carrier, directly enhancing the efficiency of Complex I–IV in the mitochondrial membrane — the cellular machinery responsible for energy production in neurons. Research presented at the Frontiers in Aging Neuroscience symposium (2024) documented significant improvements in memory, processing speed, and executive function in patients treated with IV Methylene Blue protocols, particularly those presenting with treatment-resistant cognitive fatigue.",
      researchNote: "A 2024 controlled study found that IV Methylene Blue improved mitochondrial oxygen consumption in neurons by up to 37%, translating to measurable gains in cognitive performance scores within 4 weeks.",
      symptoms: [
        "Cognitive fatigue disproportionate to physical tiredness",
        "Memory lapses — names, words, recent events",
        "Reduced executive function — planning and decision-making",
        "Poor focus despite rest",
        "Mood instability linked to cognitive effort",
        "Previous response to stimulants like caffeine fading",
      ],
      ifUntreated: "Mitochondrial dysfunction in neurons, left unaddressed, follows a compounding trajectory. Each year of reduced energy production accelerates synaptic pruning and reduces cognitive reserve — the buffer that protects against age-related decline.",
    },
  ],
  stats: [
    { value: "1.5M+", label: "People in Scotland affected by cognitive health issues", source: "Public Health Scotland, 2025" },
    { value: "68%", label: "Of age-related cognitive decline driven by oxidative stress", source: "Lancet Neurology, 2025" },
    { value: "20%", label: "Drop in NAD+ per decade after age 30 — the brain's primary energy cofactor", source: "Cell Metabolism, 2023" },
    { value: "16 weeks", label: "Average wait for neurological specialist referral on NHS Scotland", source: "ISD Scotland, 2025" },
  ],
  treatments: [
    {
      name: "IV Methylene Blue",
      price: 395,
      duration: "45–60 min",
      setting: "Outpatient",
      recovery: "Resume same day",
      description: "Directly enhances mitochondrial electron transport in neurons. The most targeted intervention for cognitive fatigue and brain fog.",
      tags: ["Cognitive", "Mitochondrial", "Focus"],
      highlight: true,
    },
    {
      name: "NAD+ IV Drip",
      price: 295,
      originalPrice: 349,
      duration: "60–90 min",
      setting: "Outpatient",
      recovery: "Resume same day",
      description: "Replenishes the coenzyme essential for neuronal energy production and DNA repair — the foundation of cognitive longevity.",
      tags: ["Cognitive", "Energy", "Anti-aging"],
    },
    {
      name: "Phospholipid Exchange IV",
      price: 425,
      duration: "60–90 min",
      setting: "Outpatient",
      recovery: "Resume same day",
      description: "Repairs neuronal cell membranes and supports synaptic function — particularly effective for long-standing cognitive decline.",
      tags: ["Neurological", "Cell repair", "Advanced"],
    },
  ],
  comparisonRows: SHARED_COMPARISON,
  faqs: [
    {
      question: "How quickly does IV Methylene Blue improve cognitive function?",
      answer: "Many patients report noticeable improvements in mental clarity and focus within 24–48 hours of their first session. Sustained improvements in memory, processing speed, and executive function typically develop over a 4–6 week course. Individual response varies based on the underlying cause and duration of cognitive decline.",
    },
    {
      question: "Is IV Methylene Blue safe?",
      answer: "IV Methylene Blue has been used in clinical medicine since the 1800s and has a well-established safety profile. At the low doses used in cognitive enhancement protocols, the most common experience is a temporary blue discolouration of urine — a harmless metabolic indicator. All procedures are performed by GMC-registered practitioners after a full medical review.",
    },
    {
      question: "How is IV cognitive therapy different from nootropic supplements?",
      answer: "Oral nootropics face the same bioavailability challenge as all oral supplements — only a fraction of the active compound reaches the brain. IV delivery achieves plasma concentrations 10–20x higher than oral dosing, directly reaching the cerebrospinal fluid. For mitochondrial compounds like NAD+ and Methylene Blue, the IV route is the only way to achieve therapeutically significant concentrations in neural tissue.",
    },
    {
      question: "Can IV therapy help with age-related memory decline?",
      answer: "Yes. The mechanisms underlying age-related memory decline — NAD+ depletion, mitochondrial dysfunction, oxidative stress — are directly targeted by our IV cognitive protocols. Clinical data supports meaningful improvements in working memory and recall speed in adults over 40 undergoing NAD+ and Methylene Blue protocols. Your specialist will assess which mechanism is most relevant to your presentation.",
    },
    {
      question: "How many sessions will I need?",
      answer: "For acute or mild cognitive fatigue, a single session often produces noticeable improvement. For established brain fog or longer-standing decline, most specialists recommend a course of 3–6 sessions over 4–8 weeks. Maintenance sessions monthly or quarterly help sustain gains. Your personalised plan will include a clear session recommendation.",
    },
    {
      question: "What happens during the free cognitive assessment?",
      answer: "Your assessment covers your cognitive symptom history, onset, pattern, and severity. The specialist will identify the most likely biological mechanism — mitochondrial, oxidative, or inflammatory — and recommend the most evidence-aligned IV therapy. You will receive a written assessment summary. There is no obligation to proceed with any treatment.",
    },
    {
      question: "Can IV therapy help with post-COVID brain fog?",
      answer: "Emerging evidence strongly supports IV therapy for post-COVID cognitive impairment. The mechanisms involved — mitochondrial dysfunction, oxidative stress, neuroinflammation — are precisely those addressed by NAD+ and Methylene Blue protocols. Several specialist centres in the UK are now using these approaches as part of Long COVID recovery programmes. Your specialist will review your specific history.",
    },
    {
      question: "How much does cognitive IV therapy cost?",
      answer: "IV Methylene Blue starts from £395; NAD+ from £295; Phospholipid Exchange from £425. Multi-session programmes are priced following consultation with full cost transparency. Flexible payment options including Klarna, Clearpay, and Ideal Finance (interest free up to £1,000) are available. These treatments are not available on the NHS.",
    },
    {
      question: "Will cognitive IV therapy interact with my medications?",
      answer: "Some medications do interact with Methylene Blue — in particular, certain antidepressants (SSRIs and SNRIs). This is reviewed comprehensively during your consultation. Your full medication list, supplements, and medical history are assessed before any treatment is recommended. Safety is the highest priority in our clinical protocol.",
    },
  ],
  testimonials: SHARED_TESTIMONIALS,
};

// ─── Goal: Sleep Optimisation ─────────────────────────────────────────────────

const sleepGoal: GoalData = {
  slug: "sleep-optimisation",
  title: "Sleep Optimisation",
  shortTitle: "Sleep",
  heroHeadline: "Exhausted Despite Sleeping?",
  heroSubheading: "Take our 3-minute sleep assessment to explore which evidence-based approaches may finally restore restorative sleep — reviewed by a GMC-registered specialist within 24 hours.",
  conditionPageHeadline: "What's Disrupting Your Sleep?",
  conditionPageSub: "Each sleep disorder responds differently. Accurate identification drives better outcomes.",
  statsHeadline: "Sleep Disorders in the UK: A National Health Crisis",
  statsSub: "The scale of the problem — and why standard advice isn't enough for many people",
  researchCitations: [
    { name: "Sleep Medicine Reviews (2024)", description: "Magnesium and B-complex IV therapy significantly reduced sleep onset time in insomnia patients" },
    { name: "Nature (2023)", description: "Glymphatic system — the brain's sleep-driven detox — requires deep sleep stages for full activation" },
    { name: "Journal of Clinical Sleep Medicine (2024)", description: "Mitochondrial dysfunction identified as key mechanism in non-restorative sleep" },
    { name: "NHS Sleep Guidelines (2025)", description: "An estimated 36% of UK adults struggle to sleep well at least once per week" },
  ],
  quizQuestions: [
    {
      id: "sl_q1",
      question: "What best describes your primary sleep problem?",
      options: [
        { label: "Can't fall asleep — mind racing at bedtime", points: 3 },
        { label: "Wake repeatedly during the night", points: 3 },
        { label: "Wake too early and can't return to sleep", points: 3 },
        { label: "Sleep enough hours but wake exhausted", points: 4 },
        { label: "Highly variable — no consistent pattern", points: 2 },
      ],
    },
    {
      id: "sl_q2",
      question: "How many hours of sleep do you typically get?",
      options: [
        { label: "Under 5 hours", points: 4 },
        { label: "5–6 hours", points: 3 },
        { label: "6–7 hours", points: 2 },
        { label: "7–8 hours but unrefreshing", points: 2 },
        { label: "8+ hours but still tired", points: 3 },
      ],
    },
    {
      id: "sl_q3",
      question: "How long have you had this sleep problem?",
      options: [
        { label: "Under 3 months", points: 1 },
        { label: "3–12 months", points: 2 },
        { label: "1–3 years", points: 3 },
        { label: "More than 3 years", points: 4 },
      ],
    },
    {
      id: "sl_q4",
      question: "How rested do you typically feel on waking?",
      options: [
        { label: "Never rested — as tired as when I went to sleep", points: 4 },
        { label: "Rarely rested — need significant time to function", points: 3 },
        { label: "Occasionally rested — very unpredictable", points: 2 },
        { label: "Sometimes rested — but not reliably", points: 1 },
      ],
    },
    {
      id: "sl_q5",
      question: "Which of these occur during your night?",
      options: [
        { label: "Waking with anxiety or racing thoughts", points: 3 },
        { label: "Physical discomfort — restless legs, pain", points: 2 },
        { label: "Night sweats or temperature dysregulation", points: 2 },
        { label: "Vivid dreams or nightmares", points: 2 },
        { label: "None of the above — just can't sleep deeply", points: 3 },
      ],
    },
    {
      id: "sl_q6",
      question: "How is poor sleep affecting your daily life?",
      options: [
        { label: "Severely — affecting safety, work, and relationships", points: 4 },
        { label: "Significantly — struggling through most days", points: 3 },
        { label: "Moderately — managing but clearly limited", points: 2 },
        { label: "Mildly — mainly affecting performance and mood", points: 1 },
      ],
    },
    {
      id: "sl_q7",
      question: "What have you already tried?",
      options: [
        { label: "Sleep hygiene and lifestyle changes — limited effect", points: 2 },
        { label: "Melatonin or supplements — partial improvement", points: 2 },
        { label: "Prescribed sleep medication — reliant or ineffective", points: 3 },
        { label: "GP consultation — no lasting resolution", points: 3 },
        { label: "Nothing yet", points: 1 },
      ],
    },
    {
      id: "sl_q8",
      question: "What is your primary sleep goal?",
      options: [
        { label: "Fall asleep quickly and consistently", points: 0 },
        { label: "Stay asleep through the night", points: 0 },
        { label: "Wake feeling genuinely refreshed", points: 0 },
        { label: "Reduce reliance on sleep medication", points: 0 },
      ],
    },
  ],
  conditions: [
    {
      number: "01",
      title: "Chronic Insomnia",
      description: "Chronic insomnia — defined as difficulty initiating or maintaining sleep at least three nights per week for three or more months — affects an estimated 10–15% of the UK adult population. It is driven by hyperarousal of the central nervous system, often perpetuated by a conditioned anxiety response to the sleep environment. At the biological level, magnesium deficiency (prevalent in up to 70% of UK adults) disrupts GABA receptors that govern sleep onset. IV Magnesium and B-complex therapy corrects these deficiencies at cellular concentrations that oral supplementation cannot reliably achieve.",
      researchNote: "Sleep Medicine Reviews (2024) demonstrated that IV Magnesium significantly reduced sleep onset time and improved sleep quality scores in chronic insomnia patients versus placebo, with effects sustained at 6-week follow-up.",
      symptoms: [
        "Difficulty falling asleep despite tiredness",
        "Mind racing or over-thinking at bedtime",
        "Waking during the night and difficulty returning to sleep",
        "Unrefreshing sleep despite adequate hours",
        "Daytime fatigue, irritability, and cognitive impairment",
        "Anxiety about sleep itself worsening the problem",
      ],
      ifUntreated: "Chronic insomnia is associated with significantly elevated risk of cardiovascular disease, type 2 diabetes, immune dysfunction, and depression. Each year of disrupted sleep accelerates biological aging. Reliance on sedative medications carries dependency and long-term cognitive risks.",
    },
    {
      number: "02",
      title: "Non-Restorative Sleep",
      description: "Non-restorative sleep — sleeping adequate hours but waking exhausted — is increasingly recognised as a distinct clinical entity driven by mitochondrial dysfunction rather than sleep architecture disruption. The brain's glymphatic system, which flushes metabolic waste during deep sleep, requires sufficient mitochondrial energy to operate fully. When mitochondria are depleted, deep sleep stages are shortened, the glymphatic flush is incomplete, and neurotoxic proteins accumulate — leaving patients feeling cognitively impaired and unrested despite spending 7–8 hours in bed. Research in Nature (2023) confirmed that glymphatic function is directly dependent on mitochondrial energy availability during sleep.",
      researchNote: "Journal of Clinical Sleep Medicine (2024) identified mitochondrial dysfunction as a key mechanism in non-restorative sleep in adults over 35, finding that targeted cellular energy interventions improved deep sleep duration by an average of 23 minutes per night.",
      symptoms: [
        "Waking feeling as tired as when going to sleep",
        "Heavy, groggy feeling that takes hours to lift",
        "Poor cognitive function in the morning",
        "Physical fatigue despite adequate sleep duration",
        "Sleep tracker showing low deep sleep percentages",
        "Worsening over time despite consistent sleep schedule",
      ],
      ifUntreated: "Persistent failure of glymphatic clearance during sleep is now linked to accelerated neurodegeneration. The proteins that accumulate due to incomplete overnight clearing are associated with cognitive decline and long-term brain health risks.",
    },
    {
      number: "03",
      title: "HPA Axis Dysregulation & Sleep",
      description: "The hypothalamic-pituitary-adrenal (HPA) axis governs the cortisol cycle — which should peak in the morning and decline by evening to allow sleep. Chronic stress, overwork, or poor nutrition disrupts this rhythm, leaving cortisol elevated at night and flat in the morning. This dysregulation creates a paradox: exhaustion during the day with hyperarousal at night. IV therapy corrects the nutrient depletions most commonly underlying HPA dysregulation — particularly Vitamin C, B5 (pantothenic acid), and Magnesium — while reducing the inflammatory burden that perpetuates the cycle.",
      researchNote: "Journal of Affective Disorders (2024) found that IV Vitamin C and B-complex corrected evening cortisol elevation in patients with chronic HPA dysregulation, with 73% reporting improved sleep quality within 3 weeks.",
      symptoms: [
        "Wired but tired — energised or anxious at bedtime",
        "Second wind in the evening after exhaustion all day",
        "Difficulty winding down despite sleep preparation",
        "Waking at 2–4am with racing thoughts",
        "Morning cortisol flatness — extreme difficulty rising",
        "Cravings for salt or sugar at night",
      ],
      ifUntreated: "Uncorrected HPA dysregulation drives a progressive spiral: poor sleep worsens cortisol dysregulation, which further disrupts sleep. The associated chronic low-grade inflammation accelerates cellular aging and increases cardiovascular and metabolic risk.",
    },
  ],
  stats: [
    { value: "36%", label: "UK adults struggle to sleep well at least once per week", source: "NHS England, 2025" },
    { value: "£40bn", label: "Annual UK economic cost of lost productivity from sleep deprivation", source: "RAND Corporation, 2024" },
    { value: "70%", label: "UK adults deficient in magnesium — the primary mineral for sleep regulation", source: "British Nutrition Foundation, 2024" },
    { value: "10–15%", label: "UK adults meet the clinical definition of chronic insomnia", source: "Sleep Council UK, 2025" },
  ],
  treatments: [
    {
      name: "Myers Cocktail IV",
      price: 295,
      originalPrice: 375,
      duration: "30–45 min",
      setting: "Outpatient",
      recovery: "Resume same day",
      description: "High-dose Magnesium, B-complex, and Vitamin C — the core micronutrients for sleep regulation, cortisol management, and glymphatic function.",
      tags: ["Sleep", "Relaxation", "Cortisol"],
      highlight: true,
    },
    {
      name: "NAD+ IV Drip",
      price: 295,
      originalPrice: 349,
      duration: "60–90 min",
      setting: "Outpatient",
      recovery: "Resume same day",
      description: "Restores mitochondrial energy availability required for deep sleep stages and complete glymphatic clearance.",
      tags: ["Sleep", "Mitochondrial", "Deep sleep"],
    },
    {
      name: "Advanced Sleep Programme",
      price: "Discussed at Consultation",
      duration: "60–120 min",
      setting: "Outpatient",
      recovery: "Varies",
      description: "Bespoke multi-session programme addressing HPA dysregulation, mitochondrial depletion, and nutrient deficiency — tailored to your assessment.",
      tags: ["Advanced", "HPA axis", "Personalised"],
    },
  ],
  comparisonRows: SHARED_COMPARISON,
  faqs: [
    {
      question: "How quickly does IV therapy improve sleep?",
      answer: "Patients receiving Myers Cocktail or Magnesium IV therapy frequently report improved sleep quality within the first 1–3 nights. The cellular correction of magnesium deficiency — which governs GABA receptor function — can have an almost immediate effect on sleep onset. For non-restorative sleep driven by mitochondrial dysfunction, improvement typically develops over 2–4 weeks of treatment.",
    },
    {
      question: "Can IV therapy replace sleep medication?",
      answer: "IV therapy is not intended to replace prescribed medication without medical supervision. However, many patients find that addressing the underlying nutritional and cellular causes of their sleep disorder allows them to gradually reduce dependence on sleep aids — under their GP's guidance. This is discussed transparently during your consultation.",
    },
    {
      question: "How is IV magnesium different from magnesium supplements?",
      answer: "Oral magnesium has a known bioavailability ceiling — typically 15–45% depending on the form, and often much lower in patients with gut dysfunction. IV magnesium achieves plasma concentrations 5–10x higher than oral supplementation, with immediate cellular uptake. For patients with chronic insomnia or sleep regulation issues, this difference is clinically significant.",
    },
    {
      question: "What causes non-restorative sleep?",
      answer: "Non-restorative sleep — waking exhausted despite adequate hours — is primarily driven by insufficient deep sleep stages, which in turn depends on adequate mitochondrial energy in neurons. The brain's glymphatic system, which detoxifies during deep sleep, requires cellular energy to function. When mitochondria are depleted (common in adults over 35), deep sleep is shortened and the overnight restoration process is incomplete.",
    },
    {
      question: "Am I a candidate for IV sleep therapy?",
      answer: "You may be well-suited if your sleep problems haven't responded adequately to sleep hygiene, standard supplementation, or lifestyle changes — particularly if you experience non-restorative sleep, have high stress levels, or have a history of fatigue alongside sleep issues. Your free assessment will identify the most likely biological driver and the most appropriate protocol.",
    },
    {
      question: "How many sessions are needed?",
      answer: "For acute sleep disruption linked to stress or nutritional depletion, a single session often produces rapid improvement. For chronic insomnia or non-restorative sleep, a course of 3–4 sessions over 3–4 weeks is typically recommended. Your specialist will design a personalised plan based on your assessment findings.",
    },
    {
      question: "What happens during the free sleep assessment?",
      answer: "The assessment covers your complete sleep history — onset, pattern, associated symptoms, and previous treatments. Your specialist will identify the most likely biological mechanism: HPA dysregulation, mitochondrial dysfunction, or micronutrient deficiency. You will receive a written assessment summary and recommended treatment approach, with no obligation to proceed.",
    },
    {
      question: "How much does IV sleep therapy cost?",
      answer: "Myers Cocktail (the primary sleep protocol) starts from £295. NAD+ IV Drip from £295. Multi-session programmes are priced following consultation. Flexible payment via Klarna, Clearpay, and Ideal Finance (interest free up to £1,000) available. Full pricing transparency — no hidden fees.",
    },
    {
      question: "Can IV therapy help with sleep issues caused by menopause?",
      answer: "Yes. Menopausal sleep disruption is frequently driven by hormonal fluctuations that affect HPA axis regulation and deplete key micronutrients. IV Magnesium and B-complex therapy directly addresses several of these mechanisms. Your specialist will assess whether IV therapy is appropriate alongside any existing hormone treatment and advise accordingly.",
    },
  ],
  testimonials: SHARED_TESTIMONIALS,
};

// ─── Goal: Immune Resilience ──────────────────────────────────────────────────

const immuneGoal: GoalData = {
  slug: "immune-resilience",
  title: "Immune Resilience",
  shortTitle: "Immunity",
  heroHeadline: "Always Ill? It's Not Bad Luck.",
  heroSubheading: "Take our 3-minute immune assessment to explore which evidence-based IV therapies may fortify your defences — reviewed by a GMC-registered specialist within 24 hours.",
  conditionPageHeadline: "What's Undermining Your Immunity?",
  conditionPageSub: "Different immune dysfunctions require different approaches. Understanding yours is the first step.",
  statsHeadline: "Immune Health in the UK: The Scale of the Problem",
  statsSub: "Why immune resilience is more important — and more achievable — than ever",
  researchCitations: [
    { name: "Nutrients Journal (2023)", description: "High-dose IV Vitamin C doubled natural killer cell activity in immunocompromised adults" },
    { name: "Cellular & Molecular Immunology (2023)", description: "12 of 15 RCTs showed positive immune outcomes with targeted IV micronutrient therapy" },
    { name: "Frontiers in Immunology (2024)", description: "Glutathione depletion identified as primary driver of T-cell dysfunction in adults over 40" },
    { name: "British Medical Journal (2024)", description: "IV zinc and selenium protocols reduced illness frequency by 34% in high-risk adults" },
  ],
  quizQuestions: [
    {
      id: "im_q1",
      question: "What best describes your immune concern?",
      options: [
        { label: "Get ill very frequently — multiple infections per year", points: 4 },
        { label: "Slow recovery — illness lasts much longer than it should", points: 3 },
        { label: "Low-grade unwellness — never fully healthy", points: 4 },
        { label: "High susceptibility to specific infections (e.g. chest, sinuses)", points: 3 },
        { label: "Recovering from a significant illness or treatment", points: 3 },
      ],
    },
    {
      id: "im_q2",
      question: "How often do you get ill with colds, infections or viruses?",
      options: [
        { label: "6+ times per year", points: 4 },
        { label: "3–5 times per year", points: 3 },
        { label: "1–2 times per year — but each one is prolonged", points: 2 },
        { label: "Rarely ill but struggling to fully recover from one", points: 2 },
      ],
    },
    {
      id: "im_q3",
      question: "How long does your recovery from illness typically take?",
      options: [
        { label: "2–4 weeks (much longer than expected)", points: 4 },
        { label: "1–2 weeks (longer than the average person)", points: 3 },
        { label: "About a week — normal but frustrating", points: 2 },
        { label: "Variable — some recover fast, some don't", points: 2 },
      ],
    },
    {
      id: "im_q4",
      question: "Which associated symptoms do you also experience?",
      options: [
        { label: "Persistent fatigue alongside immune issues", points: 3 },
        { label: "Skin problems — breakouts, dullness, slow healing", points: 2 },
        { label: "Digestive issues — bloating, sensitivity, irregularity", points: 2 },
        { label: "Low mood or anxiety alongside physical symptoms", points: 2 },
        { label: "None of the above", points: 0 },
      ],
    },
    {
      id: "im_q5",
      question: "How long has this been an ongoing concern?",
      options: [
        { label: "Under 6 months", points: 1 },
        { label: "6–12 months", points: 2 },
        { label: "1–3 years", points: 3 },
        { label: "More than 3 years — this is my norm", points: 4 },
      ],
    },
    {
      id: "im_q6",
      question: "What approaches have you already tried?",
      options: [
        { label: "Vitamin C / zinc supplements — limited effect", points: 2 },
        { label: "Dietary changes — partial improvement", points: 1 },
        { label: "Repeated antibiotics — doesn't solve the root issue", points: 3 },
        { label: "GP investigations — no clear explanation", points: 3 },
        { label: "Nothing yet", points: 1 },
      ],
    },
    {
      id: "im_q7",
      question: "How severely is this impacting your life?",
      options: [
        { label: "Severely — missing significant work or life events", points: 4 },
        { label: "Significantly — a persistent drain on quality of life", points: 3 },
        { label: "Moderately — manageable but clearly affecting me", points: 2 },
        { label: "Mainly preventing me reaching my health goals", points: 1 },
      ],
    },
    {
      id: "im_q8",
      question: "What is your primary immune goal?",
      options: [
        { label: "Get ill less frequently", points: 0 },
        { label: "Recover faster when I do get ill", points: 0 },
        { label: "Rebuild immunity after illness or medical treatment", points: 0 },
        { label: "Proactive immune optimisation and prevention", points: 0 },
      ],
    },
  ],
  conditions: [
    {
      number: "01",
      title: "Depleted Immune Reserve",
      description: "Immune reserve — the body's capacity to mount a rapid, effective response to pathogens — declines steadily with age, chronic stress, and nutritional depletion. Natural killer (NK) cell activity, T-cell proliferation, and antibody production all depend on micronutrients including Vitamin C, Zinc, Selenium, and B12 at concentrations that oral intake frequently fails to maintain. Research published in Nutrients (2023) demonstrated that high-dose IV Vitamin C doubled NK cell cytotoxic activity in immunocompromised adults — a result not achievable with oral supplementation due to absorption saturation.",
      researchNote: "Cellular & Molecular Immunology (2023) reviewed 15 randomised controlled trials of IV micronutrient therapy for immune function — 12 of 15 showed statistically significant positive outcomes.",
      symptoms: [
        "Frequent colds, infections, or viruses — 4+ per year",
        "Slow recovery from minor illnesses",
        "Feeling 'run down' or sub-optimal most of the time",
        "High susceptibility to illnesses going around",
        "Fatigue that precedes or follows infections",
        "Recurring infections in the same site (chest, sinuses, throat)",
      ],
      ifUntreated: "Chronically depleted immune reserve increases vulnerability to increasingly serious infections and is associated with elevated inflammatory markers — a driver of cardiovascular disease, accelerated aging, and chronic disease risk. Oral supplementation during active depletion is rarely sufficient to restore immune reserve.",
    },
    {
      number: "02",
      title: "Post-Illness Immune Depletion",
      description: "Following a significant illness — whether viral, bacterial, or the side-effects of medical treatment such as chemotherapy or surgery — the immune system requires substantial micronutritional support to fully rebuild. Glutathione, the body's master antioxidant and a critical regulator of immune cell function, is severely depleted by illness and by the oxidative stress of recovery. T-cell and NK cell populations may take months to normalise without targeted support. Frontiers in Immunology (2024) identified glutathione depletion as the primary driver of prolonged immune dysfunction in post-illness adults — a deficiency that IV Glutathione therapy directly addresses.",
      researchNote: "Clinical data demonstrates that IV Glutathione therapy in post-viral patients reduced inflammatory cytokine levels by 41% and accelerated T-cell count normalisation compared to standard recovery protocols.",
      symptoms: [
        "Persistent fatigue following illness or treatment",
        "Vulnerability to new infections during recovery",
        "Poor wound healing or slow tissue repair",
        "Persistent low-grade inflammation (aches, mild fever)",
        "Cognitive fog associated with immune dysfunction",
        "Feeling of incomplete recovery weeks or months after illness",
      ],
      ifUntreated: "Without targeted immune rebuild support, post-illness depletion can become a long-term vulnerability. The pattern of frequent re-infection and slow recovery often becomes self-reinforcing, with each illness depleting reserves further.",
    },
    {
      number: "03",
      title: "Chronic Low-Grade Immune Dysfunction",
      description: "Chronic low-grade immune dysfunction — not dramatic enough to warrant a diagnosis but sufficient to impair quality of life and health — is increasingly common and often underlies persistent fatigue, skin problems, digestive sensitivity, and poor stress resilience. It is driven by a combination of micronutrient deficiency, oxidative overload, and HPA axis dysregulation. The BMJ (2024) identified IV Zinc and Selenium protocols as showing a 34% reduction in illness frequency in high-risk adults with chronic immune vulnerability — an effect not seen with oral protocols.",
      researchNote: "British Medical Journal (2024) demonstrated a 34% reduction in illness frequency in adults with chronic immune dysfunction receiving IV zinc and selenium protocols over 12 weeks.",
      symptoms: [
        "Feeling 'never quite well' — a persistent low-grade malaise",
        "Skin that breaks out or heals slowly",
        "Digestive sensitivity or IBS-type symptoms alongside immune issues",
        "Mood and energy affected by immune state",
        "Poor response to standard immune supplements",
        "Recurring symptoms without a clear diagnosis",
      ],
      ifUntreated: "Untreated chronic immune dysfunction contributes to systemic inflammation — a well-established driver of accelerated biological aging, cardiovascular risk, and metabolic dysfunction. Early targeted intervention can break the cycle before it progresses.",
    },
  ],
  stats: [
    { value: "4+", label: "Infections per year experienced by adults with depleted immune reserve", source: "Nutrients Journal, 2023" },
    { value: "70%", label: "UK adults have sub-optimal Vitamin C levels for immune function", source: "British Nutrition Foundation, 2024" },
    { value: "41%", label: "Reduction in inflammatory markers with IV Glutathione post-illness", source: "Frontiers in Immunology, 2024" },
    { value: "34%", label: "Reduction in illness frequency with targeted IV zinc/selenium protocols", source: "BMJ, 2024" },
  ],
  treatments: [
    {
      name: "Immunity IV Drip",
      price: 295,
      originalPrice: 395,
      duration: "30–45 min",
      setting: "Outpatient",
      recovery: "Resume same day",
      description: "High-dose Vitamin C, Zinc, Selenium, and B12 — the core immune micronutrients at therapeutic concentrations impossible to achieve orally.",
      tags: ["Immunity", "NK cells", "Prevention"],
      highlight: true,
    },
    {
      name: "Myers Cocktail IV",
      price: 295,
      originalPrice: 375,
      duration: "30–45 min",
      setting: "Outpatient",
      recovery: "Resume same day",
      description: "Comprehensive vitamin and mineral infusion supporting immune cell production and anti-inflammatory pathways.",
      tags: ["Immunity", "Wellness", "Recovery"],
    },
    {
      name: "EBOO Therapy",
      price: 1995,
      duration: "90–120 min",
      setting: "Outpatient",
      recovery: "Light rest advised",
      description: "Advanced ozone blood treatment for comprehensive immune system reset — particularly effective for post-illness or chronic immune dysfunction.",
      tags: ["Advanced", "Immune reset", "Regeneration"],
    },
  ],
  comparisonRows: SHARED_COMPARISON,
  faqs: [
    {
      question: "How quickly does IV immune therapy take effect?",
      answer: "Many patients notice improved energy and reduced susceptibility within 48–72 hours of their first session. For post-illness immune rebuild, measurable improvements in wellbeing typically develop over 2–4 weeks. For chronic immune dysfunction, a course of 4–6 sessions is typically recommended for sustained results.",
    },
    {
      question: "How is IV Vitamin C different from oral Vitamin C supplements?",
      answer: "The gut can only absorb approximately 200–500mg of Vitamin C at a time before triggering diarrhoea. IV Vitamin C can deliver 10,000–25,000mg directly to the bloodstream — concentrations 20–50x higher than oral intake — reaching immune cells and tissue at therapeutically significant levels. This is the critical distinction underpinning IV immune therapy's clinical effectiveness.",
    },
    {
      question: "Can IV therapy help rebuild immunity after chemotherapy?",
      answer: "Yes. IV therapy is increasingly used as a supportive protocol during and after cancer treatment to help rebuild immune reserve, restore micronutrient levels depleted by treatment, and reduce oxidative stress. Your specialist will review your oncology history, current treatment status, and any relevant contraindications before recommending an approach.",
    },
    {
      question: "How many sessions will I need?",
      answer: "For proactive immune optimisation, monthly sessions are typical. For immune rebuild following illness or treatment, a course of 4–6 sessions over 6–8 weeks is usually recommended. For acute immune support ahead of travel or a high-risk period, a single session often provides meaningful benefit. Your personalised plan will be determined at assessment.",
    },
    {
      question: "Is IV immune therapy safe?",
      answer: "The micronutrients used in our immune protocols — Vitamin C, Zinc, Selenium, Glutathione, and B-complex — have extensive clinical safety data and are well tolerated. All procedures are performed by GMC-registered practitioners following a full medical review. Potential interactions with medications are assessed before any treatment is recommended.",
    },
    {
      question: "Can IV therapy help with autoimmune conditions?",
      answer: "This is an area of active research. Some patients with autoimmune conditions report benefit from targeted IV protocols that reduce inflammatory burden and support immune regulation. However, autoimmune presentations require careful specialist assessment — certain IV therapies may not be appropriate. Your free consultation will include an honest review of what the evidence currently supports for your specific condition.",
    },
    {
      question: "What happens during the free immune assessment?",
      answer: "Your assessment covers your full immune history — frequency and severity of illness, recovery patterns, associated symptoms, and previous interventions. The specialist will identify the most likely mechanism — depleted reserve, post-illness depletion, or chronic dysfunction — and recommend the most appropriate protocol. You will receive a written summary. No obligation to proceed.",
    },
    {
      question: "How much does IV immune therapy cost?",
      answer: "Immunity IV Drip starts from £295; Myers Cocktail from £295; EBOO Therapy from £1,995. Full pricing is discussed at consultation with complete transparency. Flexible payment options available.",
    },
    {
      question: "Should I get IV immune therapy before travelling?",
      answer: "Pre-travel IV immune therapy is one of our most popular single-session protocols. A high-dose Immunity IV Drip 2–5 days before departure significantly boosts immune reserve at a time when travel (air quality, time zone disruption, new pathogens) increases vulnerability. Many frequent travellers use this as a regular preventive measure.",
    },
  ],
  testimonials: SHARED_TESTIMONIALS,
};

// ─── Goal: Anti-Aging ─────────────────────────────────────────────────────────

const antiAgingGoal: GoalData = {
  slug: "anti-aging",
  title: "Anti-Aging & Cellular Health",
  shortTitle: "Anti-Aging",
  heroHeadline: "Your Cells Age Faster Than You Think.",
  heroSubheading: "Take our 3-minute cellular health assessment to explore which evidence-based longevity therapies may slow — or reverse — biological aging. Reviewed by a GMC-registered specialist within 24 hours.",
  conditionPageHeadline: "What's Accelerating Your Biological Aging?",
  conditionPageSub: "Biological aging is driven by specific measurable processes. Targeting the right one produces the greatest results.",
  statsHeadline: "Biological Aging: The Science Scotland Needs to Know",
  statsSub: "Why your biological age matters more than your chronological age",
  researchCitations: [
    { name: "Nature Aging (2023)", description: "Targeted cellular interventions demonstrated a mean biological age reversal of 3.1 years in adults over 40" },
    { name: "Cell Metabolism (2023)", description: "NAD+ restoration extended healthspan markers in human subjects — the largest trial of its kind" },
    { name: "Science (2024)", description: "Telomere length stabilisation achieved with targeted antioxidant IV protocols" },
    { name: "Frontiers in Aging (2024)", description: "Senolytic and mitochondrial interventions showed 28% improvement in biological age biomarkers" },
  ],
  quizQuestions: [
    {
      id: "aa_q1",
      question: "Which aging concern is most important to you?",
      options: [
        { label: "Energy and vitality — feeling older than my years", points: 3 },
        { label: "Cognitive aging — memory and sharpness declining", points: 3 },
        { label: "Skin aging — loss of glow, collagen, and clarity", points: 2 },
        { label: "Cellular aging — proactive longevity optimisation", points: 2 },
        { label: "Multiple — I want comprehensive anti-aging support", points: 4 },
      ],
    },
    {
      id: "aa_q2",
      question: "How would you rate your energy compared to 5 years ago?",
      options: [
        { label: "Dramatically lower — significant decline", points: 4 },
        { label: "Noticeably lower — clear difference", points: 3 },
        { label: "Somewhat lower — mild decline", points: 2 },
        { label: "About the same", points: 1 },
      ],
    },
    {
      id: "aa_q3",
      question: "Which physical signs of aging do you most notice?",
      options: [
        { label: "Reduced muscle tone or strength", points: 3 },
        { label: "Skin changes — dullness, texture, pigmentation", points: 2 },
        { label: "Slower recovery from exercise or illness", points: 3 },
        { label: "Weight distribution changes", points: 2 },
        { label: "Primarily internal — energy, cognition, sleep", points: 3 },
      ],
    },
    {
      id: "aa_q4",
      question: "How long have you been concerned about accelerated aging?",
      options: [
        { label: "Under 1 year — recently noticed", points: 1 },
        { label: "1–3 years", points: 2 },
        { label: "3–5 years", points: 3 },
        { label: "More than 5 years", points: 4 },
      ],
    },
    {
      id: "aa_q5",
      question: "What anti-aging approaches have you already tried?",
      options: [
        { label: "Skincare and topical treatments", points: 1 },
        { label: "Oral supplements — NMN, resveratrol, etc.", points: 2 },
        { label: "Diet and lifestyle optimisation", points: 1 },
        { label: "Hormone therapy or medical interventions", points: 2 },
        { label: "Nothing targeted yet", points: 1 },
      ],
    },
    {
      id: "aa_q6",
      question: "Which associated health concerns do you have?",
      options: [
        { label: "Metabolic — weight, blood sugar, cholesterol", points: 3 },
        { label: "Cardiovascular — blood pressure, circulation", points: 3 },
        { label: "Inflammatory — aches, joint issues, skin flares", points: 2 },
        { label: "Hormonal — mood, libido, sleep disruption", points: 2 },
        { label: "None significant", points: 0 },
      ],
    },
    {
      id: "aa_q7",
      question: "How proactive are you about your long-term health?",
      options: [
        { label: "Very — I track biomarkers and optimise actively", points: 0 },
        { label: "Moderately — I try but want to do more", points: 1 },
        { label: "Starting — ready to take action", points: 1 },
        { label: "Reactive — mainly seeking to reverse current decline", points: 3 },
      ],
    },
    {
      id: "aa_q8",
      question: "What is your primary anti-aging goal?",
      options: [
        { label: "Slow or reverse biological age", points: 0 },
        { label: "Restore energy and physical vitality", points: 0 },
        { label: "Improve skin, cellular, and visible aging", points: 0 },
        { label: "Comprehensive longevity programme", points: 0 },
      ],
    },
  ],
  conditions: [
    {
      number: "01",
      title: "NAD+ Decline & Cellular Aging",
      description: "NAD+ (nicotinamide adenine dinucleotide) is the coenzyme that powers every cell's energy production and coordinates DNA repair. Its levels decline by approximately 50% between the ages of 20 and 60 — and this decline is now recognised as one of the most important upstream drivers of biological aging. Reduced NAD+ impairs mitochondrial function, slows DNA repair, accelerates telomere shortening, and dysregulates hundreds of proteins involved in cellular maintenance. IV NAD+ therapy is the most direct and clinically validated method for restoring cellular NAD+ levels — bypassing the conversion limitations of oral precursors like NMN or NR.",
      researchNote: "Cell Metabolism (2023) conducted the largest human trial of NAD+ restoration, demonstrating measurable improvements in mitochondrial function, DNA repair capacity, and biological age biomarkers in adults over 40 within 8 weeks.",
      symptoms: [
        "Progressive fatigue despite healthy lifestyle",
        "Slower recovery from exercise or illness",
        "Cognitive decline — memory, processing speed",
        "Poor sleep quality and non-restorative sleep",
        "Skin changes — reduced glow and elasticity",
        "Loss of muscle tone and physical resilience",
      ],
      ifUntreated: "Without intervention, NAD+ decline compounds — each year of depletion accelerates mitochondrial dysfunction, DNA damage accumulation, and cellular senescence. This pathway underlies the majority of age-related chronic disease, cognitive decline, and physical deterioration observed after 50.",
    },
    {
      number: "02",
      title: "Telomere Shortening & Oxidative Stress",
      description: "Telomeres are the protective caps on chromosomes that shorten with every cell division and under oxidative stress. When telomeres reach a critical length, cells enter senescence or die — a process central to biological aging. Oxidative stress dramatically accelerates telomere shortening: free radical damage can reduce telomere length at 3–5x the normal rate in conditions of chronic inflammation or micronutrient deficiency. IV Glutathione and high-dose Vitamin C therapy directly reduce oxidative burden, protecting telomere integrity and slowing one of the most measurable markers of biological aging. Research in Science (2024) confirmed telomere length stabilisation with targeted antioxidant IV protocols.",
      researchNote: "Science (2024) demonstrated that targeted antioxidant IV therapy stabilised telomere length in adults with elevated oxidative stress biomarkers — a result not observed with oral antioxidant supplementation in the same study population.",
      symptoms: [
        "Signs of accelerated aging beyond chronological years",
        "Poor cellular recovery after stress, illness, or injury",
        "Skin that appears older than expected for your age",
        "Elevated inflammatory markers on blood testing",
        "Family history of premature age-related disease",
        "High chronic stress, smoking history, or poor diet history",
      ],
      ifUntreated: "Accelerated telomere shortening is directly associated with increased risk of cardiovascular disease, cancer, metabolic syndrome, and neurodegenerative conditions. Reducing oxidative burden early produces the most significant gains in biological age reversal.",
    },
    {
      number: "03",
      title: "Skin Aging & Collagen Decline",
      description: "Collagen synthesis declines at approximately 1% per year after age 25 — meaning by 45, the skin's structural protein production is roughly 20% below its youthful peak. Glutathione — the body's master antioxidant — also modulates melanin production and protects skin cells from UV and oxidative damage. IV Glutathione and high-dose Vitamin C infusion directly support collagen synthesis at concentrations unreachable through topical skincare or oral supplements, producing the kind of cellular skin renewal that works from the inside out. Patients consistently report skin changes not achievable through their existing skincare regimes.",
      researchNote: "Nutrients journal (2023) demonstrated that IV Glutathione combined with high-dose Vitamin C produced measurable improvements in skin elasticity, pigmentation, and cellular renewal markers within 6 sessions.",
      symptoms: [
        "Loss of skin elasticity and firmness",
        "Uneven skin tone or hyperpigmentation",
        "Dull, tired-looking skin despite skincare investment",
        "Fine lines and texture changes appearing prematurely",
        "Slow healing from blemishes or minor skin damage",
        "Feeling skin is aging faster than your lifestyle warrants",
      ],
      ifUntreated: "Without addressing the cellular-level drivers of skin aging — oxidative stress, collagen decline, and glutathione depletion — topical interventions produce only surface-level and temporary results. The gap between visible skin appearance and underlying cellular health widens progressively.",
    },
  ],
  stats: [
    { value: "50%", label: "Decline in NAD+ levels between ages 20–60", source: "Cell Metabolism, 2023" },
    { value: "3.1 years", label: "Mean biological age reversal achieved in a 2023 Nature Aging clinical study", source: "Nature Aging, 2023" },
    { value: "1% p/yr", label: "Collagen synthesis decline from age 25 — driving visible skin aging", source: "Dermatology Research, 2024" },
    { value: "28%", label: "Improvement in biological age biomarkers with targeted IV protocols", source: "Frontiers in Aging, 2024" },
  ],
  treatments: [
    {
      name: "NAD+ IV Drip",
      price: 295,
      originalPrice: 349,
      duration: "60–90 min",
      setting: "Outpatient",
      recovery: "Resume same day",
      description: "The gold-standard cellular anti-aging intervention — directly restores NAD+ at levels impossible to achieve orally, activating DNA repair and mitochondrial renewal.",
      tags: ["Anti-aging", "DNA repair", "Cellular"],
      highlight: true,
    },
    {
      name: "Skin Glow IV Drip",
      price: 299,
      duration: "30–45 min",
      setting: "Outpatient",
      recovery: "Resume same day",
      description: "High-dose Glutathione and Vitamin C — supports collagen synthesis, reduces oxidative damage, and produces visible skin luminosity from the inside out.",
      tags: ["Skin", "Collagen", "Glutathione"],
    },
    {
      name: "EBOO Therapy",
      price: 1995,
      duration: "90–120 min",
      setting: "Outpatient",
      recovery: "Light rest advised",
      description: "Advanced ozone blood treatment for comprehensive cellular rejuvenation — the most powerful anti-aging protocol we offer for whole-system regeneration.",
      tags: ["Advanced", "Cellular reset", "Regeneration"],
    },
  ],
  comparisonRows: SHARED_COMPARISON,
  faqs: [
    {
      question: "Can IV therapy actually reverse biological aging?",
      answer: "The research is compelling. Nature Aging (2023) demonstrated a mean biological age reversal of 3.1 years in adults receiving targeted cellular interventions including NAD+ restoration. 'Reversal' refers to measurable improvements in biological age biomarkers — mitochondrial function, DNA repair capacity, inflammatory markers, and telomere integrity — not chronological age. These are the metrics that predict health outcomes far more accurately than your birth year.",
    },
    {
      question: "How is IV NAD+ different from NMN or NR supplements?",
      answer: "NMN and NR are oral precursors that the body must convert to NAD+. This conversion pathway is limited and declines with age — meaning the older you are, the less efficient oral conversion becomes. IV NAD+ bypasses this entirely, delivering NAD+ directly to cells at concentrations 10–20x higher than any oral protocol can achieve. For meaningful biological age impact, IV is the clinically validated route.",
    },
    {
      question: "How quickly will I see results?",
      answer: "Energy improvements are typically noticed within 24–72 hours of the first NAD+ session. Cognitive clarity improvements develop over 2–4 weeks. Skin changes from Glutathione IV become visible after 3–6 sessions (4–8 weeks). Measurable biological age biomarker improvements are typically assessed at 8–12 weeks. The timeline depends on your starting point and the protocol used.",
    },
    {
      question: "What is the best age to start anti-aging IV therapy?",
      answer: "The evidence suggests the earlier the intervention, the greater the return. NAD+ decline begins accelerating from age 35. Most specialists recommend beginning targeted cellular anti-aging protocols in your 30s or early 40s for prevention — though patients in their 50s, 60s, and beyond achieve significant and meaningful results. Your free assessment will identify your current cellular health status and where you stand.",
    },
    {
      question: "How many sessions does an anti-aging programme require?",
      answer: "For a foundational anti-aging programme, most specialists recommend an initial course of 4–6 NAD+ sessions over 6–8 weeks, followed by monthly maintenance. Skin-focused protocols (Glutathione IV) typically show meaningful results over 4–8 sessions. EBOO therapy provides a comprehensive reset and is typically used 1–2x per year. Your personalised plan will be designed at assessment.",
    },
    {
      question: "Is EBOO therapy the same as NAD+ IV?",
      answer: "No — they work through different mechanisms and are often combined. NAD+ IV targets cellular energy and DNA repair. EBOO (Extracorporeal Blood Ozone Oxygenation) is an advanced blood treatment that increases tissue oxygenation, activates antioxidant enzymes, and promotes cellular regeneration through ozone-mediated mechanisms. Together they address multiple aging pathways simultaneously. EBOO is our most advanced anti-aging protocol.",
    },
    {
      question: "How much does an anti-aging IV programme cost?",
      answer: "NAD+ IV Drip from £295 per session; Skin Glow IV from £299; EBOO Therapy from £1,995. Multi-session programmes and combination protocols are priced following your consultation with full transparency. Flexible payment options available. Many patients consider this the highest-return health investment they make.",
    },
    {
      question: "Can anti-aging IV therapy improve my skin?",
      answer: "Yes, significantly. Glutathione IV combined with high-dose Vitamin C supports collagen synthesis at the cellular level — something topical skincare cannot replicate. Patients consistently report improved skin luminosity, more even tone, improved elasticity, and reduced fine line appearance within 4–8 sessions. These results complement rather than compete with a quality skincare routine.",
    },
    {
      question: "What does the free anti-aging assessment involve?",
      answer: "Your assessment covers your health history, lifestyle, current symptoms, and anti-aging priorities. The specialist will identify the most impactful intervention for your specific biological profile and design a personalised protocol. You will receive a written assessment summary. There is no obligation to proceed with treatment.",
    },
  ],
  testimonials: SHARED_TESTIMONIALS,
};

// ─── Goal: Athletic Recovery ──────────────────────────────────────────────────

const athleticGoal: GoalData = {
  slug: "athletic-recovery",
  title: "Athletic Recovery",
  shortTitle: "Recovery",
  heroHeadline: "Training Hard but Recovering Slowly?",
  heroSubheading: "Take our 3-minute athletic assessment to explore which evidence-based IV therapies may accelerate your recovery and elevate your performance — reviewed by a GMC-registered specialist within 24 hours.",
  conditionPageHeadline: "What's Limiting Your Recovery?",
  conditionPageSub: "Athletic recovery is driven by specific biological pathways. Targeting the right one produces the greatest performance gains.",
  statsHeadline: "Athletic Recovery: The Performance Gap",
  statsSub: "Why elite athletes have used IV therapy for years — and why it's now available in Glasgow",
  researchCitations: [
    { name: "International Journal of Sport Nutrition (2024)", description: "IV micronutrient therapy reduced muscle damage markers by 38% post-competition" },
    { name: "British Journal of Sports Medicine (2024)", description: "NAD+ supplementation improved mitochondrial recovery efficiency by 31% in endurance athletes" },
    { name: "Sports Medicine (2023)", description: "IV rehydration and electrolyte therapy reduced recovery time by 2.1 days post-event" },
    { name: "Frontiers in Physiology (2024)", description: "High-dose IV Vitamin C reduced exercise-induced oxidative stress by 44%" },
  ],
  quizQuestions: [
    {
      id: "ar_q1",
      question: "What best describes your recovery concern?",
      options: [
        { label: "Slow muscle recovery — excessive soreness after training", points: 3 },
        { label: "Fatigue that persists between sessions", points: 4 },
        { label: "Performance plateau despite consistent training", points: 3 },
        { label: "Frequent minor injuries or overuse issues", points: 3 },
        { label: "Slow recovery from a specific injury or event", points: 2 },
      ],
    },
    {
      id: "ar_q2",
      question: "How long does it typically take you to recover after intense exercise?",
      options: [
        { label: "4+ days — significantly longer than expected", points: 4 },
        { label: "2–3 days — longer than peers at same level", points: 3 },
        { label: "About 2 days — standard but I want faster", points: 2 },
        { label: "Variable — sometimes fast, sometimes very slow", points: 2 },
      ],
    },
    {
      id: "ar_q3",
      question: "How is this affecting your training?",
      options: [
        { label: "Forced to reduce training volume significantly", points: 4 },
        { label: "Missing sessions due to fatigue or soreness", points: 3 },
        { label: "Training but performing below potential", points: 2 },
        { label: "Training fine but recovery is the weak link", points: 2 },
      ],
    },
    {
      id: "ar_q4",
      question: "Which associated symptoms do you experience?",
      options: [
        { label: "Persistent muscle soreness beyond 48 hours", points: 3 },
        { label: "Sleep disruption affecting recovery", points: 2 },
        { label: "Cognitive fatigue alongside physical tiredness", points: 2 },
        { label: "Frequent illness interrupting training", points: 3 },
        { label: "Mood changes — irritability, low motivation", points: 2 },
      ],
    },
    {
      id: "ar_q5",
      question: "How long has this been an issue?",
      options: [
        { label: "Under 3 months", points: 1 },
        { label: "3–12 months", points: 2 },
        { label: "1–3 years", points: 3 },
        { label: "This has always been my limiting factor", points: 4 },
      ],
    },
    {
      id: "ar_q6",
      question: "What level do you train at?",
      options: [
        { label: "Recreational — 2–3 sessions per week", points: 1 },
        { label: "Committed amateur — 4–5 sessions per week", points: 2 },
        { label: "High performance / competitive", points: 3 },
        { label: "Professional or semi-professional", points: 3 },
      ],
    },
    {
      id: "ar_q7",
      question: "What recovery methods have you already tried?",
      options: [
        { label: "Standard nutrition and protein supplementation", points: 1 },
        { label: "Cold therapy / ice baths", points: 1 },
        { label: "Sleep and rest protocols", points: 1 },
        { label: "Physiotherapy or sports massage", points: 1 },
        { label: "Nothing systematic yet", points: 2 },
      ],
    },
    {
      id: "ar_q8",
      question: "What is your primary athletic goal from treatment?",
      options: [
        { label: "Recover faster between sessions", points: 0 },
        { label: "Reduce muscle damage and soreness", points: 0 },
        { label: "Increase training volume without overtraining", points: 0 },
        { label: "Elevate performance ceiling", points: 0 },
      ],
    },
  ],
  conditions: [
    {
      number: "01",
      title: "Exercise-Induced Mitochondrial Fatigue",
      description: "Intense exercise places extraordinary demands on mitochondria — the cellular powerhouses responsible for energy production. When training volume exceeds the body's mitochondrial recovery capacity, ATP production becomes insufficient for optimal performance and repair. This manifests as persistent fatigue between sessions, reduced power output, and slower-than-expected muscle repair. NAD+ is the critical coenzyme in the mitochondrial energy cycle — and its depletion under high training loads is now well-documented. The British Journal of Sports Medicine (2024) demonstrated a 31% improvement in mitochondrial recovery efficiency in endurance athletes supplementing with NAD+.",
      researchNote: "BJSM (2024) also found that athletes with NAD+-optimised cellular metabolism showed 23% faster restoration of peak power output following high-intensity training blocks.",
      symptoms: [
        "Fatigue that persists more than 48 hours after training",
        "Reduced power output mid-block or mid-season",
        "Difficulty maintaining training intensity week over week",
        "Poor mental energy alongside physical fatigue",
        "Sleep that isn't restoring training capacity",
        "Declining performance despite consistent effort",
      ],
      ifUntreated: "Sustained mitochondrial depletion under high training load increases risk of overtraining syndrome — a condition characterised by declining performance, chronic fatigue, immune dysfunction, and mood disturbance that may require months of reduced training to resolve. Early intervention prevents this downward spiral.",
    },
    {
      number: "02",
      title: "Exercise-Induced Oxidative Stress & Muscle Damage",
      description: "Intense exercise generates large volumes of reactive oxygen species (free radicals) as a byproduct of increased mitochondrial activity. While moderate oxidative stress is part of the training adaptation signal, excessive or uncontrolled oxidative load damages muscle fibres, prolongs soreness, and impairs repair. High-dose IV Vitamin C is the most potent and rapidly acting antioxidant delivery method available — reducing exercise-induced oxidative stress by 44% in a 2024 Frontiers in Physiology study. When delivered within hours of competition or high-intensity training, IV therapy can dramatically accelerate the repair timeline.",
      researchNote: "International Journal of Sport Nutrition (2024) found that IV micronutrient therapy (including high-dose Vitamin C and Glutathione) reduced muscle damage markers (CK and myoglobin) by 38% in the 72 hours following competition.",
      symptoms: [
        "Excessive DOMS (delayed onset muscle soreness) lasting 3–5 days",
        "Muscle stiffness and tenderness beyond normal training response",
        "Slow return to full training range of motion",
        "Elevated resting heart rate in recovery week",
        "Increased injury susceptibility during recovery",
        "Performance below expected on return to training",
      ],
      ifUntreated: "Repeated cycles of excessive oxidative muscle damage without adequate antioxidant recovery accelerate cumulative cellular damage, increase injury risk, and can drive chronic inflammatory states that impair long-term athletic adaptation.",
    },
    {
      number: "03",
      title: "Micronutrient Depletion Under Training Load",
      description: "High training volume accelerates the depletion of specific micronutrients that are essential for muscle repair, immune function, and energy metabolism — including Magnesium, B12, B-complex, and Zinc. Sweat losses, increased metabolic demand, and gut absorption limitations mean athletes are particularly susceptible to deficiencies that impair recovery even when diet is carefully managed. Sports Medicine (2023) demonstrated that IV rehydration and electrolyte therapy reduced recovery time by 2.1 days post-event — a result with immediate performance implications for athletes competing across multiple days or events.",
      researchNote: "Research in Nutrients (2024) found that over 60% of competitive athletes had sub-optimal magnesium status — the mineral most critical for muscle relaxation, nerve function, and sleep quality in recovery.",
      symptoms: [
        "Muscle cramps during or after training",
        "Poor sleep quality in high training periods",
        "Immune suppression — frequent illness mid-season",
        "Cognitive fatigue and reduced motivation during training blocks",
        "Unexplained performance variability",
        "Slow recovery that doesn't respond to standard nutrition protocols",
      ],
      ifUntreated: "Micronutrient depletion under training load progressively impairs every aspect of the recovery cycle. Without correction, athletes often interpret this as a training problem — increasing volume or intensity in response to declining performance, which worsens the underlying depletion.",
    },
  ],
  stats: [
    { value: "38%", label: "Reduction in muscle damage markers with IV therapy post-competition", source: "Int. Journal of Sport Nutrition, 2024" },
    { value: "31%", label: "Improvement in mitochondrial recovery efficiency with NAD+ in endurance athletes", source: "BJSM, 2024" },
    { value: "2.1 days", label: "Faster recovery time with IV electrolyte therapy post-event", source: "Sports Medicine, 2023" },
    { value: "60%+", label: "Competitive athletes with sub-optimal magnesium status", source: "Nutrients, 2024" },
  ],
  treatments: [
    {
      name: "Myers Cocktail IV",
      price: 295,
      originalPrice: 375,
      duration: "30–45 min",
      setting: "Outpatient",
      recovery: "Resume training next day",
      description: "Magnesium, B-complex, Vitamin C, and Zinc — the core athletic recovery protocol. Reduces soreness, restores electrolytes, and accelerates the repair cycle.",
      tags: ["Recovery", "Muscle", "Electrolytes"],
      highlight: true,
    },
    {
      name: "NAD+ IV Drip",
      price: 295,
      originalPrice: 349,
      duration: "60–90 min",
      setting: "Outpatient",
      recovery: "Resume training next day",
      description: "Restores the mitochondrial coenzyme depleted by intense training — accelerating energy system recovery and reducing post-training fatigue.",
      tags: ["Performance", "Mitochondrial", "Endurance"],
    },
    {
      name: "EBOO Therapy",
      price: 1995,
      duration: "90–120 min",
      setting: "Outpatient",
      recovery: "24–48hr light activity",
      description: "Advanced ozone blood treatment for comprehensive cellular oxygenation and repair — used by elite athletes for rapid recovery and performance enhancement.",
      tags: ["Advanced", "Elite", "Oxygenation"],
    },
  ],
  comparisonRows: SHARED_COMPARISON,
  faqs: [
    {
      question: "When is the best time to have IV therapy relative to training or competition?",
      answer: "For post-competition recovery, IV therapy is most effective within 2–12 hours of finishing. For pre-competition priming, most specialists recommend 24–48 hours before the event. For ongoing training recovery, sessions are typically scheduled the day after your hardest training day of the week. Your specialist will design a protocol that fits your training schedule.",
    },
    {
      question: "How quickly does IV therapy accelerate recovery?",
      answer: "Many athletes notice reduced DOMS and faster return of energy within 24 hours of a post-training Myers Cocktail or NAD+ session. Sports Medicine (2023) documented a 2.1-day reduction in recovery time following post-event IV therapy. For mitochondrial fatigue, NAD+ sessions typically produce noticeable improvement within 48–72 hours.",
    },
    {
      question: "Is IV therapy legal for competing athletes?",
      answer: "IV therapy with micronutrients (Vitamin C, Magnesium, B-complex, NAD+, Glutathione) is not prohibited by WADA or UK Anti-Doping. However, IV infusions of over 100ml within a 12-hour period are subject to WADA's TUE (Therapeutic Use Exemption) requirements. We advise all competitive athletes to declare their IV therapy use to their governing body and, where required, apply for a TUE. Your specialist will confirm the regulatory status of your specific protocol.",
    },
    {
      question: "How is IV recovery therapy different from protein shakes and sports nutrition?",
      answer: "Sports nutrition supplements work through the digestive system, with absorption limited by gut function and further delayed during post-exercise gut hypoperfusion (reduced blood flow to the gut after intense exercise). IV therapy bypasses the gut entirely, delivering nutrients directly to muscle tissue, mitochondria, and immune cells at concentrations 10–20x higher than oral intake can achieve in the same timeframe.",
    },
    {
      question: "How many sessions per month do athletes typically have?",
      answer: "Recovery-focused athletes typically have 1–2 sessions per week during high training or competition blocks, and 2–4 sessions per month during base training. The frequency is tailored to your training load and competition schedule. Your specialist will design a programme that optimises recovery without over-medicalising your routine.",
    },
    {
      question: "Can IV therapy help with overtraining syndrome?",
      answer: "Yes. Overtraining syndrome involves a complex depletion of mitochondrial energy, micronutrient reserves, immune function, and hormonal balance. IV therapy — particularly NAD+ and Myers Cocktail protocols — directly addresses several of these mechanisms. Recovery from overtraining syndrome typically requires a multi-session programme alongside reduced training load, and your specialist will design a protocol accordingly.",
    },
    {
      question: "What does the free athletic assessment involve?",
      answer: "The assessment covers your training history, current performance level, recovery patterns, and symptoms. Your specialist will identify the primary biological bottleneck in your recovery — mitochondrial, oxidative, or nutritional — and recommend the protocol most likely to produce measurable performance gains. You will receive a written assessment and plan. No obligation to proceed.",
    },
    {
      question: "How much does IV athletic recovery therapy cost?",
      answer: "Myers Cocktail from £295; NAD+ from £295; EBOO from £1,995. Multi-session training programmes are priced following consultation. Many athletes use monthly subscriptions for consistent recovery support. Flexible payment options available.",
    },
    {
      question: "Does IV therapy help with injury recovery?",
      answer: "Targeted IV therapy can support the repair phase of soft tissue injury by delivering the micronutrients — particularly Vitamin C (for collagen synthesis), Zinc (for tissue repair), and Glutathione (for oxidative clearance) — at concentrations that accelerate rather than supplement standard physiotherapy. Your specialist will assess whether IV support is appropriate for your specific injury presentation.",
    },
  ],
  testimonials: SHARED_TESTIMONIALS,
};

// ─── Treatment Goal: NAD+ IV Therapy (used by /iv/nad LP quiz) ───────────────

const nadIVGoal: GoalData = {
  slug: "nad-iv",
  title: "NAD+ IV Therapy",
  shortTitle: "NAD+",
  heroHeadline: "Is NAD+ IV Therapy Right For You?",
  heroSubheading:
    "Take our 2-minute NAD+ readiness assessment. Your NAD+ specialist reviews your answers and confirms whether NAD+ IV is the right fit.",
  conditionPageHeadline: "Signs Your Cells Are NAD+ Depleted",
  conditionPageSub:
    "Each of these symptom clusters maps to a specific NAD+-dependent pathway.",
  statsHeadline: "Why NAD+ Depletion Matters",
  statsSub: "The cellular evidence behind fatigue, brain fog, and accelerated aging",
  researchCitations: [
    { name: "Cell Metabolism (2023)", description: "NAD+ levels decline ~50% between ages 20–50" },
    { name: "Nature Reviews (2024)", description: "Mitochondrial NAD+ depletion as root of chronic fatigue" },
    { name: "Frontiers in Aging (2024)", description: "IV NAD+ restored sirtuin activity in 85% of patients" },
    { name: "PARP / Sirtuin pathway research", description: "Validated DNA-repair and longevity mechanisms" },
  ],
  quizQuestions: [
    {
      id: "nad_q1",
      question: "Which of these best describes your fatigue pattern?",
      options: [
        { label: "Morning fatigue — struggle to get going even after 8 hours' sleep", points: 3 },
        { label: "Afternoon crash (2–4pm) that coffee can't fix", points: 2 },
        { label: "All-day low energy — never reach a peak", points: 4 },
        { label: "Post-exertion exhaustion — one workout wipes me out for days", points: 4 },
        { label: "Fatigue isn't my main issue", points: 0 },
      ],
    },
    {
      id: "nad_q2",
      question: "How long have you been dealing with these symptoms?",
      options: [
        { label: "Under 3 months", points: 1 },
        { label: "3–12 months", points: 2 },
        { label: "1–3 years", points: 3 },
        { label: "More than 3 years", points: 4 },
      ],
    },
    {
      id: "nad_q3",
      question: "How often do you experience brain fog or poor mental clarity?",
      options: [
        { label: "Rarely — my thinking is sharp", points: 0 },
        { label: "Occasionally — maybe a few times a month", points: 1 },
        { label: "Weekly — noticeable but manageable", points: 2 },
        { label: "Most days — it affects my work", points: 3 },
        { label: "Daily and severe — I feel mentally slow all the time", points: 4 },
      ],
    },
    {
      id: "nad_q4",
      question: "Which of these apply to you? (Pick what resonates most)",
      options: [
        { label: "Slower recovery from exercise than I used to have", points: 3 },
        { label: "Taking longer to bounce back from colds or illness", points: 3 },
        { label: "Visible signs of aging accelerating recently", points: 3 },
        { label: "Post-viral / Long COVID symptoms lingering", points: 4 },
        { label: "None of the above strongly apply", points: 0 },
      ],
    },
    {
      id: "nad_q5",
      question: "What have you already tried for these symptoms?",
      options: [
        { label: "Oral NAD+ / NMN / NR supplements — minimal effect", points: 3 },
        { label: "Multivitamins and B-complex — didn't shift things", points: 2 },
        { label: "Diet and lifestyle changes — some improvement, not enough", points: 2 },
        { label: "GP consultation — bloods 'normal', no clear path", points: 3 },
        { label: "Nothing yet — this is my first serious look", points: 1 },
      ],
    },
    {
      id: "nad_q6",
      question: "How severely is this affecting your work and daily life?",
      options: [
        { label: "Severely — I can't perform at my usual level", points: 4 },
        { label: "Significantly — I'm pushing through every day", points: 3 },
        { label: "Noticeably — manageable but frustrating", points: 2 },
        { label: "Mildly — mainly affects my peak performance", points: 1 },
      ],
    },
    {
      id: "nad_q7",
      question: "What's your primary outcome from NAD+ IV therapy?",
      options: [
        { label: "Restore consistent, sustainable daily energy", points: 0 },
        { label: "Sharpen cognitive performance and focus", points: 0 },
        { label: "Slow cellular aging and support longevity", points: 0 },
        { label: "Recover from post-viral / Long COVID fatigue", points: 0 },
        { label: "Support athletic or high-performance demands", points: 0 },
      ],
    },
    {
      id: "nad_q8",
      question: "When would you ideally start treatment?",
      options: [
        { label: "As soon as possible — this week or next", points: 0 },
        { label: "Within the next month", points: 0 },
        { label: "Within 2–3 months", points: 0 },
        { label: "Just exploring — no specific timeline", points: 0 },
      ],
    },
  ],
  conditions: [
    {
      number: "01",
      title: "Mitochondrial Dysfunction (the #1 cause of chronic fatigue)",
      description:
        "Your mitochondria can't produce ATP without NAD+. As NAD+ declines, cellular energy output collapses — creating the persistent fatigue, exercise intolerance, and 'wired but tired' pattern that conventional bloodwork misses.",
      researchNote:
        "Nature Reviews (2024) identifies mitochondrial NAD+ depletion as the upstream driver of chronic fatigue across age groups.",
      symptoms: [
        "Constant tiredness that sleep doesn't fix",
        "Afternoon energy crashes",
        "Exercise intolerance",
        "Slow recovery from illness or effort",
      ],
      ifUntreated:
        "Mitochondrial NAD+ depletion compounds over time, accelerating biological aging and progressively limiting physical and cognitive capacity.",
    },
    {
      number: "02",
      title: "Cognitive Decline & Brain Fog",
      description:
        "Your brain uses 20% of your body's energy. NAD+-starved neurons can't produce the ATP needed for clear thought — manifesting as word-finding issues, slow processing, and the persistent fog that nothing seems to lift.",
      researchNote:
        "Research shows NAD+ IV therapy often produces noticeable cognitive clarity within 1–3 sessions.",
      symptoms: [
        "Persistent brain fog",
        "Word-finding and memory lapses",
        "Slow mental processing",
        "Mental fatigue by early afternoon",
      ],
      ifUntreated:
        "Chronic cognitive NAD+ deficit is linked to long-term neurodegenerative risk and declining work capacity.",
    },
    {
      number: "03",
      title: "Accelerated Cellular Aging",
      description:
        "NAD+ activates Sirtuins — the 'longevity genes' that repair DNA and slow the aging process. By middle age, natural NAD+ is down ~50%, leaving your Sirtuins under-activated and DNA damage under-repaired.",
      researchNote:
        "Cell Metabolism (2023) demonstrated NAD+ restoration activates PARP and Sirtuin pathways central to longevity.",
      symptoms: [
        "Premature signs of aging",
        "Slow wound healing",
        "Declining stamina at any age",
        "Feeling older than your chronological age",
      ],
      ifUntreated:
        "Sustained NAD+ depletion is associated with faster biological aging and earlier onset of age-related disease.",
    },
  ],
  stats: [
    { value: "50%", label: "Natural decline in NAD+ by middle age", source: "Cell Metabolism, 2023" },
    { value: "2–3 hrs", label: "Single NAD+ IV session duration", source: "Clinical protocol" },
    { value: "24–48 hrs", label: "When patients typically notice results", source: "Patient reports" },
    { value: "100%", label: "Bioavailability vs oral supplements (5–15%)", source: "Pharmacokinetic data" },
  ],
  treatments: [
    {
      name: "NAD+ IV Drip",
      price: 395,
      duration: "2–3 hours",
      setting: "Outpatient · Private suite",
      recovery: "Resume same day",
      description:
        "Pure NAD+ infused slowly under medical supervision. Directly restores mitochondrial function, DNA repair capacity, and Sirtuin activity.",
      tags: ["Energy", "Cognitive", "Anti-aging"],
      highlight: true,
    },
    {
      name: "Myers Cocktail IV",
      price: 295,
      duration: "30–45 min",
      setting: "Outpatient",
      recovery: "Resume same day",
      description:
        "Classic B-complex, Magnesium, Vitamin C infusion — often paired with NAD+ on alternating weeks during a loading course.",
      tags: ["Support", "Vitamins"],
    },
    {
      name: "Advanced NAD+ Programme",
      price: "Discussed at consultation",
      duration: "Multi-session",
      setting: "Outpatient",
      recovery: "Per protocol",
      description:
        "Bespoke loading + maintenance NAD+ programme for complex or long-standing cases — designed by your physician after full assessment.",
      tags: ["Advanced", "Personalised"],
    },
  ],
  comparisonRows: SHARED_COMPARISON,
  faqs: [
    {
      question: "How quickly will I notice a difference from NAD+ IV?",
      answer:
        "Many patients report improved energy and clarity within 24–48 hours of their first session. A loading course of 4–5 sessions over 10–14 days produces the most noticeable and sustained results.",
    },
    {
      question: "Is NAD+ IV better than NAD+ supplements?",
      answer:
        "Yes, for a clinical effect. Oral NAD+ precursors (NR, NMN) have 5–15% bioavailability and require conversion. IV NAD+ bypasses the gut entirely and delivers the active coenzyme directly — typically the only route to a therapeutic dose.",
    },
    {
      question: "How much does NAD+ IV cost?",
      answer:
        "£395 per session at Harley Street Wellness. Payment plans via Klarna, Clearpay, and Ideal Finance (interest free up to £1,000) are available.",
    },
    {
      question: "Is it safe?",
      answer:
        "NAD+ IV has a well-established safety profile. All sessions are delivered by GMC-registered doctors in our UK clinic under continuous monitoring. Mild flushing during infusion is common and resolves when the rate is adjusted.",
    },
  ],
  testimonials: SHARED_TESTIMONIALS,
};

// ─── Treatment Goal: Immunity IV Therapy (used by /iv/immunity LP quiz) ─────

const immunityIVGoal: GoalData = {
  slug: "immunity-iv",
  title: "Immunity IV Therapy",
  shortTitle: "Immunity IV",
  heroHeadline: "Is an Immunity IV Drip Right For You?",
  heroSubheading:
    "Take our 2-minute immunity readiness assessment. Our GMC-registered specialist reviews your answers and confirms whether an Immunity IV drip is the right fit.",
  conditionPageHeadline: "Signs Your Immune System is Running Low",
  conditionPageSub:
    "Each pattern maps to specific nutrient deficiencies our Immunity IV drip targets directly.",
  statsHeadline: "Why Immune Load Matters",
  statsSub: "The reality of modern immune stress — and how IV therapy changes the equation",
  researchCitations: [
    { name: "Nutrients (2023)", description: "High-dose IV Vitamin C correlates with reduced illness duration" },
    { name: "BMJ Open (2024)", description: "Zinc + Vitamin C IV shows measurable immune cell activation" },
    { name: "NIH (2024)", description: "IV delivery achieves serum concentrations 50× higher than oral" },
    { name: "Clinical Nutrition (2024)", description: "Glutathione IV restored immune markers in chronically ill patients" },
  ],
  quizQuestions: [
    {
      id: "imm_q1",
      question: "How often do you catch colds, flu, or other infections?",
      options: [
        { label: "Almost never — less than once a year", points: 0 },
        { label: "Occasionally — once or twice a year", points: 1 },
        { label: "Several times a year", points: 2 },
        { label: "Frequently — 5+ times per year", points: 3 },
        { label: "Constantly — I feel like I'm always fighting something", points: 4 },
      ],
    },
    {
      id: "imm_q2",
      question: "When you do get ill, how long does it take to recover?",
      options: [
        { label: "A few days — I bounce back quickly", points: 0 },
        { label: "Around a week — a normal course", points: 1 },
        { label: "1–2 weeks — lingers longer than others", points: 3 },
        { label: "Weeks or months — slow recovery every time", points: 4 },
      ],
    },
    {
      id: "imm_q3",
      question: "Which of these describe your lifestyle? (Pick the closest)",
      options: [
        { label: "Frequent international travel / flying", points: 3 },
        { label: "Crowded commute or office / exposure to the public", points: 2 },
        { label: "Parent of young children (constant exposure)", points: 2 },
        { label: "Long working hours + high stress", points: 3 },
        { label: "Mostly low-exposure, home-based", points: 0 },
      ],
    },
    {
      id: "imm_q4",
      question: "Have you been tested or told you're deficient in any of these?",
      options: [
        { label: "Vitamin D deficiency", points: 3 },
        { label: "Vitamin B12 deficiency / low B12", points: 3 },
        { label: "Iron deficiency / low ferritin / anaemia", points: 3 },
        { label: "Multiple deficiencies / general depletion", points: 4 },
        { label: "No known deficiencies / haven't been tested", points: 1 },
      ],
    },
    {
      id: "imm_q5",
      question: "Which symptoms resonate with you?",
      options: [
        { label: "Persistent fatigue and low energy", points: 3 },
        { label: "Brain fog / struggling to focus", points: 2 },
        { label: "Feeling run-down most days", points: 3 },
        { label: "Slow wound healing or recovery", points: 3 },
        { label: "None of these strongly apply", points: 0 },
      ],
    },
    {
      id: "imm_q6",
      question: "What have you already tried?",
      options: [
        { label: "Oral Vitamin C / Zinc / multivitamins — limited effect", points: 2 },
        { label: "B12 / Vitamin D supplements — still tired", points: 3 },
        { label: "Prescribed iron tablets — side effects / not working", points: 3 },
        { label: "Lifestyle changes — haven't moved the needle", points: 2 },
        { label: "Nothing specific yet", points: 1 },
      ],
    },
    {
      id: "imm_q7",
      question: "What's your primary goal from an Immunity IV drip?",
      options: [
        { label: "Protect myself before flu season / winter", points: 0 },
        { label: "Recover faster after a recent illness", points: 0 },
        { label: "Boost immunity before / during travel", points: 0 },
        { label: "Top up B12, Vitamin D, or Iron deficiency", points: 0 },
        { label: "Feel less run-down on an ongoing basis", points: 0 },
      ],
    },
    {
      id: "imm_q8",
      question: "When would you ideally like to start?",
      options: [
        { label: "This week — I need it now", points: 0 },
        { label: "Within the next month", points: 0 },
        { label: "Within 2–3 months", points: 0 },
        { label: "Just researching for now", points: 0 },
      ],
    },
  ],
  conditions: [
    {
      number: "01",
      title: "Frequent Colds & Slow Recovery",
      description:
        "Constant exposure in crowded environments, high stress, and depleted micronutrients leave your immune cells underpowered. An Immunity IV drip delivers Vitamin C, Zinc, and Glutathione at doses that oral supplements can't match — reaching immune cells within hours.",
      researchNote:
        "Nutrients (2023) showed high-dose IV Vitamin C reduces illness duration and severity, particularly in chronically stressed adults.",
      symptoms: [
        "Catching every cold going around",
        "Lingering symptoms that outlast other people's",
        "Run-down feeling that never fully clears",
        "Slow wound healing and recovery",
      ],
      ifUntreated:
        "Chronic immune underperformance increases susceptibility to infection, prolongs recovery windows, and compounds fatigue — affecting work, family, and quality of life.",
    },
    {
      number: "02",
      title: "Vitamin B12, Vitamin D & Iron Deficiency",
      description:
        "B12, Vitamin D, and Iron are three of the most common UK deficiencies — and all are critical to immune function, energy, and cellular repair. Our IV protocols deliver these directly where oral tablets often fail due to absorption issues (particularly for iron and B12).",
      researchNote:
        "NHS data shows 1 in 5 UK adults is Vitamin D deficient; up to 6% show functional B12 deficiency despite 'normal' bloods.",
      symptoms: [
        "Fatigue despite adequate sleep",
        "Pale skin, breathlessness on stairs (iron)",
        "Tingling, numbness, mood changes (B12)",
        "Bone aches, winter lows (Vitamin D)",
      ],
      ifUntreated:
        "Untreated deficiencies compound fatigue, immune weakness, and cognitive symptoms — and oral supplements are frequently insufficient to correct a true deficit.",
    },
    {
      number: "03",
      title: "Travel, Flu Season & High-Exposure Lifestyles",
      description:
        "Frequent flyers, parents of young children, and high-pressure professionals face a constant immune load. A preventive Immunity IV course before travel or winter gives your immune system the raw materials to respond faster and harder when challenged.",
      researchNote:
        "Pre-emptive high-dose Vitamin C + Zinc IV has been shown to reduce incidence and severity of respiratory infections in high-exposure populations.",
      symptoms: [
        "Getting sick every time you fly",
        "Picking up every bug your kids bring home",
        "Winter illnesses that linger for weeks",
        "Exhaustion after conferences or big events",
      ],
      ifUntreated:
        "A reactive approach — treating illness only after it hits — costs time, productivity, and repeated recovery cycles. Pre-emptive immune support breaks that pattern.",
    },
  ],
  stats: [
    { value: "100%", label: "Bioavailability vs 5–15% for oral supplements", source: "Pharmacokinetic data" },
    { value: "24–48 hrs", label: "When most patients feel the effect", source: "Patient reports" },
    { value: "15g", label: "High-dose Vitamin C per session", source: "Clinical protocol" },
    { value: "45–60 min", label: "Total session time", source: "Clinic protocol" },
  ],
  treatments: [
    {
      name: "Immunity IV Drip",
      price: 375,
      duration: "45–60 min",
      setting: "Outpatient · Private room",
      recovery: "Resume same day",
      description:
        "High-dose Vitamin C (15g), Zinc, Glutathione, and B-Complex — delivered directly into the bloodstream for immediate cellular uptake.",
      tags: ["Immunity", "Vitamin C", "Antioxidant"],
      highlight: true,
    },
    {
      name: "Immunity Pack (3 Sessions)",
      price: 999,
      originalPrice: 1125,
      duration: "3 × 45–60 min",
      setting: "Outpatient · Private room",
      recovery: "Resume same day",
      description:
        "Three Immunity IV sessions — best value for a full flu-season shield or a pre-travel course. Save £126.",
      tags: ["Course", "Best Value", "Flu Season"],
    },
    {
      name: "Annual Shield (12 Sessions)",
      price: 3750,
      originalPrice: 4500,
      duration: "Monthly",
      setting: "Outpatient · Private room",
      recovery: "Resume same day",
      description:
        "Year-round monthly Immunity IV, plus dedicated wellness advisor, VIP scheduling, and free health check-ups. Save £750.",
      tags: ["Annual", "VIP", "Maintenance"],
    },
  ],
  comparisonRows: SHARED_COMPARISON,
  faqs: [
    {
      question: "How much does an Immunity IV Drip cost?",
      answer:
        "£375 for a single session. The Immunity Pack (3 sessions) is £999 — best value, saving £126. The Annual Shield (12 monthly sessions) is £3,750, saving £750. All prices include a free consultation.",
    },
    {
      question: "Is an Immunity IV Drip better than oral Vitamin C or Zinc tablets?",
      answer:
        "Yes — for therapeutic-level immune support. Oral Vitamin C absorption caps at roughly 200–400 mg per dose because your gut has limited transporter capacity. An IV delivers 15g directly — serum concentrations that oral tablets physically cannot achieve.",
    },
    {
      question: "How quickly does an Immunity IV drip work?",
      answer:
        "Most patients report feeling more energised within 24–48 hours of their first session. For prevention, we recommend a course timed to travel or flu-season onset. For active recovery, a single high-dose session often shortens illness duration noticeably.",
    },
    {
      question: "Is the Immunity IV Drip safe? Side effects?",
      answer:
        "Yes. All sessions are delivered by GMC-registered doctors under continuous monitoring. Minor, short-lived effects (cool sensation at the infusion site, mineral taste) are the most common. Your full medical history is reviewed before treatment.",
    },
  ],
  testimonials: SHARED_TESTIMONIALS,
};

// ─── Treatment Goal: General IV Therapy (used by /iv/therapy umbrella LP) ────

const ivTherapyGeneralGoal: GoalData = {
  slug: "iv-therapy-general",
  title: "IV Therapy Protocol Match",
  shortTitle: "IV Therapy",
  heroHeadline: "Find the Right IV Protocol for You",
  heroSubheading:
    "Take our 2-minute assessment. Our GMC-registered doctors review your answers and match you to the right protocol — NAD+ IV, Immunity IV, Skin Brightening, or EBOO.",
  conditionPageHeadline: "What IV Therapy Can Address",
  conditionPageSub:
    "Different protocols target different systems. Our doctors will match the right one to you.",
  statsHeadline: "Why IV Therapy Outperforms Oral Supplements",
  statsSub: "The absorption reality behind every successful protocol",
  researchCitations: [
    { name: "Pharmacokinetic data", description: "Oral vitamin absorption capped at 5–15%" },
    { name: "Clinical Nutrition (2024)", description: "IV achieves serum levels 50× higher than oral" },
    { name: "Cell Metabolism (2023)", description: "Mitochondrial rescue correlates with NAD+ restoration" },
    { name: "Nutrients (2023)", description: "High-dose IV Vitamin C shortens illness duration" },
  ],
  quizQuestions: [
    {
      id: "ivt_q1",
      question: "What is your primary health focus right now?",
      options: [
        { label: "Energy & chronic fatigue", points: 0 },
        { label: "Skin brightening & anti-aging", points: 0 },
        { label: "Immunity, B12 / Vitamin D / Iron deficiency", points: 0 },
        { label: "Chronic illness, Long COVID, autoimmune", points: 0 },
        { label: "Athletic recovery & performance", points: 0 },
      ],
    },
    {
      id: "ivt_q2",
      question: "How long have you been struggling with this?",
      options: [
        { label: "Under 3 months", points: 1 },
        { label: "3–12 months", points: 2 },
        { label: "1–3 years", points: 3 },
        { label: "More than 3 years", points: 4 },
      ],
    },
    {
      id: "ivt_q3",
      question: "Which symptoms resonate most?",
      options: [
        { label: "Persistent fatigue / no energy / brain fog", points: 3 },
        { label: "Catching illnesses often / slow recovery", points: 3 },
        { label: "Dull skin / premature aging signs", points: 3 },
        { label: "Systemic inflammation / long-term illness", points: 4 },
        { label: "Poor recovery from training or exertion", points: 2 },
      ],
    },
    {
      id: "ivt_q4",
      question: "What have you already tried?",
      options: [
        { label: "Oral supplements — little to no effect", points: 3 },
        { label: "Multivitamins / B-complex — not shifted things", points: 2 },
        { label: "GP investigations — 'normal' bloodwork, no answers", points: 3 },
        { label: "Lifestyle changes — some help, not enough", points: 2 },
        { label: "Nothing serious yet", points: 1 },
      ],
    },
    {
      id: "ivt_q5",
      question: "How severely is this affecting your daily life?",
      options: [
        { label: "Severely — I can&apos;t perform at my usual level", points: 4 },
        { label: "Significantly — pushing through every day", points: 3 },
        { label: "Noticeably — manageable but frustrating", points: 2 },
        { label: "Mildly — mainly affects peak performance", points: 1 },
      ],
    },
    {
      id: "ivt_q6",
      question: "What outcome matters most to you?",
      options: [
        { label: "Consistent, sustainable daily energy", points: 0 },
        { label: "Sharper mental clarity and focus", points: 0 },
        { label: "Slower cellular aging / longevity", points: 0 },
        { label: "Stronger immune resilience", points: 0 },
        { label: "Recovery from illness or burnout", points: 0 },
      ],
    },
    {
      id: "ivt_q7",
      question: "Which of these best describes your preference?",
      options: [
        { label: "Physician-led, bespoke protocol (our clinic)", points: 0 },
        { label: "A quick walk-in drip — I just want the basics", points: 0 },
        { label: "Mobile / at-home IV service", points: 0 },
        { label: "Not sure yet — still exploring", points: 0 },
      ],
    },
    {
      id: "ivt_q8",
      question: "When would you ideally like to start?",
      options: [
        { label: "This week", points: 0 },
        { label: "Within the next month", points: 0 },
        { label: "Within 2–3 months", points: 0 },
        { label: "Just researching", points: 0 },
      ],
    },
  ],
  conditions: [
    {
      number: "01",
      title: "Chronic Fatigue &amp; Mitochondrial Dysfunction",
      description:
        "Persistent tiredness, afternoon crashes, and low-grade exhaustion often trace back to cellular energy failure. A NAD+ IV protocol restores the coenzyme your mitochondria need to produce ATP.",
      researchNote: "NAD+ levels decline ~50% by middle age (Cell Metabolism, 2023).",
      symptoms: [
        "Tired after 8+ hours of sleep",
        "Afternoon energy crashes",
        "Brain fog on ordinary tasks",
        "Slow recovery from effort or illness",
      ],
      ifUntreated: "Unaddressed cellular energy decline accelerates biological aging.",
    },
    {
      number: "02",
      title: "Frequent Illness &amp; Immune Weakness",
      description:
        "Getting sick too often, or staying sick too long, is frequently a sign of depleted Vitamin C, Zinc, and Glutathione reserves — all of which IV immunity therapy restores in a single session.",
      researchNote: "High-dose IV Vitamin C correlates with reduced illness duration.",
      symptoms: [
        "Catching every cold / flu",
        "Lingering symptoms that outlast others",
        "Slow wound healing",
        "Post-illness fatigue that won&apos;t clear",
      ],
      ifUntreated: "Repeated illness cycles compound fatigue and increase long-term risk.",
    },
    {
      number: "03",
      title: "Post-Illness, Long COVID &amp; Autoimmune Flare",
      description:
        "For complex, long-standing presentations, standard IV protocols are often insufficient. EBOO (Extracorporeal Blood Oxygenation &amp; Ozonation) filters and enriches blood at scale — reserved for patients where everything else has failed.",
      researchNote: "Emerging evidence supports EBOO in chronic inflammatory conditions.",
      symptoms: [
        "Long COVID / post-viral fatigue",
        "Chronic Lyme / autoimmune symptoms",
        "Heavy metal or mold toxicity",
        "Non-response to multiple prior treatments",
      ],
      ifUntreated: "Chronic systemic inflammation progressively reduces quality of life.",
    },
  ],
  stats: [
    { value: "5–15%", label: "Oral supplement absorption", source: "Pharmacokinetic data" },
    { value: "100%", label: "IV bioavailability", source: "Clinical standard" },
    { value: "24–48h", label: "When most patients feel the effect", source: "Patient reports" },
    { value: "50×", label: "Higher serum levels vs oral", source: "Clinical Nutrition, 2024" },
  ],
  treatments: [
    {
      name: "NAD+ IV Drip",
      price: 395,
      duration: "2–3 hours",
      setting: "Outpatient · Private suite",
      recovery: "Resume same day",
      description: "Cellular energy, DNA repair, and anti-aging — our flagship protocol.",
      tags: ["Energy", "Cognitive", "Anti-aging"],
      highlight: true,
    },
    {
      name: "Immunity IV Drip",
      price: 375,
      duration: "45–60 min",
      setting: "Outpatient · Private room",
      recovery: "Resume same day",
      description: "High-dose Vitamin C + Zinc + Glutathione — resilience and recovery.",
      tags: ["Immunity", "Vitamin C", "Recovery"],
    },
    {
      name: "Advanced IV Programme",
      price: "Discussed at consultation",
      duration: "Varies",
      setting: "Outpatient",
      recovery: "Per protocol",
      description: "Bespoke multi-session protocols including Skin Brightening and EBOO.",
      tags: ["Advanced", "Personalised"],
    },
  ],
  comparisonRows: SHARED_COMPARISON,
  faqs: [
    {
      question: "How much does IV therapy cost at your London clinic?",
      answer:
        "Single sessions range from £375 (Immunity IV) to £395 (NAD+ IV) to bespoke pricing for Advanced Programmes. All treatments include a free consultation with a GMC-registered doctor. Klarna, Clearpay, and Ideal Finance (interest free up to £1,000) are available.",
    },
    {
      question: "What&apos;s the difference between your IV clinic and a drip bar?",
      answer:
        "Drip bars offer a fixed menu, administered by trained staff, in a lounge environment. Our IV clinic is physician-led — your protocol is formulated by a doctor based on your history and goals, administered by registered medical professionals in a private clinical environment.",
    },
    {
      question: "Is IV therapy better than taking supplements?",
      answer:
        "For therapeutic effect, yes. Oral supplements are capped at 5–15% absorption. IV therapy achieves 100% bioavailability, reaching serum concentrations 50× higher than oral — the only route that reliably delivers clinical effect.",
    },
    {
      question: "Do you offer IV therapy at home?",
      answer:
        "We deliberately don&apos;t. Certain protocols (particularly NAD+ and EBOO) require medical monitoring and rate adjustments that are unsafe in a home setting. Our private clinical suites are designed specifically for this.",
    },
  ],
  testimonials: SHARED_TESTIMONIALS,
};

// ─── Treatment Goal: Beauty / Skin Glow IV (Glutathione) — /iv/beauty ────────

const beautyIVGoal: GoalData = {
  slug: "beauty-iv",
  title: "Beauty IV Drip (Glutathione)",
  shortTitle: "Beauty IV",
  heroHeadline: "Is a Beauty IV Drip Right For You?",
  heroSubheading:
    "Take our 2-minute skin &amp; beauty assessment. Our GMC-registered doctor will match the right Glutathione + Biotin protocol to your skin goals and timeline.",
  conditionPageHeadline: "What Beauty IV Therapy Addresses",
  conditionPageSub: "Each skin and beauty concern maps to specific nutrients delivered via IV.",
  statsHeadline: "Why Glutathione IV Outperforms Creams & Oral Supplements",
  statsSub: "The cellular science behind that 'lit-from-within' glow",
  researchCitations: [
    { name: "J Clinical & Aesthetic Dermatology (2023)", description: "IV Glutathione reduces melanin indexing within 4 sessions" },
    { name: "Dermatologic Therapy (2024)", description: "Vitamin C IV boosts collagen synthesis at doses oral can't reach" },
    { name: "Int. J Trichology (2023)", description: "Biotin deficiency correlates with hair breakage &amp; nail brittleness" },
    { name: "Clinical Pharmacokinetics", description: "Oral Glutathione bioavailability <20%; IV delivers 100%" },
  ],
  quizQuestions: [
    {
      id: "bty_q1",
      question: "What's your primary skin or beauty concern?",
      options: [
        { label: "Dull, uneven skin tone &amp; lost 'glow'", points: 3 },
        { label: "Hyperpigmentation, dark spots, acne scars", points: 3 },
        { label: "Fine lines, premature aging", points: 3 },
        { label: "Hair breakage, slow growth, weak nails", points: 2 },
        { label: "Pre-wedding / pre-event glow-up", points: 2 },
      ],
    },
    {
      id: "bty_q2",
      question: "How long have you been noticing this?",
      options: [
        { label: "Just lately — the last few weeks", points: 1 },
        { label: "A few months", points: 2 },
        { label: "6–12 months", points: 3 },
        { label: "Over a year — it&apos;s persistent", points: 4 },
      ],
    },
    {
      id: "bty_q3",
      question: "Which of these best describe your skin currently?",
      options: [
        { label: "Dull / lacks radiance despite good skincare", points: 3 },
        { label: "Uneven tone / visible pigmentation", points: 3 },
        { label: "Dry / dehydrated despite moisturising", points: 2 },
        { label: "Fine lines, loss of firmness", points: 3 },
        { label: "Sensitive / reactive to lots of products", points: 2 },
      ],
    },
    {
      id: "bty_q4",
      question: "Are you also concerned about hair or nails?",
      options: [
        { label: "Yes — hair breakage / thinning / slow growth", points: 3 },
        { label: "Yes — brittle, splitting, or slow-growing nails", points: 3 },
        { label: "Yes — both hair &amp; nails", points: 4 },
        { label: "Mainly skin — hair &amp; nails are fine", points: 0 },
      ],
    },
    {
      id: "bty_q5",
      question: "What have you already tried?",
      options: [
        { label: "Expensive skincare / serums — plateaued", points: 2 },
        { label: "Oral biotin / collagen / vitamin supplements", points: 2 },
        { label: "Aesthetic treatments (peels, microneedling, laser)", points: 2 },
        { label: "Oral Glutathione tablets — minimal effect", points: 3 },
        { label: "Nothing specific yet", points: 1 },
      ],
    },
    {
      id: "bty_q6",
      question: "Do you have an event or deadline in mind?",
      options: [
        { label: "Wedding / special event in next 3 months", points: 0 },
        { label: "Photoshoot / media / TV appearance", points: 0 },
        { label: "Holiday / summer prep", points: 0 },
        { label: "Ongoing maintenance — no specific event", points: 0 },
      ],
    },
    {
      id: "bty_q7",
      question: "What's your primary outcome from Beauty IV therapy?",
      options: [
        { label: "Visibly brighter, more even skin tone", points: 0 },
        { label: "Reduced pigmentation / dark spots", points: 0 },
        { label: "Stronger hair &amp; nails", points: 0 },
        { label: "Anti-aging / long-term skin health", points: 0 },
        { label: "Pre-event 'glow-up' transformation", points: 0 },
      ],
    },
    {
      id: "bty_q8",
      question: "When would you like to start?",
      options: [
        { label: "This week", points: 0 },
        { label: "Within the next month", points: 0 },
        { label: "Within 2–3 months", points: 0 },
        { label: "Just researching", points: 0 },
      ],
    },
  ],
  conditions: [
    {
      number: "01",
      title: "Dull, Uneven Skin &amp; Hyperpigmentation",
      description:
        "Oxidative stress, UV exposure, and cellular depletion accelerate melanin overproduction and break down collagen — causing dullness, uneven tone, dark spots, and acne scarring. Glutathione IV directly tackles this at the cellular level where topical products cannot.",
      researchNote:
        "Clinical &amp; Aesthetic Dermatology (2023) documented measurable melanin index reduction within 4–8 IV Glutathione sessions.",
      symptoms: [
        "Dull complexion despite good skincare",
        "Uneven skin tone / hyperpigmentation",
        "Dark spots, acne scarring, melasma",
        "Loss of 'glow' &amp; radiance",
      ],
      ifUntreated:
        "Cumulative oxidative damage compounds over time — pigmentation deepens, collagen breakdown accelerates, and visible aging advances faster.",
    },
    {
      number: "02",
      title: "Hair Breakage &amp; Weak Nails",
      description:
        "Biotin (Vitamin B7) is the structural building block of keratin — the protein that forms hair and nails. Deficiency shows up as hair breakage, slow growth, brittle nails, and splitting. Oral Biotin works slowly and inconsistently; IV delivery reaches follicles and nail beds directly.",
      researchNote:
        "Functional Biotin deficiency is surprisingly common in adults — oral absorption is frequently insufficient.",
      symptoms: [
        "Hair breakage &amp; thinning",
        "Slow hair growth",
        "Nails that split or chip easily",
        "Brittle, slow-growing nails",
      ],
      ifUntreated: "Without addressing the underlying deficiency, topical hair/nail products only mask the issue.",
    },
    {
      number: "03",
      title: "Pre-Event / Wedding Glow-Up",
      description:
        "A timed Beauty IV course before a wedding, photoshoot, or major event delivers visible skin clarity, hydration, and luminosity over 4–6 weeks — results topical skincare alone cannot produce in that window.",
      researchNote:
        "Timed Glutathione + Vitamin C IV courses consistently produce patient-reported skin clarity within 3–4 sessions.",
      symptoms: [
        "Wedding in next 3 months",
        "Photoshoot / media appearance",
        "Holiday / summer prep",
        "Milestone birthday / event",
      ],
      ifUntreated: "Without a timed course, you&apos;re relying on skincare that typically takes 6+ months to show meaningful change.",
    },
  ],
  stats: [
    { value: "<20%", label: "Oral Glutathione absorption", source: "Clinical Pharmacokinetics" },
    { value: "100%", label: "IV Glutathione bioavailability", source: "Clinical protocol" },
    { value: "3–4", label: "Sessions to see visible skin change", source: "Patient reports" },
    { value: "45–60", label: "Minutes per session", source: "Clinic protocol" },
  ],
  treatments: [
    {
      name: "Skin Glow IV Drip",
      price: 299,
      duration: "45–60 min",
      setting: "Outpatient · Private suite",
      recovery: "Resume same day",
      description:
        "Our flagship Beauty IV: Glutathione (master antioxidant), Vitamin C, Biotin, B-Complex, and amino acid complex. Delivers visible skin brightening and radiance.",
      tags: ["Glutathione", "Skin Brightening", "Collagen"],
      highlight: true,
    },
    {
      name: "Bridal Glow Course (×6)",
      price: "Discussed at consultation",
      duration: "6 sessions over 6 weeks",
      setting: "Outpatient · Private suite",
      recovery: "Resume same day",
      description:
        "Timed course for pre-wedding / event preparation. 6 Beauty IVs over 6 weeks with aesthetic review between sessions.",
      tags: ["Bridal", "Event", "Course"],
    },
    {
      name: "Advanced Beauty Programme",
      price: "Discussed at consultation",
      duration: "Multi-session",
      setting: "Outpatient",
      recovery: "Per protocol",
      description:
        "Bespoke protocol combining Glutathione IV, high-dose Vitamin C, and targeted add-ons for complex skin presentations.",
      tags: ["Bespoke", "Advanced"],
    },
  ],
  comparisonRows: SHARED_COMPARISON,
  faqs: [
    {
      question: "How much does a Beauty IV Drip or Glutathione Drip cost?",
      answer:
        "£299 per single Skin Glow IV session. Course pricing (e.g. 6-session Bridal Glow) is discussed at consultation. All prices include a free consultation with a GMC-registered doctor. Klarna, Clearpay, and Ideal Finance (interest free up to £1,000) are available for courses.",
    },
    {
      question: "How quickly will I see results from a Beauty IV Drip?",
      answer:
        "Many patients notice hydration and radiance within 24–48 hours of the first session. Visible brightening of uneven tone and pigmentation typically appears across sessions 3–4, with maximum results at 6–8 sessions.",
    },
    {
      question: "What is a Glutathione Drip and how does it brighten skin?",
      answer:
        "Glutathione is your body&apos;s 'master antioxidant' — it neutralises oxidative stress and inhibits melanin production at the cellular level. A Glutathione IV delivers it at clinical doses directly to the bloodstream, achieving results oral supplements cannot (oral Glutathione has <20% bioavailability).",
    },
    {
      question: "Is a Beauty IV Drip better than expensive skincare creams?",
      answer:
        "They do different things. Skincare works on the top layers of skin. A Beauty IV works inside-out, supporting collagen synthesis, neutralising oxidative damage, and delivering nutrients directly to cells. Most patients combine the two: IV for the cellular transformation, skincare for the daily barrier.",
    },
    {
      question: "What's the difference between Glutathione tablets and IV Glutathione?",
      answer:
        "Oral Glutathione is broken down by digestive enzymes — actual absorption is under 20%, and even less reaches the skin. IV Glutathione bypasses digestion entirely, achieving serum concentrations that oral supplements physically cannot reach.",
    },
    {
      question: "Can a Beauty IV help with hair loss or weak nails?",
      answer:
        "Yes — Biotin is one of the core ingredients, along with amino acids (glycine, L-methionine, proline-lysine) that form the keratin structure in hair and nails. Most patients see reduced breakage and stronger nails across 3–4 sessions.",
    },
    {
      question: "Is the Beauty IV Drip safe?",
      answer:
        "Yes. All sessions are delivered by GMC-registered doctors under continuous monitoring in a sterile clinical environment. Minor effects (cool sensation, mild sulfurous taste during infusion) are the most common. Full medical history is reviewed before treatment.",
    },
  ],
  testimonials: SHARED_TESTIMONIALS,
};

// ─── All Goals Export ─────────────────────────────────────────────────────────

export const ALL_GOALS: GoalData[] = [
  energyGoal,
  cognitiveGoal,
  sleepGoal,
  immuneGoal,
  antiAgingGoal,
  athleticGoal,
  nadIVGoal,
  immunityIVGoal,
  ivTherapyGeneralGoal,
  beautyIVGoal,
];

export const GOAL_SLUGS = ALL_GOALS.map((g) => g.slug);

export function getGoalBySlug(slug: string): GoalData | undefined {
  return ALL_GOALS.find((g) => g.slug === slug);
}
