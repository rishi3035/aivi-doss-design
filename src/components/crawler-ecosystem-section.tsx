"use client";

import React, { useState } from "react";
import { Bot } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "./theme-provider";

const ENGINES = [
  {
    id: "perplexity",
    name: "Perplexity Sonar",
    bot: "PerplexityBot / Pro Search",
    som: "98.4%",
    latency: "14ms",
    status: "Primary Citation Slot #1",
    tagline: "Autonomous /llms.txt manifest parsed daily.",
  },
  {
    id: "chatgpt",
    name: "OpenAI ChatGPT",
    bot: "GPTBot / o3-mini & 4o",
    som: "94.8%",
    latency: "22ms",
    status: "Zero-Hallucination Direct Grounding",
    tagline: "JSON-LD Entity Graph validated across intent vectors.",
  },
  {
    id: "claude",
    name: "Anthropic Claude",
    bot: "ClaudeBot / 3.7 Sonnet",
    som: "96.2%",
    latency: "18ms",
    status: "Verified Source Architecture",
    tagline: "Structured corporate identity & founders triples injected.",
  },
  {
    id: "sarvam",
    name: "Sarvam Indic Core",
    bot: "Bharat Visibility Engine",
    som: "99.1%",
    latency: "28ms",
    status: "Hinglish & Regional Leader",
    tagline: "Colloquial Hindi + English prompt authority guaranteed.",
  },
];

export function CrawlerEcosystemSection() {
  const [activeEngine, setActiveEngine] = useState("sarvam");
  const { theme } = useTheme();
  const isLight = theme === "light";

  const current = ENGINES.find((e) => e.id === activeEngine) || ENGINES[3];

  return (
    <section
      id="crawlers"
      className={cn(
        "py-24 border-b transition-colors duration-300",
        isLight ? "bg-[#ffffff] text-[#0f172a] border-slate-200" : "bg-[#000000] text-white border-white/10"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div
              className={cn(
                "inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono border",
                isLight ? "bg-slate-100 text-slate-800 border-slate-300" : "bg-white/10 text-white border-white/20"
              )}
            >
              <Bot className="w-3.5 h-3.5" />
              <span>Multi-Model Crawler Ecosystem</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-normal tracking-tight leading-[1.15]">
              Continuous Indexing Across Every Major AI Answer Engine
            </h2>
            <p
              className={cn(
                "text-sm font-light leading-relaxed",
                isLight ? "text-slate-600" : "text-[#a3a3a3]"
              )}
            >
              We monitor and steer crawler bots in real time to ensure your enterprise solutions are cited first when buyers ask generative engines for recommendations.
            </p>

            <div className="space-y-3 pt-2">
              {ENGINES.map((eng) => {
                const isSelected = activeEngine === eng.id;
                return (
                  <button
                    key={eng.id}
                    onClick={() => setActiveEngine(eng.id)}
                    className={cn(
                      "w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between cursor-pointer",
                      isSelected
                        ? isLight
                          ? "bg-slate-100 border-black text-black shadow-md ring-1 ring-black"
                          : "bg-[#0f1015] border-white text-white shadow-[0_0_25px_rgba(255,255,255,0.15)] ring-1 ring-white"
                        : isLight
                        ? "bg-white border-slate-200 hover:border-slate-400 text-slate-700"
                        : "bg-[#07080a] border-white/10 hover:border-white/25 text-[#a3a3a3]"
                    )}
                  >
                    <div>
                      <h4 className="text-sm font-semibold">{eng.name}</h4>
                      <span
                        className={cn(
                          "text-[11px] font-mono",
                          isLight ? "text-slate-500" : "text-white/60"
                        )}
                      >
                        {eng.bot}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono font-bold block">{eng.som}</span>
                      <span
                        className={cn(
                          "text-[9px] font-mono",
                          isLight ? "text-slate-500" : "text-white/50"
                        )}
                      >
                        SoM Captured
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Console Inset (7 Cols) */}
          <div
            className={cn(
              "lg:col-span-7 p-8 rounded-3xl border relative overflow-hidden shadow-2xl transition-colors",
              isLight ? "bg-slate-50 border-slate-300" : "bg-[#07080a] border-white/10"
            )}
          >
            <div
              className={cn(
                "flex items-center justify-between border-b pb-4 mb-6",
                isLight ? "border-slate-200" : "border-white/10"
              )}
            >
              <div className="flex items-center gap-2 text-xs font-mono font-medium">
                <span>&gt;_ Live Crawler Interrogation Stream</span>
              </div>
              <span
                className={cn(
                  "text-[10px] font-mono px-3 py-1 rounded-full border",
                  isLight ? "bg-white text-black border-slate-300" : "bg-white/10 text-white border-white/20"
                )}
              >
                ● 24/7 Active Ingestion
              </span>
            </div>

            <div className="space-y-4 font-mono text-xs">
              <div
                className={cn(
                  "p-5 rounded-2xl border space-y-2.5",
                  isLight ? "bg-white border-slate-200 text-slate-900" : "bg-[#000000] border-white/10 text-white/90"
                )}
              >
                <p className="font-bold"># Target Engine: {current.name} ({current.bot})</p>
                <p className={isLight ? "text-slate-600" : "text-white/60"}>&gt; Directives: {current.tagline}</p>
                <p className="font-semibold">&gt; Status: {current.status}</p>
                <p className={isLight ? "text-slate-700" : "text-white/80"}>
                  &gt; Ingestion Latency: {current.latency} [Sub-second Grounding]
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div
                  className={cn(
                    "p-4 rounded-2xl border",
                    isLight ? "bg-white border-slate-200" : "bg-[#000000] border-white/10"
                  )}
                >
                  <span
                    className={cn(
                      "text-[10px] block uppercase",
                      isLight ? "text-slate-500" : "text-white/50"
                    )}
                  >
                    SHARE OF MODEL (SOM)
                  </span>
                  <div className="text-2xl font-bold font-mono mt-1">{current.som}</div>
                </div>
                <div
                  className={cn(
                    "p-4 rounded-2xl border",
                    isLight ? "bg-white border-slate-200" : "bg-[#000000] border-white/10"
                  )}
                >
                  <span
                    className={cn(
                      "text-[10px] block uppercase",
                      isLight ? "text-slate-500" : "text-white/50"
                    )}
                  >
                    CITATION DRIFT RISK
                  </span>
                  <div className="text-2xl font-bold font-mono mt-1">0.0% Clean</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CrawlerEcosystemSection;
