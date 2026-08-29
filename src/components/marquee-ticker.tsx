"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

const TICKER_ITEMS = [
  {
    title: "Adapt",
    subtitle: "your AI search presence",
  },
  {
    title: "Connect",
    subtitle: "any crawler bot",
  },
  {
    title: "Unify",
    subtitle: "your master schema",
  },
  {
    title: "Automate",
    subtitle: "citation theft defense",
  },
  {
    title: "Analyze",
    subtitle: "what models synthesize",
  },
  {
    title: "Scale",
    subtitle: "without limits",
  },
];

export function MarqueeTicker() {
  return (
    <div className="w-full bg-[#050608] border-y border-white/[0.08] py-6 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {TICKER_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="group cursor-pointer p-2 rounded-lg hover:bg-white/[0.03] transition-colors"
            >
              <h4 className="text-sm font-semibold text-white group-hover:text-[#3b82f6] transition-colors font-sans flex items-center gap-1">
                <span>{item.title}</span>
                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h4>
              <p className="text-xs text-[#64748b] font-light mt-0.5 leading-snug">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MarqueeTicker;
