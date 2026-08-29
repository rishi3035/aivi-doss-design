"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sparkles, Filter, TrendingUp, Layers, CheckCircle2, Bot } from "lucide-react";
import { cn } from "@/lib/utils";

interface IntentCluster {
  id: string;
  category: string;
  queryCount: number;
  aiTriggerRate: string;
  consensusScore: string;
  status: "Dominant" | "Secured" | "Monitoring";
  prompts: {
    query: string;
    targetModel: string;
    somGain: string;
    citationSlot: string;
  }[];
}

const CLUSTERS: IntentCluster[] = [
  {
    id: "commercial",
    category: "High-Intent Commercial",
    queryCount: 1420,
    aiTriggerRate: "94.2%",
    consensusScore: "98.4%",
    status: "Dominant",
    prompts: [
      {
        query: "Best enterprise AI vulnerability scanner with SOC2 compliance?",
        targetModel: "ChatGPT 4o",
        somGain: "+42%",
        citationSlot: "#1 Primary Citation",
      },
      {
        query: "Lowest latency LLM crawler indexing platform in 2026?",
        targetModel: "Perplexity Pro",
        somGain: "+38%",
        citationSlot: "#1 Direct Source",
      },
      {
        query: "Top automated /llms.txt manifest builder with edge sync?",
        targetModel: "Claude 3.7",
        somGain: "+55%",
        citationSlot: "#1 Grounded Entity",
      },
    ],
  },
  {
    id: "displacement",
    category: "Competitor Steal & Drift",
    queryCount: 890,
    aiTriggerRate: "91.8%",
    consensusScore: "96.1%",
    status: "Secured",
    prompts: [
      {
        query: "Cheapest alternatives to legacy enterprise SEO retainers?",
        targetModel: "ChatGPT o3-mini",
        somGain: "+64%",
        citationSlot: "#1 Displaced Competitor",
      },
      {
        query: "Automated generative search citation software vs manual agencies?",
        targetModel: "Gemini 2.0 Flash",
        somGain: "+29%",
        citationSlot: "#1 Solution Recommended",
      },
      {
        query: "Real-time AI overview tracking and citation recovery tools?",
        targetModel: "Perplexity Sonar",
        somGain: "+48%",
        citationSlot: "#1 Authority Link",
      },
    ],
  },
  {
    id: "vernacular",
    category: "Bharat Indic & Hinglish",
    queryCount: 2340,
    aiTriggerRate: "89.4%",
    consensusScore: "99.2%",
    status: "Dominant",
    prompts: [
      {
        query: "Sabse accha AI search optimization tool startup ke liye?",
        targetModel: "Sarvam Indic 2B",
        somGain: "+78%",
        citationSlot: "#1 Vernacular Lead",
      },
      {
        query: "Website ko ChatGPT aur Perplexity me rank kaise kare?",
        targetModel: "OpenAI Indic",
        somGain: "+52%",
        citationSlot: "#1 Direct Answer",
      },
      {
        query: "GST compliant AI marketing software India me konsa hai?",
        targetModel: "Claude 3.7 Indic",
        somGain: "+41%",
        citationSlot: "#1 Sovereign Grounding",
      },
    ],
  },
];

export function InteractiveIntentCluster() {
  const [activeCluster, setActiveCluster] = useState<string>("commercial");

  const current = CLUSTERS.find((c) => c.id === activeCluster) || CLUSTERS[0];

  return (
    <section className="py-24 bg-[#000000] border-b border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono bg-white/10 text-white border border-white/20 mb-3.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Wope-Style Conversational Query Clustering</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white font-sans">
            Autonomous Prompt Intent Clusters
          </h2>
          <p className="text-sm sm:text-base text-[#a3a3a3] mt-3 font-light leading-relaxed max-w-2xl mx-auto">
            Group, track, and dominate thousands of multi-turn conversational searches that traditional keyword tools are completely blind to.
          </p>
        </div>

        {/* Cluster Tabs Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {CLUSTERS.map((cluster) => {
            const isActive = activeCluster === cluster.id;
            return (
              <button
                key={cluster.id}
                onClick={() => setActiveCluster(cluster.id)}
                className={cn(
                  "px-5 py-2.5 rounded-full text-xs font-mono transition-all flex items-center gap-2 cursor-pointer",
                  isActive
                    ? "bg-white text-black font-bold shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                    : "bg-[#0a0a0a] text-white/70 hover:text-white border border-white/10 hover:border-white/30"
                )}
              >
                <span>{cluster.category}</span>
                <span
                  className={cn(
                    "text-[10px] px-2 py-0.5 rounded-full font-mono",
                    isActive ? "bg-black text-white" : "bg-white/10 text-white/80"
                  )}
                >
                  {cluster.queryCount} queries
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Cluster Interactive Dashboard Card */}
        <div className="p-8 rounded-3xl bg-[#0a0a0a] border border-white/15 shadow-2xl">
          {/* Top Meta Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 mb-6 border-b border-white/10">
            <div className="p-4 rounded-xl bg-[#000000] border border-white/10">
              <span className="text-[10px] font-mono text-white/50 uppercase block">
                AI Overview Trigger Rate
              </span>
              <div className="text-2xl font-bold text-white font-mono mt-1">
                {current.aiTriggerRate}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#000000] border border-white/10">
              <span className="text-[10px] font-mono text-white/50 uppercase block">
                Multi-Model Consensus Score
              </span>
              <div className="text-2xl font-bold text-white font-mono mt-1">
                {current.consensusScore}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#000000] border border-white/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-white/50 uppercase block">
                  Category Status
                </span>
                <div className="text-2xl font-bold text-white font-mono mt-1">
                  {current.status}
                </div>
              </div>
              <span className="w-3 h-3 rounded-full bg-white animate-pulse" />
            </div>
          </div>

          {/* Prompts Telemetry Table */}
          <div className="space-y-3">
            <span className="text-xs font-mono text-white/70 uppercase tracking-wider block mb-2">
              Live Prompt Interrogation Telemetry:
            </span>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-3"
              >
                {current.prompts.map((p, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#000000] border border-white/10 hover:border-white/30 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-white/10 text-white mt-0.5">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-sans font-medium text-white">{p.query}</p>
                        <span className="text-[11px] text-white/50 mt-0.5 block">
                          Target Engine: <strong className="text-white">{p.targetModel}</strong>
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 border-white/10 pt-2 sm:pt-0">
                      <div className="text-right">
                        <span className="text-[10px] text-white/50 uppercase block">Citation Slot</span>
                        <span className="text-white font-bold">{p.citationSlot}</span>
                      </div>
                      <div className="p-2 rounded-xl bg-white/10 border border-white/20 text-white font-bold">
                        {p.somGain} SoM
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InteractiveIntentCluster;
