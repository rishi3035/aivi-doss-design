"use client";

import React, { useState } from "react";
import { AnimatedTopDock } from "./ui/animated-top-dock/AnimatedTopDock";
import { Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "./theme-provider";

interface NavbarProps {
  onOpenAudit: (domain?: string) => void;
}

export function Navbar({ onOpenAudit }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Banner */}
      <a
        href="#pricing"
        className={cn(
          "w-full py-2 px-4 text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors text-center border-b",
          isLight
            ? "bg-slate-100/90 backdrop-blur-md hover:bg-slate-200 text-slate-800 border-slate-200"
            : "bg-[#0d0e12]/90 backdrop-blur-md hover:bg-[#181a22] text-white/90 border-white/10"
        )}
      >
        <span className={isLight ? "text-slate-500 font-semibold" : "text-white/60 font-semibold"}>✦ Sovereign GEO:</span>
        <span>Continuous AI Citation &amp; /llms.txt Monitoring</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </a>

      {/* Animated Top Dock Component (from 3004) */}
      <AnimatedTopDock
        ctaText="Run Free Audit"
        onCtaClick={() => onOpenAudit()}
      />

      {/* Mobile Drawer Floating Trigger */}
      <div className="md:hidden fixed top-4 right-4 z-50">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={cn(
            "w-10 h-10 rounded-full border flex items-center justify-center backdrop-blur-md shadow-lg transition-colors cursor-pointer",
            isLight
              ? "bg-white/90 border-slate-300 text-black shadow-slate-200"
              : "bg-[#111116]/90 border-white/10 text-white"
          )}
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          className={cn(
            "md:hidden fixed inset-x-4 top-24 p-6 rounded-3xl border backdrop-blur-2xl shadow-2xl z-50 space-y-4",
            isLight
              ? "bg-white/95 border-slate-300 text-black shadow-slate-300"
              : "bg-[#0A0A12]/95 border-white/15 text-white"
          )}
        >
          <div className="flex flex-col space-y-3 font-mono text-xs uppercase tracking-wider">
            <a
              href="#matrix"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-white/5 hover:opacity-80"
            >
              Operations Cloud
            </a>
            <a
              href="#crawlers"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-white/5 hover:opacity-80"
            >
              Crawler Ecosystem
            </a>
            <a
              href="#benchmarks"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-white/5 hover:opacity-80"
            >
              Benchmarks
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-white/5 hover:opacity-80"
            >
              Pricing
            </a>
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAudit();
            }}
            className={cn(
              "w-full py-3 rounded-full text-xs font-mono uppercase tracking-wider font-bold shadow-lg cursor-pointer",
              isLight ? "bg-black text-white" : "bg-white text-black"
            )}
          >
            Run Free AI Audit
          </button>
        </div>
      )}
    </header>
  );
}

export default Navbar;
