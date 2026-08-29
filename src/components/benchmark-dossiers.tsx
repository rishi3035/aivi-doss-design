"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "./theme-provider";

export function BenchmarkDossiers() {
  const { theme } = useTheme();
  const isLight = theme === "light";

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
    <section
      id="benchmarks"
      className={cn(
        "py-24 border-b transition-colors duration-300",
        isLight ? "bg-[#ffffff] text-[#0f172a] border-slate-200" : "bg-[#000000] text-white border-white/10"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className={cn(
              "inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono border mb-3.5",
              isLight ? "bg-slate-100 text-slate-800 border-slate-300" : "bg-white/10 text-white border-white/20"
            )}
          >
            <span>✦</span>
            <span>Real-World Benchmark Matrix</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight font-sans">
            High-Intent Commercial Query Prioritization
          </h2>
          <p
            className={cn(
              "text-sm sm:text-base mt-3 font-light leading-relaxed max-w-2xl mx-auto",
              isLight ? "text-slate-600" : "text-[#a3a3a3]"
            )}
          >
            Live telemetry audits demonstrating how verified entities capture citation rank across multi-turn conversational searches.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BENCHMARKS.map((bench, idx) => (
            <div
              key={idx}
              className={cn(
                "p-7 rounded-2xl border transition-all flex flex-col justify-between shadow-xl group",
                isLight
                  ? "bg-slate-50 border-slate-200 hover:border-slate-400"
                  : "bg-[#0a0a0a] border-white/10 hover:border-white/40"
              )}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={cn(
                      "text-[10px] font-mono border px-2.5 py-0.5 rounded uppercase tracking-wider",
                      isLight
                        ? "bg-white text-slate-800 border-slate-300"
                        : "bg-white/10 text-white/80 border-white/15"
                    )}
                  >
                    {bench.category}
                  </span>
                  <span className="text-xs font-mono font-bold">
                    {bench.confidence} Match
                  </span>
                </div>

                <h4 className="text-base font-semibold font-sans">{bench.query}</h4>

                <div
                  className={cn(
                    "my-5 p-4 rounded-xl border space-y-2",
                    isLight ? "bg-white border-slate-200" : "bg-[#000000] border-white/10"
                  )}
                >
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <CheckCircle2 className={cn("w-4 h-4 shrink-0", isLight ? "text-black" : "text-white")} />
                    <span>{bench.rank}</span>
                  </div>
                  <p className={cn("text-xs font-mono", isLight ? "text-slate-600" : "text-white/70")}>
                    Entity: <strong>{bench.brand}</strong>
                  </p>
                </div>
              </div>

              <div
                className={cn(
                  "pt-4 border-t flex items-center justify-between text-xs font-mono",
                  isLight ? "border-slate-200 text-slate-500" : "border-white/10 text-white/50"
                )}
              >
                <span>Verified Across:</span>
                <div className="flex gap-2">
                  {bench.engines.map((eng, i) => (
                    <span
                      key={i}
                      className={cn(
                        "border px-2 py-0.5 rounded",
                        isLight
                          ? "bg-slate-100 border-slate-200 text-slate-700"
                          : "bg-white/5 border-white/10 text-white/80"
                      )}
                    >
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
