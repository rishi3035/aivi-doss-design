"use client";

import React, { useState } from "react";
import { Calculator, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "./theme-provider";

export function RoiCitationCalculator() {
  const [monthlySearches, setMonthlySearches] = useState<number>(25000);
  const [avgCustomerValue, setAvgCustomerValue] = useState<number>(15000);
  const { theme } = useTheme();
  const isLight = theme === "light";

  const aiTriggeredSearches = Math.round(monthlySearches * 0.82);
  const estimatedClicksCaptured = Math.round(aiTriggeredSearches * 0.18);
  const estimatedNewCustomers = Math.max(1, Math.round(estimatedClicksCaptured * 0.025));
  const estimatedRevenueINR = estimatedNewCustomers * avgCustomerValue;

  return (
    <section
      className={cn(
        "py-28 border-b relative overflow-hidden transition-colors duration-300",
        isLight ? "bg-[#ffffff] text-[#0f172a] border-slate-200" : "bg-[#000000] text-white border-white/10"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className={cn(
              "inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase border mb-4",
              isLight ? "bg-slate-100 text-slate-800 border-slate-300" : "bg-white/10 text-white border-white/20"
            )}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>ROI &amp; Citation Value</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-serif font-normal tracking-tight leading-[1.1]">
            Calculate Your AI Citation Value
          </h2>
          <p
            className={cn(
              "text-base sm:text-lg mt-4 font-light leading-relaxed max-w-2xl mx-auto",
              isLight ? "text-slate-600" : "text-[#a3a3a3]"
            )}
          >
            Estimate how much high-intent commercial revenue your brand is losing to competitors across AI Overviews, ChatGPT, and Perplexity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          {/* Left Column: Sliders (6 Cols) */}
          <div
            className={cn(
              "lg:col-span-6 p-8 sm:p-10 rounded-3xl border space-y-7 shadow-xl transition-colors",
              isLight ? "bg-slate-50 border-slate-300" : "bg-[#0a0a0a] border-white/15"
            )}
          >
            <div>
              <div className="flex items-center justify-between text-sm font-mono mb-3">
                <span className={isLight ? "text-slate-600" : "text-white/70"}>Monthly Category Searches</span>
                <span className="font-bold text-base">{monthlySearches.toLocaleString("en-IN")} queries</span>
              </div>
              <input
                type="range"
                min="5000"
                max="100000"
                step="5000"
                value={monthlySearches}
                onChange={(e) => setMonthlySearches(Number(e.target.value))}
                className={cn(
                  "w-full h-2.5 rounded-lg appearance-none cursor-pointer",
                  isLight ? "bg-slate-300 accent-black" : "bg-white/20 accent-white"
                )}
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-sm font-mono mb-3">
                <span className={isLight ? "text-slate-600" : "text-white/70"}>Customer Lifetime Value</span>
                <span className="font-bold text-base">₹{avgCustomerValue.toLocaleString("en-IN")}</span>
              </div>
              <input
                type="range"
                min="2000"
                max="50000"
                step="1000"
                value={avgCustomerValue}
                onChange={(e) => setAvgCustomerValue(Number(e.target.value))}
                className={cn(
                  "w-full h-2.5 rounded-lg appearance-none cursor-pointer",
                  isLight ? "bg-slate-300 accent-black" : "bg-white/20 accent-white"
                )}
              />
            </div>

            <div
              className={cn(
                "pt-6 border-t space-y-3 text-xs font-mono",
                isLight ? "border-slate-200 text-slate-600" : "border-white/10 text-white/60"
              )}
            >
              <div className="flex items-center justify-between">
                <span>AI Answer Trigger Rate:</span>
                <strong className="text-sm font-semibold">82% of Total SERP</strong>
              </div>
              <div className="flex items-center justify-between">
                <span>#1 Citation Grounding CTR:</span>
                <strong className="text-sm font-semibold">18.0% Direct Synthesis</strong>
              </div>
            </div>
          </div>

          {/* Right Column: Instant Value Projection (6 Cols) */}
          <div
            className={cn(
              "lg:col-span-6 p-8 sm:p-10 rounded-3xl border-2 shadow-2xl flex flex-col justify-between transition-colors",
              isLight
                ? "bg-[#0f172a] text-white border-black"
                : "bg-[#14151b] text-white border-white shadow-[0_0_40px_rgba(255,255,255,0.15)]"
            )}
          >
            <div>
              <span className="text-xs font-mono uppercase tracking-widest block mb-2 opacity-75">
                Projected Monthly Search Revenue
              </span>
              <div className="text-5xl sm:text-6xl font-serif font-normal tracking-tight">
                ₹{estimatedRevenueINR.toLocaleString("en-IN")}
                <span className="text-sm font-sans font-light opacity-60 block mt-2">/ month incremental capture</span>
              </div>

              <div className="grid grid-cols-2 gap-4 my-8 pt-6 border-t border-white/10">
                <div className="p-4 rounded-2xl bg-[#000000] border border-white/10">
                  <span className="text-[11px] font-mono text-white/50 block uppercase">Clicks Captured</span>
                  <div className="text-2xl font-serif font-normal mt-1">
                    {estimatedClicksCaptured.toLocaleString("en-IN")}
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-[#000000] border border-white/10">
                  <span className="text-[11px] font-mono text-white/50 block uppercase">New Customers</span>
                  <div className="text-2xl font-serif font-normal mt-1">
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
              className="w-full py-4 rounded-full bg-white hover:bg-[#e5e5e5] text-black text-xs font-mono uppercase tracking-widest font-bold transition-all shadow-md cursor-pointer"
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
