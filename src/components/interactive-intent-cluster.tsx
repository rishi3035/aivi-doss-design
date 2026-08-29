"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Bot } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "./theme-provider";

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
  const { theme } = useTheme();
  const isLight = theme === "light";

  const current = CLUSTERS.find((c) => c.id === activeCluster) || CLUSTERS[0];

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
            <Sparkles className="w-3.5 h-3.5" />
            <span>Conversational Query Clusters</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-serif font-normal tracking-tight leading-[1.1]">
            Autonomous Prompt Intent Clusters
          </h2>
          <p
            className={cn(
              "text-base sm:text-lg mt-4 font-light leading-relaxed max-w-2xl mx-auto",
              isLight ? "text-slate-600" : "text-[#a3a3a3]"
            )}
          >
            Group, track, and dominate thousands of multi-turn conversational searches that legacy keyword indexers miss entirely.
          </p>
        </div>

        {/* Cluster Tabs Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-12">
          {CLUSTERS.map((cluster) => {
            const isActive = activeCluster === cluster.id;
            return (
              <button
                key={cluster.id}
                onClick={() => setActiveCluster(cluster.id)}
                className={cn(
                  "px-6 py-3 rounded-full text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2.5 cursor-pointer shadow-sm",
                  isActive
                    ? isLight
                      ? "bg-black text-white font-bold shadow-md"
                      : "bg-white text-black font-bold shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                    : isLight
                    ? "bg-slate-100 text-slate-700 hover:text-black border border-slate-300"
                    : "bg-[#0a0a0a] text-white/70 hover:text-white border border-white/10 hover:border-white/30"
                )}
              >
                <span>{cluster.category}</span>
                <span
                  className={cn(
                    "text-[11px] px-2.5 py-0.5 rounded-full font-mono font-medium",
                    isActive
                      ? isLight
                        ? "bg-white text-black"
                        : "bg-black text-white"
                      : isLight
                      ? "bg-slate-200 text-slate-800"
                      : "bg-white/10 text-white/80"
                  )}
                >
                  {cluster.queryCount} queries
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Cluster Interactive Dashboard Card */}
        <div
          className={cn(
            "p-8 sm:p-10 rounded-3xl border shadow-2xl transition-colors",
            isLight ? "bg-slate-50 border-slate-300" : "bg-[#0a0a0a] border-white/15"
          )}
        >
          {/* Top Meta Stats Row */}
          <div
            className={cn(
              "grid grid-cols-1 sm:grid-cols-3 gap-5 pb-8 mb-8 border-b",
              isLight ? "border-slate-200" : "border-white/10"
            )}
          >
            <div
              className={cn(
                "p-5 rounded-2xl border",
                isLight ? "bg-white border-slate-200" : "bg-[#000000] border-white/10"
              )}
            >
              <span
                className={cn(
                  "text-xs font-mono uppercase tracking-wider block",
                  isLight ? "text-slate-500" : "text-white/50"
                )}
              >
                AI Overview Trigger Rate
              </span>
              <div className="text-3xl font-serif font-normal mt-2">{current.aiTriggerRate}</div>
            </div>

            <div
              className={cn(
                "p-5 rounded-2xl border",
                isLight ? "bg-white border-slate-200" : "bg-[#000000] border-white/10"
              )}
            >
              <span
                className={cn(
                  "text-xs font-mono uppercase tracking-wider block",
                  isLight ? "text-slate-500" : "text-white/50"
                )}
              >
                Multi-Model Consensus Score
              </span>
              <div className="text-3xl font-serif font-normal mt-2">{current.consensusScore}</div>
            </div>

            <div
              className={cn(
                "p-5 rounded-2xl border flex items-center justify-between",
                isLight ? "bg-white border-slate-200" : "bg-[#000000] border-white/10"
              )}
            >
              <div>
                <span
                  className={cn(
                    "text-xs font-mono uppercase tracking-wider block",
                    isLight ? "text-slate-500" : "text-white/50"
                  )}
                >
                  Category Status
                </span>
                <div className="text-3xl font-serif font-normal mt-2">{current.status}</div>
              </div>
              <span className={cn("w-3.5 h-3.5 rounded-full animate-pulse", isLight ? "bg-black" : "bg-white")} />
            </div>
          </div>

          {/* Prompts Telemetry Table */}
          <div className="space-y-4">
            <span
              className={cn(
                "text-xs font-mono uppercase tracking-widest block mb-2",
                isLight ? "text-slate-600" : "text-white/70"
              )}
            >
              Live Prompt Interrogation Telemetry:
            </span>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-3.5"
              >
                {current.prompts.map((p, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "p-5 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-sm",
                      isLight
                        ? "bg-white border-slate-200 hover:border-slate-400 shadow-sm"
                        : "bg-[#000000] border-white/10 hover:border-white/30"
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={cn(
                          "p-2.5 rounded-xl mt-0.5",
                          isLight ? "bg-slate-100 text-black" : "bg-white/10 text-white"
                        )}
                      >
                        <Bot className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-base font-sans font-medium">{p.query}</p>
                        <span
                          className={cn(
                            "text-xs mt-1 block",
                            isLight ? "text-slate-500" : "text-white/50"
                          )}
                        >
                          Target Engine: <strong className="font-semibold">{p.targetModel}</strong>
                        </span>
                      </div>
                    </div>

                    <div
                      className={cn(
                        "flex items-center gap-5 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-3 sm:pt-0",
                        isLight ? "border-slate-200" : "border-white/10"
                      )}
                    >
                      <div className="text-right">
                        <span
                          className={cn(
                            "text-[10px] uppercase tracking-wider block",
                            isLight ? "text-slate-500" : "text-white/50"
                          )}
                        >
                          Citation Slot
                        </span>
                        <span className="font-bold text-sm">{p.citationSlot}</span>
                      </div>
                      <div
                        className={cn(
                          "p-2.5 rounded-xl border font-bold text-xs tracking-wider",
                          isLight ? "bg-slate-100 border-slate-300 text-black" : "bg-white/10 border-white/20 text-white"
                        )}
                      >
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
