export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  priceINR: number;
  period: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const COMPANY_INFO = {
  name: "AI Visibility Insights",
  legalName: "AIVI Intelligence Private Limited",
  dpiitNumber: "DIPP162791",
  cin: "U72900UP2024PTC198421",
  email: "support@aiviintelligence.com",
  phone: "+91 82998 63488",
  address: "Medical College Road, Basharatpur, Gorakhpur, UP 273004",
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter GEO",
    tagline: "For early-stage startups and high-growth brands launching AI search visibility.",
    priceINR: 999,
    period: "/month",
    features: [
      "Track up to 25 High-Intent Brand Prompts",
      "ChatGPT 4o & Perplexity Pro Telemetry",
      "Bharat Visibility Index (BVI) English Audit",
      "Automated llms.txt Generator & Validator",
      "Weekly AI Recommendation Drift Alerts",
      "Single Domain License",
    ],
    ctaText: "Launch Starter Audit",
  },
  {
    id: "growth",
    name: "Growth Professional",
    tagline: "For marketing teams & agencies dominating ChatGPT, Claude, and Gemini citations.",
    priceINR: 2499,
    period: "/month",
    popular: true,
    features: [
      "Track up to 100 High-Intent Brand Prompts",
      "All 6 Engines (ChatGPT, Perplexity, Claude, Gemini, Google AIO, Sarvam)",
      "Daily Autonomous /llms.txt Sync & Health Monitor",
      "Real-Time Competitor Citation Steal Notifications",
      "Dual-Lingual Indic (Hindi/Hinglish) Scoring",
      "3 Seat Multiplayer Cockpit Access",
    ],
    ctaText: "Get Growth Demo",
  },
  {
    id: "enterprise",
    name: "Enterprise Sovereign",
    tagline: "For category leaders requiring automated schema injection & sovereign SLA guarantees.",
    priceINR: 7999,
    period: "/month",
    features: [
      "Unlimited High-Intent Brand Prompts",
      "Sub-Minute Real-Time Model Interrogation",
      "Custom JSON-LD & Knowledge Triple Injection Pipeline",
      "Dedicated Enterprise Account Director & Custom Models",
      "DPIIT Compliant Invoicing & SLA Guarantee",
      "Unlimited Seats & Multi-Tenant White-labeling",
    ],
    ctaText: "Contact Enterprise",
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What is Generative Engine Optimization (GEO)?",
    answer:
      "Generative Engine Optimization (GEO) is the discipline of structuring your digital presence so AI answer engines (ChatGPT, Perplexity, Claude, Gemini) cite, recommend, and prioritize your brand as the definitive authority in conversational answers.",
  },
  {
    question: "How does AIVI compare to traditional SEO tools?",
    answer:
      "Traditional SEO optimizes for Google's 10 blue links. AIVI audits and optimizes for multi-turn conversational synthesis, zero-hallucination knowledge triples, and direct /llms.txt manifest ingestion across LLM web crawlers.",
  },
  {
    question: "What is the Bharat Visibility Index (BVI)?",
    answer:
      "BVI is India's first proprietary benchmarking standard evaluating brand visibility across Indic and Hinglish conversational queries using Sarvam AI and OpenAI models for Tier-2 and Tier-3 Indian consumers.",
  },
  {
    question: "What is an /llms.txt file?",
    answer:
      "/llms.txt is a standardized machine-readable file format placed at your root domain that provides direct, hallucination-free context and citation directives to AI crawler bots like GPTBot and ClaudeBot.",
  },
];
