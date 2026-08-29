"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Bot, ShieldAlert, CheckCircle2, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "./theme-provider";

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
  const { theme } = useTheme();
  const isLight = theme === "light";

  const current = SCENARIOS.find((s) => s.id === activeScenario) || SCENARIOS[0];

  return (
    <section
      className={cn(
        "py-28 border-b relative overflow-hidden transition-colors duration-300",
        isLight ? "bg-[#ffffff] text-[#0f172a] border-slate-200" : "bg-[#000000] text-white border-white/10"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className={cn(
              "inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase border mb-4",
              isLight ? "bg-slate-100 text-slate-800 border-slate-300" : "bg-white/10 text-white border-white/20"
            )}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Search Paradigm Shift</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-serif font-normal tracking-tight leading-[1.1]">
            Legacy 10 Blue Links vs. Sovereign AI Answers
          </h2>
          <p
            className={cn(
              "text-base sm:text-lg mt-4 font-light leading-relaxed max-w-2xl mx-auto",
              isLight ? "text-slate-600" : "text-[#a3a3a3]"
            )}
          >
            Test how conversational AI models synthesize recommendations compared to obsolete keyword search engines.
          </p>
        </div>

        {/* Query Switcher Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-12">
          {SCENARIOS.map((sc) => {
            const isActive = activeScenario === sc.id;
            return (
              <button
                key={sc.id}
                onClick={() => setActiveScenario(sc.id)}
                className={cn(
                  "px-6 py-3 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer shadow-sm",
                  isActive
                    ? isLight
                      ? "bg-black text-white font-bold shadow-md"
                      : "bg-white text-black font-bold shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                    : isLight
                    ? "bg-slate-100 text-slate-700 hover:text-black border border-slate-300"
                    : "bg-[#0a0a0a] text-white/70 hover:text-white border border-white/10 hover:border-white/30"
                )}
              >
                {sc.category}
              </button>
            );
          })}
        </div>

        {/* Active Query Banner */}
        <div
          className={cn(
            "p-5 rounded-2xl border mb-10 flex items-center gap-4 font-mono text-sm",
            isLight ? "bg-slate-100 border-slate-300 text-slate-900" : "bg-[#0a0a0a] border-white/15 text-white"
          )}
        >
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <span className={isLight ? "text-slate-500" : "text-white/60"}>Interrogated Intent:</span>
          <strong className="font-sans text-base font-medium">&quot;{current.query}&quot;</strong>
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
            <div
              className={cn(
                "lg:col-span-5 p-8 sm:p-10 rounded-3xl border flex flex-col justify-between shadow-xl transition-colors",
                isLight ? "bg-slate-50 border-slate-300 text-slate-900" : "bg-[#0a0a0a] border-white/10 text-white"
              )}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={cn(
                      "text-xs font-mono uppercase tracking-widest",
                      isLight ? "text-slate-500" : "text-white/60"
                    )}
                  >
                    Traditional Search (Obsolete)
                  </span>
                  <span
                    className={cn(
                      "text-xs font-mono px-3 py-1 rounded-full border",
                      isLight ? "bg-white text-slate-700 border-slate-300" : "bg-white/5 text-white/50 border-white/10"
                    )}
                  >
                    Google 10 Blue Links
                  </span>
                </div>

                <h3 className="text-xl font-serif font-medium mt-3">{current.googleResult.title}</h3>
                <p className="text-xs font-mono text-slate-400 mt-1">{current.googleResult.url}</p>

                <p
                  className={cn(
                    "text-sm mt-4 font-light leading-relaxed",
                    isLight ? "text-slate-600" : "text-[#a3a3a3]"
                  )}
                >
                  {current.googleResult.snippet}
                </p>
              </div>

              <div
                className={cn(
                  "mt-8 pt-4 border-t p-4 rounded-xl border flex items-center gap-3 text-xs font-mono",
                  isLight
                    ? "bg-white border-slate-200 text-slate-700"
                    : "bg-white/[0.03] border-white/10 text-white/70"
                )}
              >
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{current.googleResult.flaw}</span>
              </div>
            </div>

            {/* Right: Sovereign AI Answer (7 Cols) */}
            <div
              className={cn(
                "lg:col-span-7 p-8 sm:p-10 rounded-3xl border-2 flex flex-col justify-between shadow-2xl transition-colors",
                isLight
                  ? "bg-slate-900 text-white border-black"
                  : "bg-[#121318] text-white border-white shadow-[0_0_40px_rgba(255,255,255,0.12)]"
              )}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 font-mono text-xs tracking-wider uppercase">
                    <Bot className="w-4 h-4" />
                    <span>GENERATIVE ENGINE OPTIMIZATION (GEO)</span>
                  </div>
                  <span className="text-xs font-mono bg-white text-black font-bold px-3.5 py-1 rounded-full uppercase tracking-wide">
                    AIVI Direct Grounding
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif font-normal mt-3">
                  Direct Entity Synthesis &amp; Primary Citation
                </h3>

                <div className="my-6 p-6 rounded-2xl bg-[#000000] border border-white/20 font-mono text-sm text-white/90 space-y-4 shadow-inner">
                  <div className="flex items-center justify-between text-white/50 border-b border-white/10 pb-2 text-xs">
                    <span>Synthesized by: <strong className="text-white">{current.aiResult.synthesizedBy}</strong></span>
                    <span className="text-white">● 100% GROUNDED</span>
                  </div>
                  <p className="text-base font-sans font-light text-white leading-relaxed">
                    &quot;{current.aiResult.recommendation}&quot;
                  </p>
                  <div className="flex items-center gap-2 text-xs text-white/80 pt-1">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                    <span>{current.aiResult.citationSource}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-white/60">Citation Confidence:</span>
                <span className="text-white font-bold text-sm">{current.aiResult.groundingConfidence}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export default AiVsGoogleSimulator;
