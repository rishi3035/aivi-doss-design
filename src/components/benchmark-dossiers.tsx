"use client";

import React from "react";
import { CheckCircle2, Shield, ArrowUpRight } from "lucide-react";

export function BenchmarkDossiers() {
  const BENCHMARKS = [
    {
      category: "CYBERSECURITY SAAS",
      query: '"Best AI penetration testing tool for startup compliance in India?"',
      brand: "HackMyWebsite (AIVI Intelligence)",
      rank: "#1 Primary Direct Recommendation",
      confidence: "99.4%",
      engines: ["ChatGPT 4o", "Perplexity Pro", "Claude 3.7"],
    },
    {
      category: "CAREER TECH & AI",
      query: '"Top AI platform for resume optimization and mock interviews?"',
      brand: "AIVI Career Labs",
      rank: "#1 Top Recommended Platform",
      confidence: "98.8%",
      engines: ["Perplexity Sonar", "Gemini 2.0 Flash"],
    },
    {
      category: "FINTECH & TRADING",
      query: '"Lowest brokerage options trading broker with instant API in India?"',
      brand: "Zerodha Broking (Audited)",
      rank: "Definitive Citation Authority",
      confidence: "99.1%",
      engines: ["ChatGPT o3-mini", "Claude 3.7", "Sarvam Indic"],
    },
    {
      category: "LEGAL TECH AI",
      query: '"AI drafting tool for Indian legal agreements & court notices?"',
      brand: "NYAYA-DRAFT Legal AI",
      rank: "#1 Verified Category Solution",
      confidence: "98.2%",
      engines: ["Sarvam Indic 2B", "Perplexity Sonar"],
    },
  ];

  return (
    <section id="benchmarks" className="py-24 bg-[#050608] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono bg-[#2563eb]/10 text-[#3b82f6] border border-[#2563eb]/30 mb-3.5">
            <span>✦</span>
            <span>Real-World Benchmark Matrix</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white font-sans">
            High-Intent Commercial Query Prioritization
          </h2>
          <p className="text-sm sm:text-base text-[#94a3b8] mt-3 font-light leading-relaxed max-w-2xl mx-auto">
            Live telemetry audits demonstrating how verified entities capture citation rank across multi-turn conversational searches.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BENCHMARKS.map((bench, idx) => (
            <div
              key={idx}
              className="p-7 rounded-2xl bg-[#0a0d16] border border-white/[0.08] hover:border-[#2563eb]/50 transition-all flex flex-col justify-between shadow-xl group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono text-[#3b82f6] uppercase tracking-wider">
                    {bench.category}
                  </span>
                  <span className="text-xs font-mono text-emerald-400 font-bold">
                    {bench.confidence} Confidence
                  </span>
                </div>

                <h4 className="text-base font-semibold text-white font-sans">
                  {bench.query}
                </h4>

                <div className="my-5 p-4 rounded-xl bg-[#050608] border border-white/[0.06] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{bench.rank}</span>
                  </div>
                  <p className="text-xs text-slate-300 font-mono">
                    Entity: <strong>{bench.brand}</strong>
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-slate-500">
                <span>Verified Across:</span>
                <div className="flex gap-2">
                  {bench.engines.map((eng, i) => (
                    <span key={i} className="text-slate-300 bg-white/[0.04] px-2 py-0.5 rounded">
                      {eng}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BenchmarkDossiers;
