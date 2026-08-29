"use client";

import React, { useState } from "react";
import { PRICING_PLANS } from "@/lib/data";
import { Check, Zap, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface PricingSectionProps {
  onOpenAudit: () => void;
}

export function PricingSection({ onOpenAudit }: PricingSectionProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");

  return (
    <section id="pricing" className="py-24 bg-[#050608] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono bg-[#2563eb]/10 text-[#3b82f6] border border-[#2563eb]/30 mb-3.5">
            <span>✦</span>
            <span>Predictable Sovereign Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white font-sans">
            Transparent Plans for Bharat &amp; Global Scale
          </h2>
          <p className="text-sm sm:text-base text-[#94a3b8] mt-3 font-light leading-relaxed max-w-2xl mx-auto">
            1-Click Razorpay billing with instant GST compliant invoicing. No hidden enterprise retainers.
          </p>

          {/* Billing Switch */}
          <div className="mt-8 inline-flex items-center p-1 rounded-full bg-[#0a0d16] border border-white/10">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={cn(
                "px-5 py-2 rounded-full text-xs font-mono transition-all cursor-pointer",
                billingCycle === "monthly" ? "bg-white text-black font-semibold shadow-md" : "text-slate-400 hover:text-white"
              )}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle("annual")}
              className={cn(
                "px-5 py-2 rounded-full text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer",
                billingCycle === "annual" ? "bg-white text-black font-semibold shadow-md" : "text-slate-400 hover:text-white"
              )}
            >
              <span>Annual</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#2563eb]/20 text-[#3b82f6]">20% OFF</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const calculatedPrice =
              billingCycle === "annual" ? Math.round(plan.priceINR * 0.8) : plan.priceINR;

            return (
              <div
                key={plan.id}
                className={cn(
                  "relative p-8 rounded-3xl transition-all duration-300 flex flex-col justify-between shadow-xl",
                  plan.popular
                    ? "bg-[#0a0d16] border-2 border-[#2563eb] shadow-[0_0_40px_rgba(37,99,235,0.2)]"
                    : "bg-[#080a10]/80 border border-white/[0.08] hover:border-white/20"
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#2563eb] text-white font-mono text-[10px] uppercase font-bold tracking-wider shadow-lg">
                    POPULAR FOR GROWTH TEAMS
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white font-sans">{plan.name}</h3>
                    {plan.popular && <Zap className="w-5 h-5 text-[#3b82f6]" />}
                  </div>
                  <p className="text-xs text-slate-400 mt-2 font-light min-h-[36px] leading-relaxed">{plan.tagline}</p>

                  {/* Price Header */}
                  <div className="my-6 pb-6 border-b border-white/[0.06]">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl sm:text-5xl font-bold text-white font-mono">
                        ₹{calculatedPrice.toLocaleString("en-IN")}
                      </span>
                      <span className="text-xs font-mono text-slate-400">{plan.period}</span>
                    </div>
                    <span className="text-[11px] font-mono text-[#3b82f6] mt-1 block">
                      GST Invoicing Included
                    </span>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 my-6">
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-2">
                      Included Capabilities:
                    </span>
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300 font-light">
                        <Check className="w-4 h-4 text-[#3b82f6] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/[0.06]">
                  <button
                    type="button"
                    onClick={onOpenAudit}
                    className={cn(
                      "w-full py-3 rounded-full text-xs font-mono uppercase tracking-wider transition-all shadow-md font-semibold cursor-pointer",
                      plan.popular
                        ? "bg-white hover:bg-slate-200 text-black"
                        : "bg-[#050608] border border-white/10 hover:border-white/30 text-white hover:bg-white/5"
                    )}
                  >
                    {plan.ctaText || "Get Started"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PricingSection;
