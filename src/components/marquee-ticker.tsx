"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "./theme-provider";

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
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <div
      className={cn(
        "w-full border-y py-6 overflow-hidden transition-colors duration-300",
        isLight ? "bg-slate-50 border-slate-200 text-slate-900" : "bg-[#000000] border-white/10 text-white"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {TICKER_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className={cn(
                "group cursor-pointer p-2 rounded-lg transition-colors",
                isLight ? "hover:bg-slate-200/60" : "hover:bg-white/[0.04]"
              )}
            >
              <h4 className="text-sm font-semibold font-sans flex items-center gap-1">
                <span>{item.title}</span>
                <ArrowUpRight className={cn("w-3 h-3 transition-colors", isLight ? "text-slate-400 group-hover:text-black" : "text-white/50 group-hover:text-white")} />
              </h4>
              <p
                className={cn(
                  "text-xs font-light mt-0.5 leading-snug",
                  isLight ? "text-slate-500" : "text-[#737373]"
                )}
              >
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
