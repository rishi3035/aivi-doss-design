"use client";

import React, { useState } from "react";
import { Check, X, ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "./theme-provider";
import {
  FaReddit,
  FaYoutube,
  FaXTwitter,
  FaLinkedin,
  FaTiktok,
  FaInstagram,
} from "react-icons/fa6";

interface PricingSectionProps {
  onOpenAudit: () => void;
}

interface FeatureItem {
  label: string;
  included: boolean;
  isIcons?: boolean;
}

interface Tier {
  id: string;
  name: string;
  tagline: string;
  price?: number;
  customPrice?: string;
  period?: string;
  cta: string;
  isPopular: boolean;
  badge?: string;
  features: FeatureItem[];
}

export function PricingSection({ onOpenAudit }: PricingSectionProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const { theme } = useTheme();
  const isLight = theme === "light";

  const TIERS: Tier[] = [
    {
      id: "starter",
      name: "Starter",
      tagline: "For marketers who want data behind every campaign decision.",
      price: billingCycle === "yearly" ? 40 : 50,
      period: "seat · month",
      cta: "Start free trial",
      isPopular: false,
      features: [
        { label: "$50 balance / month", included: true },
        { label: "$0.02 per mention", included: true },
        { label: "1 listening agent", included: true },
        { label: "1 project", included: true },
        { label: "social-icons", included: true, isIcons: true },
        { label: "Webhooks", included: true },
        { label: "250 mentions / research", included: true },
        { label: "MCP connectors", included: false },
        { label: "Custom date ranges", included: false },
        { label: "Multi-source researches", included: false },
        { label: "CSV export", included: false },
        { label: "Audience research", included: false },
        { label: "API access", included: false },
      ],
    },
    {
      id: "pro",
      name: "Pro",
      tagline: "For brands & agencies staying ahead of their market.",
      price: billingCycle === "yearly" ? 120 : 150,
      period: "seat · month",
      cta: "Start free trial",
      isPopular: false,
      features: [
        { label: "$150 balance / month", included: true },
        { label: "$0.015 per mention", included: true },
        { label: "3 listening agents", included: true },
        { label: "3 projects", included: true },
        { label: "social-icons", included: true, isIcons: true },
        { label: "Webhooks", included: true },
        { label: "1,000 mentions / research", included: true },
        { label: "MCP connectors", included: true },
        { label: "Custom date ranges", included: true },
        { label: "Multi-source researches", included: true },
        { label: "CSV export", included: true },
        { label: "Audience research", included: true },
        { label: "API access", included: false },
      ],
    },
    {
      id: "business",
      name: "Business",
      badge: "Best value",
      tagline: "For teams managing 5+ projects with serious research needs.",
      price: billingCycle === "yearly" ? 280 : 350,
      period: "seat · month",
      cta: "Start free trial",
      isPopular: true,
      features: [
        { label: "$350 balance / month", included: true },
        { label: "$0.007 per mention", included: true },
        { label: "Unlimited listening agents", included: true },
        { label: "Unlimited projects", included: true },
        { label: "social-icons", included: true, isIcons: true },
        { label: "Webhooks", included: true },
        { label: "1,000 mentions / research", included: true },
        { label: "MCP connectors", included: true },
        { label: "Custom date ranges", included: true },
        { label: "Multi-source researches", included: true },
        { label: "CSV export", included: true },
        { label: "Audience research", included: true },
        { label: "API access", included: true },
      ],
    },
    {
      id: "enterprise",
      name: "Enterprise",
      tagline: "For enterprise agencies serving global brands.",
      customPrice: "Custom",
      cta: "Talk to sales",
      isPopular: false,
      features: [
        { label: "Custom monthly balance", included: true },
        { label: "Custom per-action rates", included: true },
        { label: "Unlimited listening agents", included: true },
        { label: "Unlimited projects & custom sources", included: true },
        { label: "10,000+ mentions / research", included: true },
        { label: "Custom-built agents & workflow automations", included: true },
        { label: "Dedicated customer success manager", included: true },
        { label: "SSO & enterprise security", included: true },
        { label: "Custom contract & DPA", included: true },
      ],
    },
  ];

  return (
    <section
      id="pricing"
      className={cn(
        "py-28 border-b transition-colors duration-300",
        isLight ? "bg-[#ffffff] text-[#0f172a] border-slate-200" : "bg-[#000000] text-white border-white/10"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className={cn(
              "inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase border mb-4",
              isLight ? "bg-slate-100 text-slate-800 border-slate-300" : "bg-white/10 text-white border-white/20"
            )}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transparent Investment</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-serif font-normal tracking-tight leading-[1.1]">
            Plans for Category Dominance
          </h2>
          <p
            className={cn(
              "text-base sm:text-lg mt-4 font-light leading-relaxed max-w-2xl mx-auto",
              isLight ? "text-slate-600" : "text-[#a3a3a3]"
            )}
          >
            Scale your conversational AI presence with predictable seat-based billing and instant enterprise provisioning.
          </p>
        </div>

        {/* Top Toggle Row */}
        <div className="mb-14 flex items-center justify-start">
          <div
            className={cn(
              "inline-flex items-center p-1.5 rounded-full border transition-all",
              isLight ? "bg-slate-100 border-slate-300" : "bg-[#0a0a0a] border-white/15"
            )}
          >
            <button
              onClick={() => setBillingCycle("monthly")}
              className={cn(
                "px-5 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer",
                billingCycle === "monthly"
                  ? isLight
                    ? "bg-black text-white font-bold shadow-sm"
                    : "bg-white text-black font-bold shadow-sm"
                  : isLight
                  ? "text-slate-600 hover:text-black"
                  : "text-white/60 hover:text-white"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={cn(
                "px-5 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer",
                billingCycle === "yearly"
                  ? isLight
                    ? "bg-black text-white font-bold shadow-sm"
                    : "bg-white text-black font-bold shadow-sm"
                  : isLight
                  ? "text-slate-600 hover:text-black"
                  : "text-white/60 hover:text-white"
              )}
            >
              <span>Yearly</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#2563eb]/20 text-[#3b82f6] font-bold">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {TIERS.map((tier) => {
            return (
              <div
                key={tier.id}
                className={cn(
                  "relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 border shadow-lg",
                  tier.isPopular
                    ? isLight
                      ? "bg-[#000000] text-white border-black shadow-2xl"
                      : "bg-[#0d0e12] text-white border-white shadow-[0_0_35px_rgba(255,255,255,0.15)]"
                    : isLight
                    ? "bg-white text-[#0f172a] border-slate-200 hover:border-slate-400"
                    : "bg-[#07080a] text-white border-white/10 hover:border-white/25"
                )}
              >
                <div>
                  {/* Title & Badge */}
                  <div className="flex items-center justify-between mb-2">
                    <h3
                      className={cn(
                        "text-2xl font-serif font-normal",
                        tier.isPopular && isLight ? "text-white" : ""
                      )}
                    >
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#2563eb]/20 text-[#3b82f6] border border-[#2563eb]/40">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <p
                    className={cn(
                      "text-xs leading-relaxed min-h-[44px]",
                      tier.isPopular && isLight
                        ? "text-slate-400"
                        : isLight
                        ? "text-slate-500"
                        : "text-[#a3a3a3]"
                    )}
                  >
                    {tier.tagline}
                  </p>

                  {/* Price */}
                  <div className="my-7">
                    {tier.customPrice ? (
                      <div className="text-5xl font-serif font-normal tracking-tight">
                        {tier.customPrice}
                      </div>
                    ) : (
                      <div>
                        <div className="text-5xl font-serif font-normal tracking-tight">
                          ${tier.price}
                        </div>
                        <span
                          className={cn(
                            "text-xs font-mono block mt-1.5",
                            tier.isPopular && isLight
                              ? "text-slate-400"
                              : isLight
                              ? "text-slate-500"
                              : "text-[#737373]"
                          )}
                        >
                          {tier.period}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={onOpenAudit}
                    className={cn(
                      "w-full py-3.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer mb-8 shadow-sm font-semibold",
                      tier.isPopular
                        ? "bg-white text-black hover:bg-slate-200"
                        : isLight
                        ? "border border-slate-300 hover:bg-slate-100 text-black"
                        : "border border-white/20 hover:bg-white/10 text-white"
                    )}
                  >
                    <span>{tier.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {/* Features List */}
                  <div className="space-y-3.5 pt-2">
                    {tier.features.map((feat, idx) => {
                      if (feat.isIcons) {
                        return (
                          <div
                            key={idx}
                            className={cn(
                              "flex items-center gap-3.5 py-1 text-sm",
                              tier.isPopular && isLight
                                ? "text-slate-300"
                                : isLight
                                ? "text-slate-600"
                                : "text-slate-400"
                            )}
                          >
                            <FaReddit className="w-4 h-4 hover:scale-110 transition-transform" />
                            <FaYoutube className="w-4 h-4 hover:scale-110 transition-transform" />
                            <FaXTwitter className="w-4 h-4 hover:scale-110 transition-transform" />
                            <FaLinkedin className="w-4 h-4 hover:scale-110 transition-transform" />
                            <FaTiktok className="w-4 h-4 hover:scale-110 transition-transform" />
                            <FaInstagram className="w-4 h-4 hover:scale-110 transition-transform" />
                          </div>
                        );
                      }

                      return (
                        <div
                          key={idx}
                          className={cn(
                            "flex items-start gap-3 text-xs font-light leading-snug",
                            feat.included
                              ? tier.isPopular && isLight
                                ? "text-slate-200"
                                : isLight
                                ? "text-slate-800"
                                : "text-slate-200"
                              : "text-slate-500 opacity-60"
                          )}
                        >
                          {feat.included ? (
                            <Check
                              className={cn(
                                "w-3.5 h-3.5 shrink-0 mt-0.5",
                                tier.isPopular && isLight
                                  ? "text-white"
                                  : isLight
                                  ? "text-black"
                                  : "text-white"
                              )}
                            />
                          ) : (
                            <X className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                          )}
                          <span>{feat.label}</span>
                        </div>
                      );
                    })}
                  </div>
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
