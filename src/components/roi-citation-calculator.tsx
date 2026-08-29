"use client";

import React, { useState } from "react";
import { Calculator, Sparkles, TrendingUp, DollarSign, Users, ArrowRight } from "lucide-react";

export function RoiCitationCalculator() {
  const [monthlySearches, setMonthlySearches] = useState<number>(25000);
  const [avgCustomerValue, setAvgCustomerValue] = useState<number>(15000);

  // Dynamic calculations
  // 82% of searches trigger AI Overviews / Chat answers
  const aiTriggeredSearches = Math.round(monthlySearches * 0.82);
  // Average 18% CTR for #1 primary citation slot in AI synthesis
  const estimatedClicksCaptured = Math.round(aiTriggeredSearches * 0.18);
  // Estimated 2.5% conversion rate on high-intent commercial prompts
  const estimatedNewCustomers = Math.max(1, Math.round(estimatedClicksCaptured * 0.025));
  // Total monthly incremental revenue in INR
  const estimatedRevenueINR = estimatedNewCustomers * avgCustomerValue;

  return (
    <section className="py-24 bg-[#000000] border-b border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono bg-white/10 text-white border border-white/20 mb-3.5">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive ROI &amp; Citation Value Calculator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white font-sans">
            Calculate Your AI Citation Capture Value
          </h2>
          <p className="text-sm sm:text-base text-[#a3a3a3] mt-3 font-light leading-relaxed max-w-2xl mx-auto">
            Estimate how much high-intent commercial revenue your brand is losing to competitors on ChatGPT, Perplexity, and AI Overviews.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          {/* Left Column: Sliders (6 Cols) */}
          <div className="lg:col-span-6 p-8 rounded-3xl bg-[#0a0a0a] border border-white/15 space-y-6 shadow-xl">
            <div>
              <div className="flex items-center justify-between text-xs font-mono mb-2">
                <span className="text-white/70">Estimated Monthly Category Searches</span>
                <span className="text-white font-bold">{monthlySearches.toLocaleString("en-IN")} queries</span>
              </div>
              <input
                type="range"
                min="5000"
                max="100000"
                step="5000"
                value={monthlySearches}
                onChange={(e) => setMonthlySearches(Number(e.target.value))}
                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-mono mb-2">
                <span className="text-white/70">Average Customer Lifetime Value (INR)</span>
                <span className="text-white font-bold">₹{avgCustomerValue.toLocaleString("en-IN")}</span>
              </div>
              <input
                type="range"
                min="2000"
                max="50000"
                step="1000"
                value={avgCustomerValue}
                onChange={(e) => setAvgCustomerValue(Number(e.target.value))}
                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>

            <div className="pt-4 border-t border-white/10 space-y-2 text-xs font-mono text-white/60">
              <div className="flex items-center justify-between">
                <span>AI Answer Trigger Rate:</span>
                <strong className="text-white">82% of Total SERP</strong>
              </div>
              <div className="flex items-center justify-between">
                <span>#1 Citation Grounding CTR:</span>
                <strong className="text-white">18.0% Direct Synthesis</strong>
              </div>
            </div>
          </div>

          {/* Right Column: Instant Value Projection (6 Cols) */}
          <div className="lg:col-span-6 p-8 rounded-3xl bg-[#14151b] border-2 border-white shadow-[0_0_40px_rgba(255,255,255,0.15)] flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono text-white/70 uppercase tracking-widest block mb-2">
                Projected AI Search Revenue
              </span>
              <div className="text-4xl sm:text-5xl font-bold font-mono text-white tracking-tight">
                ₹{estimatedRevenueINR.toLocaleString("en-IN")}
                <span className="text-sm font-sans font-light text-white/60 block mt-1">/ month incremental value</span>
              </div>

              <div className="grid grid-cols-2 gap-3 my-6 pt-4 border-t border-white/10">
                <div className="p-3.5 rounded-xl bg-[#000000] border border-white/10">
                  <span className="text-[10px] font-mono text-white/50 block uppercase">Clicks Captured</span>
                  <div className="text-xl font-bold text-white font-mono mt-1">
                    {estimatedClicksCaptured.toLocaleString("en-IN")}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#000000] border border-white/10">
                  <span className="text-[10px] font-mono text-white/50 block uppercase">New Customers</span>
                  <div className="text-xl font-bold text-white font-mono mt-1">
                    +{estimatedNewCustomers} /mo
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                const el = document.querySelector("#pricing");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full py-3 rounded-full bg-white hover:bg-[#e5e5e5] text-black text-xs font-mono uppercase tracking-wider font-bold transition-all shadow-md cursor-pointer"
            >
              Capture This Volume with AIVI
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RoiCitationCalculator;
