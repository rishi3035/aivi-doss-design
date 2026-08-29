"use client";

import React, { useState } from "react";
import { Bot, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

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
  const [activeEngine, setActiveEngine] = useState("perplexity");

  const current = ENGINES.find((e) => e.id === activeEngine) || ENGINES[0];

  return (
    <section id="crawlers" className="py-24 bg-[#000000] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Engine Selector */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono bg-white/10 text-white border border-white/20">
              <Bot className="w-3.5 h-3.5" />
              <span>Multi-Model Crawler Ecosystem</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-sans">
              Continuous Indexing Across Every Major AI Answer Engine
            </h2>
            <p className="text-sm text-[#a3a3a3] font-light leading-relaxed">
              We monitor and steer crawler bots in real time to ensure your enterprise solutions are cited first when buyers ask generative engines for recommendations.
            </p>

            <div className="space-y-3 pt-2">
              {ENGINES.map((eng) => (
                <button
                  key={eng.id}
                  onClick={() => setActiveEngine(eng.id)}
                  className={cn(
                    "w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between cursor-pointer",
                    activeEngine === eng.id
                      ? "bg-[#141414] border-white text-white shadow-[0_0_25px_rgba(255,255,255,0.15)]"
                      : "bg-[#0a0a0a] border-white/10 hover:border-white/25 text-[#a3a3a3]"
                  )}
                >
                  <div>
                    <h4 className="text-sm font-semibold text-white">{eng.name}</h4>
                    <span className="text-[11px] font-mono text-white/60">{eng.bot}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-white block">
                      {eng.som}
                    </span>
                    <span className="text-[9px] font-mono text-white/50">SoM Captured</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Live Telemetry Cockpit */}
          <div className="lg:col-span-7 p-8 rounded-3xl bg-[#0a0a0a] border border-white/10 relative overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div className="flex items-center gap-2 text-xs font-mono text-white">
                <Terminal className="w-4 h-4 text-white" />
                <span>Live Crawler Interrogation Stream</span>
              </div>
              <span className="text-[10px] font-mono text-white bg-white/10 border border-white/20 px-2.5 py-1 rounded-full">
                ● 24/7 Active Ingestion
              </span>
            </div>

            <div className="space-y-4 font-mono text-xs text-white/90">
              <div className="p-4 rounded-xl bg-[#000000] border border-white/10 space-y-2">
                <p className="text-white font-semibold"># Target Engine: {current.name} ({current.bot})</p>
                <p className="text-white/60">&gt; Directives: {current.tagline}</p>
                <p className="text-white">&gt; Status: {current.status}</p>
                <p className="text-white/80">&gt; Ingestion Latency: {current.latency} [Sub-second Grounding]</p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-[#000000] border border-white/10">
                  <span className="text-[10px] text-white/50 block uppercase">Share of Model (SoM)</span>
                  <div className="text-xl font-bold text-white font-mono mt-1">{current.som}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#000000] border border-white/10">
                  <span className="text-[10px] text-white/50 block uppercase">Citation Drift Risk</span>
                  <div className="text-xl font-bold text-white font-mono mt-1">0.0% Clean</div>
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
