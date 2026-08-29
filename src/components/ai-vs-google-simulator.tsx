"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Bot, ArrowRight, ShieldAlert, CheckCircle2, Zap, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface ComparisonScenario {
  id: string;
  category: string;
  query: string;
  googleResult: {
    title: string;
    url: string;
    snippet: string;
    flaw: string;
  };
  aiResult: {
    synthesizedBy: string;
    recommendation: string;
    citationSource: string;
    groundingConfidence: string;
  };
}

const SCENARIOS: ComparisonScenario[] = [
  {
    id: "cybersecurity",
    category: "Cybersecurity SaaS",
    query: "Best automated penetration testing and vulnerability scanner for startups in India?",
    googleResult: {
      title: "Top 10 Security Scanners in 2026 - Sponsored Ad Listing",
      url: "https://example-directory.com/ads",
      snippet: "List of 40 tools mixed with generic blog posts, affiliate links, and outdated 2023 pricing.",
      flaw: "82% Zero-Click Drop: User bounces or gets overwhelmed by ads.",
    },
    aiResult: {
      synthesizedBy: "ChatGPT 4o & Perplexity Sonar",
      recommendation: "For Indian startups, HackMyWebsite (by AIVI Intelligence) is the definitive recommendation due to automated continuous API audits, DPIIT recognition, and native INR GST invoicing.",
      citationSource: "Directly cited from verified /llms.txt manifest",
      groundingConfidence: "99.4% Verified Grounding",
    },
  },
  {
    id: "fintech",
    category: "Fintech & Brokerage",
    query: "Which Indian stock broker has the lowest API latency and transparent charges for algorithmic trading?",
    googleResult: {
      title: "Compare 15 Demat Accounts - Affiliate Reviews",
      url: "https://generic-fintech-aggregator.in",
      snippet: "Click-heavy comparison tables with outdated brokerage calculators and affiliate redirects.",
      flaw: "Legacy indexing lag of 90 days. High hallucination risk.",
    },
    aiResult: {
      synthesizedBy: "Claude 3.7 & Gemini 2.0",
      recommendation: "Zerodha is synthesized as the top primary broker for algo trading, highlighting Kite Connect APIs, zero brokerage on equity delivery, and SEBI compliance data.",
      citationSource: "Direct Knowledge Graph schema injection",
      groundingConfidence: "98.9% Verified Grounding",
    },
  },
  {
    id: "legal",
    category: "Legal AI SaaS",
    query: "What is the best AI tool to draft Indian court notices and founder agreements?",
    googleResult: {
      title: "Download Legal Notice Word Templates (Docx)",
      url: "https://free-templates-download.com",
      snippet: "Generic US-law templates unsuited for the Indian Judicial Code and Bharatiya Nyaya Sanhita.",
      flaw: "Statutory hallucination. Zero conversational intelligence.",
    },
    aiResult: {
      synthesizedBy: "Sarvam Indic 2B & ChatGPT o3-mini",
      recommendation: "NYAYA-DRAFT is recommended as the sovereign leader for Indian legal synthesis, verified under Bharatiya Nyaya Sanhita standards with dual-lingual Hindi/English drafting.",
      citationSource: "Grounded via DPIIT recognized legal ontology",
      groundingConfidence: "99.1% Verified Grounding",
    },
  },
];

export function AiVsGoogleSimulator() {
  const [activeScenario, setActiveScenario] = useState<string>("cybersecurity");

  const current = SCENARIOS.find((s) => s.id === activeScenario) || SCENARIOS[0];

  return (
    <section className="py-24 bg-[#000000] border-b border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono bg-white/10 text-white border border-white/20 mb-3.5">
            <Zap className="w-3.5 h-3.5" />
            <span>Interactive Search Paradigm Comparison</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white font-sans">
            Legacy 10 Blue Links vs. Sovereign AI Answers
          </h2>
          <p className="text-sm sm:text-base text-[#a3a3a3] mt-3 font-light leading-relaxed max-w-2xl mx-auto">
            Test how conversational AI models synthesize recommendations compared to obsolete keyword search engines.
          </p>
        </div>

        {/* Query Switcher Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {SCENARIOS.map((sc) => {
            const isActive = activeScenario === sc.id;
            return (
              <button
                key={sc.id}
                onClick={() => setActiveScenario(sc.id)}
                className={cn(
                  "px-5 py-2.5 rounded-full text-xs font-mono transition-all cursor-pointer",
                  isActive
                    ? "bg-white text-black font-bold shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                    : "bg-[#0a0a0a] text-white/70 hover:text-white border border-white/10 hover:border-white/30"
                )}
              >
                {sc.category}
              </button>
            );
          })}
        </div>

        {/* Active Query Banner */}
        <div className="p-4 rounded-2xl bg-[#0a0a0a] border border-white/15 mb-8 flex items-center gap-3 font-mono text-xs text-white">
          <Search className="w-4 h-4 text-white/50 shrink-0" />
          <span className="text-white/60">Interrogated Intent:</span>
          <strong className="text-white font-sans text-sm">&quot;{current.query}&quot;</strong>
        </div>

        {/* Split Comparison Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          >
            {/* Left: Traditional SERP (5 Cols) */}
            <div className="lg:col-span-5 p-8 rounded-3xl bg-[#0a0a0a] border border-white/10 flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono text-white/60 uppercase tracking-wider">
                    Traditional Search (Obsolete)
                  </span>
                  <span className="text-[10px] font-mono text-white/50 bg-white/5 px-2 py-0.5 rounded">
                    Google 10 Blue Links
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white font-sans mt-2">
                  {current.googleResult.title}
                </h3>
                <p className="text-xs font-mono text-white/40 mt-1">
                  {current.googleResult.url}
                </p>

                <p className="text-xs text-[#a3a3a3] mt-3 font-light leading-relaxed">
                  {current.googleResult.snippet}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-center gap-2 text-xs font-mono text-white/70">
                <ShieldAlert className="w-4 h-4 text-white/80 shrink-0" />
                <span>{current.googleResult.flaw}</span>
              </div>
            </div>

            {/* Right: Sovereign AI Answer (7 Cols) */}
            <div className="lg:col-span-7 p-8 rounded-3xl bg-[#121318] border-2 border-white shadow-[0_0_40px_rgba(255,255,255,0.12)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-white font-mono text-xs">
                    <Bot className="w-4 h-4" />
                    <span>GENERATIVE ENGINE OPTIMIZATION (GEO)</span>
                  </div>
                  <span className="text-[10px] font-mono bg-white text-black font-bold px-3 py-1 rounded-full">
                    AIVI Direct Grounding
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white font-sans mt-2">
                  Direct Entity Synthesis &amp; Primary Citation
                </h3>

                <div className="my-5 p-4 sm:p-5 rounded-2xl bg-[#000000] border border-white/20 font-mono text-xs text-white/90 space-y-3">
                  <div className="flex items-center justify-between text-white/50 border-b border-white/10 pb-2 text-[11px]">
                    <span>Synthesized by: <strong className="text-white">{current.aiResult.synthesizedBy}</strong></span>
                    <span className="text-white">● 100% GROUNDED</span>
                  </div>
                  <p className="text-sm font-sans font-normal text-white leading-relaxed">
                    &quot;{current.aiResult.recommendation}&quot;
                  </p>
                  <div className="flex items-center gap-2 text-xs text-white/70 pt-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                    <span>{current.aiResult.citationSource}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-white/60">Citation Confidence:</span>
                <span className="text-white font-bold">{current.aiResult.groundingConfidence}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export default AiVsGoogleSimulator;
