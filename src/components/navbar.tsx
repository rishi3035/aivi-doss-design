"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X, ChevronDown, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onOpenAudit: () => void;
}

export function Navbar({ onOpenAudit }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#050608]/90 backdrop-blur-md border-b border-white/[0.08]">
      {/* Top DOSS Announcement Bar */}
      <a
        href="#recap"
        className="w-full py-2 px-4 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-colors text-center tracking-wide"
      >
        <span>See the latest updates to AIVI in our H2 Autonomous Product Recap</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </a>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Wordmark with Architectural Block Glyph */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-white rounded-sm group-hover:bg-[#3b82f6] transition-colors" />
            <div className="w-4 h-4 border-2 border-white rounded-sm group-hover:border-[#3b82f6] transition-colors" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white uppercase font-sans">
            AIVI
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-[#94a3b8]">
          <a href="#matrix" className="hover:text-white transition-colors">
            Products
          </a>
          <a href="#crawlers" className="hover:text-white transition-colors">
            Solutions
          </a>
          <a href="#benchmarks" className="hover:text-white transition-colors">
            Resources
          </a>
          <a href="#integrations" className="hover:text-white transition-colors">
            Integrations
          </a>
          <a href="#pricing" className="hover:text-white transition-colors">
            Pricing
          </a>
        </nav>

        {/* Right CTA Area */}
        <div className="hidden sm:flex items-center gap-5">
          <a
            href="#pricing"
            className="text-xs font-medium text-[#94a3b8] hover:text-white transition-colors"
          >
            Sign in
          </a>
          <button
            onClick={onOpenAudit}
            className="px-5 py-2 rounded-full bg-white hover:bg-slate-200 text-[#050608] text-xs font-semibold tracking-tight transition-all shadow-md hover:scale-105 cursor-pointer font-sans"
          >
            Book a demo
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-400 hover:text-white"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0a0d16] border-b border-white/10 px-6 py-5 space-y-4">
          <a
            href="#matrix"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm text-slate-300 hover:text-white"
          >
            Products
          </a>
          <a
            href="#crawlers"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm text-slate-300 hover:text-white"
          >
            Solutions
          </a>
          <a
            href="#benchmarks"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm text-slate-300 hover:text-white"
          >
            Resources
          </a>
          <a
            href="#integrations"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm text-slate-300 hover:text-white"
          >
            Integrations
          </a>
          <a
            href="#pricing"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm text-slate-300 hover:text-white"
          >
            Pricing
          </a>
          <div className="pt-3 border-t border-white/10 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAudit();
              }}
              className="w-full py-2.5 rounded-full bg-white text-black font-semibold text-xs"
            >
              Book a demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
