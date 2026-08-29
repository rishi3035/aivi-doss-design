"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQ_ITEMS } from "@/lib/data";
import { ChevronDown, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "./theme-provider";

export function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section
      id="faq"
      className={cn(
        "py-28 border-b transition-colors duration-300",
        isLight ? "bg-[#ffffff] text-[#0f172a] border-slate-200" : "bg-[#000000] text-white border-white/10"
      )}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div
            className={cn(
              "inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase border mb-4",
              isLight ? "bg-slate-100 text-slate-800 border-slate-300" : "bg-white/10 text-white border-white/20"
            )}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-serif font-normal tracking-tight leading-[1.1]">
            Understanding Generative Engine Optimization
          </h2>
          <p
            className={cn(
              "text-base sm:text-lg mt-4 font-light leading-relaxed max-w-2xl mx-auto",
              isLight ? "text-slate-600" : "text-[#a3a3a3]"
            )}
          >
            Everything you need to know about AI search citations, LLMs.txt, and the Bharat Visibility Index.
          </p>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={cn(
                  "rounded-3xl border transition-all duration-300 overflow-hidden shadow-lg",
                  isOpen
                    ? isLight
                      ? "bg-slate-50 border-slate-400"
                      : "bg-[#0f0f0f] border-white/40"
                    : isLight
                    ? "bg-white border-slate-200 hover:border-slate-300"
                    : "bg-[#080808] border-white/10 hover:border-white/25"
                )}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left cursor-pointer group"
                >
                  <span className="text-base sm:text-lg font-serif font-normal leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-5 h-5 transition-transform duration-300 shrink-0 ml-4",
                      isOpen && "rotate-180",
                      isLight ? "text-slate-600" : "text-white/50"
                    )}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div
                        className={cn(
                          "px-8 pb-6 pt-2 text-sm sm:text-base leading-relaxed border-t font-light",
                          isLight
                            ? "border-slate-200 text-slate-600"
                            : "border-white/10 text-[#a3a3a3]"
                        )}
                      >
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
