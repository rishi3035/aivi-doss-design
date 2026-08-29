"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

interface HeroSectionProps {
  onOpenAudit: () => void;
}

export function HeroSection({ onOpenAudit }: HeroSectionProps) {
  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center bg-[#000000] bg-doss-grid overflow-hidden pt-12 pb-20">
      {/* Subtle White Ambient Light */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-white/[0.03] blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline, Narrative & CTA (6 Cols) */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono bg-white/10 text-white border border-white/20"
            >
              <span>✦</span>
              <span>Sovereign Search Intelligence</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl lg:text-[58px] font-bold text-white tracking-[-0.03em] leading-[1.08] font-sans"
            >
              AIVI Operations Cloud <br className="hidden sm:inline" />
              is the GEO evolved
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-[#a3a3a3] font-light leading-relaxed max-w-xl"
            >
              Our Sovereign AI Visibility Platform (SVP) powers AI-native operations and citation dominance for real-world enterprise brands, unleashing the global value chain across ChatGPT, Perplexity, Claude &amp; Gemini.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={onOpenAudit}
                className="px-7 py-3.5 rounded-full bg-white hover:bg-[#e5e5e5] text-black text-sm font-semibold tracking-tight transition-all shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:scale-105 cursor-pointer font-sans"
              >
                Book a demo
              </button>
              <a
                href="#matrix"
                className="px-6 py-3.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/15 text-sm font-medium transition-all"
              >
                Explore Platform
              </a>
            </motion.div>
          </div>

          {/* Right Column: Exact 3D Isometric Stack in Pure Monochrome with Wireframe Globe & Orbiting Cube (6 Cols) */}
          <div className="lg:col-span-6 flex items-center justify-center relative min-h-[460px]">
            <div className="relative w-full max-w-[480px] aspect-square flex items-center justify-center">
              {/* Center Coordinate Axis Lines */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                <div className="w-full h-px bg-white/40" />
                <div className="h-full w-px bg-white/40 absolute" />
              </div>

              {/* Dashed Orbital Ellipse */}
              <svg
                className="absolute w-[440px] h-[240px] pointer-events-none opacity-30 -rotate-12"
                viewBox="0 0 440 240"
              >
                <ellipse
                  cx="220"
                  cy="120"
                  rx="200"
                  ry="100"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
              </svg>

              {/* Floating Wireframe Globe Top */}
              <motion.div
                animate={{
                  y: [-6, 6, -6],
                  rotate: [0, 360],
                }}
                transition={{
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                }}
                className="absolute -top-6 z-30 w-24 h-24 rounded-full border border-white/80 bg-[#0a0a0a]/90 backdrop-blur-md flex items-center justify-center shadow-[0_0_25px_rgba(255,255,255,0.2)]"
              >
                {/* Globe Wireframe Rings */}
                <div className="w-full h-full rounded-full border border-white/40 absolute" />
                <div className="w-full h-[60%] rounded-full border border-white/50 absolute" />
                <div className="w-full h-[30%] rounded-full border border-white/60 absolute" />
                <div className="h-full w-[60%] rounded-full border border-white/50 absolute" />
                <div className="h-full w-[30%] rounded-full border border-white/60 absolute" />
                <div className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
              </motion.div>

              {/* Center Line Connecting Globe to Stack */}
              <div className="absolute top-16 w-px h-16 bg-gradient-to-b from-white to-white/20 z-20" />

              {/* 3D Isometric Stack in Pure Monochrome Carbon & White Borders */}
              <div className="relative z-10 w-[300px] h-[260px] flex flex-col items-center justify-center perspective-[1000px]">
                {/* Layer 1: Top Platform (IDP) */}
                <motion.div
                  whileHover={{ y: -4 }}
                  className="w-[280px] h-[64px] bg-[#1c1d22] border border-white/50 rounded-sm relative shadow-2xl flex items-center justify-between px-5 text-white transform -rotate-x-30 rotate-z-12 mb-1 group"
                >
                  <span className="font-mono text-xs font-bold tracking-widest uppercase">
                    IDP (Ingest)
                  </span>
                  <span className="text-[10px] font-mono text-white/90 bg-white/10 px-2 py-0.5 rounded border border-white/20">
                    GPTBot / Claude
                  </span>
                </motion.div>

                {/* Layer 2: Middle Platform (ARP / BVI) */}
                <motion.div
                  whileHover={{ y: -4 }}
                  className="w-[280px] h-[64px] bg-[#141518] border border-white/35 rounded-sm relative shadow-2xl flex items-center justify-between px-5 text-white transform -rotate-x-30 rotate-z-12 mb-1 group"
                >
                  <span className="font-mono text-xs font-bold tracking-widest uppercase">
                    BVI Sovereign
                  </span>
                  <span className="text-[10px] font-mono text-white/90 bg-white/10 px-2 py-0.5 rounded border border-white/20">
                    99.8% Sync
                  </span>
                </motion.div>

                {/* Layer 3: Bottom Platform (DataStudio / llms.txt) */}
                <motion.div
                  whileHover={{ y: -4 }}
                  className="w-[280px] h-[64px] bg-[#0d0e11] border border-white/20 rounded-sm relative shadow-2xl flex items-center justify-between px-5 text-white transform -rotate-x-30 rotate-z-12 group"
                >
                  <span className="font-mono text-xs font-bold tracking-widest uppercase">
                    DataStudio
                  </span>
                  <span className="text-[10px] font-mono text-white/90 bg-white/10 px-2 py-0.5 rounded border border-white/20">
                    /llms.txt
                  </span>
                </motion.div>
              </div>

              {/* Orbiting Satellite Telemetry Cube */}
              <motion.div
                animate={{
                  x: [120, -140, 120],
                  y: [70, -70, 70],
                  scale: [1, 0.85, 1],
                  zIndex: [30, 0, 30],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-6 right-8 w-14 h-14 bg-[#0a0a0a] border-2 border-white/80 rounded-md p-2 flex flex-col justify-between shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              >
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                  <span className="text-[7px] font-mono text-white/80">LIVE</span>
                </div>
                <div className="text-[8px] font-mono text-white font-bold">100% GEO</div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
