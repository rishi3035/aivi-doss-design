"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "./theme-provider";

export function OperationsCloudMatrix() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const MODULES = [
    {
      badge: "KNOWLEDGE GRAPH INGESTION",
      title: "Semantic Entity Schema Injection",
      desc: "Transform website architecture into structured machine-readable knowledge triples that OpenAI & Anthropic crawler spiders ingest directly.",
      metric: "100% Entity Coverage",
      specs: [
        "Automated JSON-LD Knowledge Graph generation",
        "Direct crawler path for GPTBot & PerplexityBot",
        "Zero-hallucination guarantee for pricing and founders",
      ],
    },
    {
      badge: "PROMPT REVERSE ENGINEERING",
      title: "Category Steal Alerts",
      desc: "Instant notifications whenever a competitor gains a citation slot in ChatGPT or Perplexity for your primary commercial keywords.",
      metric: "< 24hr Drift Detection",
      specs: [
        "10,000+ daily conversational query variations tested",
        "Real-time competitor displacement webhooks & Slack alerts",
        "Automated prompt remediation blueprints",
      ],
    },
    {
      badge: "BHARAT DUAL-LINGUAL AI",
      title: "Hinglish & Vernacular BVI Auditing",
      desc: "First-in-class multi-engine scanner evaluating Hindi and Hinglish conversational queries using Sarvam AI Indic models.",
      metric: "14+ Indic Dialects",
      specs: [
        "Tier-2 & Tier-3 regional colloquial intent mapping",
        "Dual-lingual authority validation on Sarvam 2B",
        "DPIIT recognized entity knowledge validation",
      ],
    },
  ];

  return (
    <section
      id="matrix"
      className={cn(
        "py-28 border-b transition-colors duration-300",
        isLight ? "bg-[#ffffff] text-[#0f172a] border-slate-200" : "bg-[#000000] text-white border-white/10"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className={cn(
              "inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase border mb-4",
              isLight ? "bg-slate-100 text-slate-800 border-slate-300" : "bg-white/10 text-white border-white/20"
            )}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Operations Cloud Platform</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-serif font-normal tracking-tight leading-[1.1]">
            Deep Ingestion &amp; Prompt Engineering
          </h2>
          <p
            className={cn(
              "text-base sm:text-lg mt-4 font-light leading-relaxed max-w-2xl mx-auto",
              isLight ? "text-slate-600" : "text-[#a3a3a3]"
            )}
          >
            Engineered for growth and engineering teams to govern how machine-learning models index, synthesize, and recommend brand entities.
          </p>
        </div>

        {/* 3 Modular Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MODULES.map((mod, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              className={cn(
                "p-8 sm:p-10 rounded-3xl border transition-all duration-300 flex flex-col justify-between shadow-2xl group",
                isLight
                  ? "bg-slate-50 border-slate-200 hover:border-slate-400"
                  : "bg-[#0a0a0a] border-white/10 hover:border-white/40"
              )}
            >
              <div>
                <span
                  className={cn(
                    "text-xs font-mono border px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-6",
                    isLight
                      ? "bg-white text-slate-800 border-slate-300"
                      : "bg-white/10 text-white/80 border-white/15"
                  )}
                >
                  {mod.badge}
                </span>

                <h3 className="text-2xl font-serif font-normal">{mod.title}</h3>
                <p
                  className={cn(
                    "text-sm sm:text-base mt-4 font-light leading-relaxed",
                    isLight ? "text-slate-600" : "text-[#a3a3a3]"
                  )}
                >
                  {mod.desc}
                </p>

                <div
                  className={cn(
                    "space-y-3.5 my-8 pt-6 border-t",
                    isLight ? "border-slate-200" : "border-white/10"
                  )}
                >
                  {mod.specs.map((spec, i) => (
                    <div
                      key={i}
                      className={cn(
                        "flex items-start gap-3 text-sm font-light",
                        isLight ? "text-slate-700" : "text-white/90"
                      )}
                    >
                      <CheckCircle2
                        className={cn(
                          "w-4 h-4 shrink-0 mt-0.5",
                          isLight ? "text-black" : "text-white"
                        )}
                      />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={cn(
                  "pt-6 border-t flex items-center justify-between text-xs font-mono tracking-wider",
                  isLight ? "border-slate-200" : "border-white/10"
                )}
              >
                <span className={isLight ? "text-slate-500" : "text-white/50"}>Benchmark:</span>
                <span className="font-bold text-sm">{mod.metric}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OperationsCloudMatrix;
