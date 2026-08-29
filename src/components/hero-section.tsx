"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "./theme-provider";

interface HeroSectionProps {
  onOpenAudit: () => void;
}

export function HeroSection({ onOpenAudit }: HeroSectionProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section
      className={cn(
        "relative min-h-[92vh] flex flex-col justify-center bg-doss-grid overflow-hidden pt-36 sm:pt-40 lg:pt-44 pb-24 lg:pb-32 transition-colors duration-300",
        isLight ? "bg-[#ffffff] text-[#0f172a]" : "bg-[#000000] text-white"
      )}
    >
      {/* Subtle Luxury Ambient Glow */}
      <div
        className={cn(
          "absolute top-1/3 right-1/4 w-[700px] h-[700px] blur-[180px] rounded-full pointer-events-none",
          isLight ? "bg-slate-200/40" : "bg-white/[0.03]"
        )}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Luxury Grand Headline, Narrative & CTA (6 Cols) */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase border",
                isLight ? "bg-slate-100 text-slate-800 border-slate-300" : "bg-white/10 text-white border-white/20"
              )}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sovereign Search Intelligence</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "text-5xl sm:text-6xl lg:text-[74px] font-serif font-normal tracking-[-0.03em] leading-[1.04]",
                isLight ? "text-[#0f172a]" : "text-white"
              )}
            >
              AIVI Operations Cloud <br />
              is the <span className="italic font-light">GEO evolved.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "text-lg sm:text-xl font-light leading-relaxed max-w-xl",
                isLight ? "text-slate-600" : "text-[#a3a3a3]"
              )}
            >
              Our Sovereign AI Visibility Platform powers autonomous citation dominance for enterprise category leaders across ChatGPT, Perplexity, Claude &amp; Gemini.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="pt-3 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={onOpenAudit}
                className={cn(
                  "px-8 py-4 rounded-full text-sm font-semibold tracking-wide uppercase transition-all shadow-lg hover:scale-105 cursor-pointer font-mono",
                  isLight
                    ? "bg-black text-white hover:bg-slate-800 shadow-slate-300"
                    : "bg-white text-black hover:bg-[#e5e5e5] shadow-[0_0_30px_rgba(255,255,255,0.25)]"
                )}
              >
                Book a demo
              </button>
              <a
                href="#matrix"
                className={cn(
                  "px-7 py-4 rounded-full border text-sm font-mono uppercase tracking-wide transition-all",
                  isLight
                    ? "bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-900"
                    : "bg-white/[0.05] hover:bg-white/[0.1] text-white border-white/15"
                )}
              >
                Explore Platform
              </a>
            </motion.div>
          </div>

          {/* Right Column: Luxury 3D Isometric Stack in Pure Monochrome with Wireframe Globe */}
          <div className="lg:col-span-6 flex items-center justify-center relative min-h-[500px] mt-8 lg:mt-0">
            <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center pt-8">
              {/* Center Coordinate Axis Lines */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                <div className={cn("w-full h-px", isLight ? "bg-black/30" : "bg-white/40")} />
                <div className={cn("h-full w-px absolute", isLight ? "bg-black/30" : "bg-white/40")} />
              </div>

              {/* Dashed Orbital Ellipse */}
              <svg
                className="absolute w-[460px] h-[260px] pointer-events-none opacity-30 -rotate-12"
                viewBox="0 0 460 260"
              >
                <ellipse
                  cx="230"
                  cy="130"
                  rx="210"
                  ry="110"
                  fill="none"
                  stroke={isLight ? "#000000" : "#ffffff"}
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
              </svg>

              {/* Floating Wireframe Globe Top */}
              <motion.div
                animate={{
                  y: [-5, 5, -5],
                  rotate: [0, 360],
                }}
                transition={{
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                }}
                className={cn(
                  "absolute top-2 z-30 w-26 h-26 rounded-full border backdrop-blur-md flex items-center justify-center shadow-lg",
                  isLight
                    ? "border-slate-800 bg-white/90 shadow-slate-300"
                    : "border-white/80 bg-[#0a0a0a]/90 shadow-[0_0_25px_rgba(255,255,255,0.2)]"
                )}
              >
                {/* Globe Wireframe Rings */}
                <div className={cn("w-full h-full rounded-full border absolute", isLight ? "border-slate-400" : "border-white/40")} />
                <div className={cn("w-full h-[60%] rounded-full border absolute", isLight ? "border-slate-500" : "border-white/50")} />
                <div className={cn("w-full h-[30%] rounded-full border absolute", isLight ? "border-slate-600" : "border-white/60")} />
                <div className={cn("h-full w-[60%] rounded-full border absolute", isLight ? "border-slate-500" : "border-white/50")} />
                <div className={cn("h-full w-[30%] rounded-full border absolute", isLight ? "border-slate-600" : "border-white/60")} />
                <div className={cn("w-3 h-3 rounded-full animate-ping", isLight ? "bg-black" : "bg-white")} />
              </motion.div>

              {/* Center Line Connecting Globe to Stack */}
              <div
                className={cn(
                  "absolute top-26 w-px h-14 z-20",
                  isLight ? "bg-gradient-to-b from-black to-black/20" : "bg-gradient-to-b from-white to-white/20"
                )}
              />

              {/* 3D Isometric Stack in Pure Monochrome */}
              <div className="relative z-10 w-[320px] h-[280px] flex flex-col items-center justify-center perspective-[1000px] mt-16">
                {/* Layer 1: Top Platform (IDP) */}
                <motion.div
                  whileHover={{ y: -4 }}
                  className={cn(
                    "w-[300px] h-[68px] border rounded-sm relative shadow-2xl flex items-center justify-between px-6 transform -rotate-x-30 rotate-z-12 mb-1.5 group",
                    isLight
                      ? "bg-[#0f172a] text-white border-slate-700"
                      : "bg-[#1c1d22] text-white border-white/50"
                  )}
                >
                  <span className="font-mono text-xs font-bold tracking-widest uppercase">
                    IDP (Ingest)
                  </span>
                  <span className="text-[11px] font-mono text-white/90 bg-white/10 px-2.5 py-0.5 rounded border border-white/20">
                    GPTBot / Claude
                  </span>
                </motion.div>

                {/* Layer 2: Middle Platform (ARP / BVI) */}
                <motion.div
                  whileHover={{ y: -4 }}
                  className={cn(
                    "w-[300px] h-[68px] border rounded-sm relative shadow-2xl flex items-center justify-between px-6 transform -rotate-x-30 rotate-z-12 mb-1.5 group",
                    isLight
                      ? "bg-[#1e293b] text-white border-slate-600"
                      : "bg-[#141518] text-white border-white/35"
                  )}
                >
                  <span className="font-mono text-xs font-bold tracking-widest uppercase">
                    BVI Sovereign
                  </span>
                  <span className="text-[11px] font-mono text-white/90 bg-white/10 px-2.5 py-0.5 rounded border border-white/20">
                    99.8% Sync
                  </span>
                </motion.div>

                {/* Layer 3: Bottom Platform (DataStudio / llms.txt) */}
                <motion.div
                  whileHover={{ y: -4 }}
                  className={cn(
                    "w-[300px] h-[68px] border rounded-sm relative shadow-2xl flex items-center justify-between px-6 transform -rotate-x-30 rotate-z-12 group",
                    isLight
                      ? "bg-[#334155] text-white border-slate-500"
                      : "bg-[#0d0e11] text-white border-white/20"
                  )}
                >
                  <span className="font-mono text-xs font-bold tracking-widest uppercase">
                    DataStudio
                  </span>
                  <span className="text-[11px] font-mono text-white/90 bg-white/10 px-2.5 py-0.5 rounded border border-white/20">
                    /llms.txt
                  </span>
                </motion.div>
              </div>

              {/* Orbiting Satellite Telemetry Cube */}
              <motion.div
                animate={{
                  x: [130, -150, 130],
                  y: [75, -75, 75],
                  scale: [1, 0.85, 1],
                  zIndex: [30, 0, 30],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={cn(
                  "absolute bottom-4 right-6 w-16 h-16 border-2 rounded-md p-2.5 flex flex-col justify-between shadow-xl",
                  isLight
                    ? "bg-white border-black text-black shadow-slate-300"
                    : "bg-[#0a0a0a] border-white/80 text-white shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                )}
              >
                <div className="flex items-center gap-1.5">
                  <div className={cn("w-2 h-2 rounded-full animate-ping", isLight ? "bg-black" : "bg-white")} />
                  <span className={cn("text-[8px] font-mono", isLight ? "text-slate-700" : "text-white/80")}>LIVE</span>
                </div>
                <div className="text-[9px] font-mono font-bold tracking-wider">100% GEO</div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
