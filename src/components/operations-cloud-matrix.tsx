"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function OperationsCloudMatrix() {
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
    <section id="matrix" className="py-24 bg-[#000000] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono bg-white/10 text-white border border-white/20 mb-3.5">
            <span>✦</span>
            <span>Operations Cloud Platform</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white font-sans">
            Deep Ingestion &amp; Prompt Engineering Modules
          </h2>
          <p className="text-sm sm:text-base text-[#a3a3a3] mt-3 font-light leading-relaxed max-w-2xl mx-auto">
            Engineered for growth and engineering teams to govern how machine-learning models index, synthesize, and recommend brand entities.
          </p>
        </div>

        {/* 3 Modular Columns in Pure Monochrome Black & White */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MODULES.map((mod, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              className="p-8 rounded-2xl bg-[#0a0a0a] border border-white/10 hover:border-white/40 transition-all duration-300 flex flex-col justify-between shadow-2xl group"
            >
              <div>
                <span className="text-[10px] font-mono text-white/80 bg-white/10 border border-white/15 px-2.5 py-0.5 rounded uppercase tracking-wider inline-block mb-4">
                  {mod.badge}
                </span>

                <h3 className="text-xl font-bold text-white group-hover:text-white transition-colors font-sans">
                  {mod.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#a3a3a3] mt-3 font-light leading-relaxed">
                  {mod.desc}
                </p>

                <div className="space-y-2.5 my-6 pt-4 border-t border-white/10">
                  {mod.specs.map((spec, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-white/90 font-light">
                      <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-white/50">Benchmark:</span>
                <span className="text-white font-bold">{mod.metric}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OperationsCloudMatrix;
