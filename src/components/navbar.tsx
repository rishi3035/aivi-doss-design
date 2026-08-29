"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Menu, X, Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "./theme-provider";

interface NavbarProps {
  onOpenAudit: () => void;
}

export function Navbar({ onOpenAudit }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full backdrop-blur-md border-b transition-colors duration-300",
        isLight ? "bg-white/95 border-slate-200" : "bg-[#000000]/95 border-white/10"
      )}
    >
      {/* Top Black & White Announcement Bar */}
      <a
        href="#recap"
        className={cn(
          "w-full py-2 px-4 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors text-center tracking-wide border-b",
          isLight
            ? "bg-slate-100 hover:bg-slate-200 text-slate-900 border-slate-200"
            : "bg-[#141414] hover:bg-[#1f1f1f] text-white border-white/10"
        )}
      >
        <span className={isLight ? "text-slate-500" : "text-white/70"}>✦ Product Update:</span>
        <span className="font-semibold">See the latest updates to AIVI in our H2 Autonomous Product Recap</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </a>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo with Official AIVI Logo Image */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-8 w-32 flex items-center">
            {isLight ? (
              <Image
                src="/logos/01_AIVI_Logo_Horizontal_Light_transparent.png"
                alt="AIVI Logo"
                width={130}
                height={32}
                className="object-contain"
                priority
              />
            ) : (
              <Image
                src="/logos/04_AIVI_Logo_Horizontal_DarkBG_transparent.png"
                alt="AIVI Logo"
                width={130}
                height={32}
                className="object-contain"
                priority
              />
            )}
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          className={cn(
            "hidden md:flex items-center gap-8 text-xs font-medium transition-colors",
            isLight ? "text-slate-600" : "text-[#a3a3a3]"
          )}
        >
          <a href="#matrix" className={isLight ? "hover:text-black" : "hover:text-white"}>
            Products
          </a>
          <a href="#crawlers" className={isLight ? "hover:text-black" : "hover:text-white"}>
            Solutions
          </a>
          <a href="#benchmarks" className={isLight ? "hover:text-black" : "hover:text-white"}>
            Resources
          </a>
          <a href="#pricing" className={isLight ? "hover:text-black" : "hover:text-white"}>
            Pricing
          </a>
        </nav>

        {/* Right CTA Area + Theme Switcher */}
        <div className="hidden sm:flex items-center gap-4">
          {/* Black & White Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Black/White Theme"
            className={cn(
              "p-2 rounded-full border transition-all cursor-pointer flex items-center justify-center shadow-sm",
              isLight
                ? "bg-slate-100 hover:bg-slate-200 border-slate-300 text-black"
                : "bg-[#141414] hover:bg-[#222222] border-white/20 text-white"
            )}
          >
            {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <a
            href="#pricing"
            className={cn(
              "text-xs font-medium transition-colors",
              isLight ? "text-slate-600 hover:text-black" : "text-[#a3a3a3] hover:text-white"
            )}
          >
            Sign in
          </a>
          <button
            onClick={onOpenAudit}
            className={cn(
              "px-5 py-2 rounded-full text-xs font-semibold tracking-tight transition-all shadow-md hover:scale-105 cursor-pointer font-sans",
              isLight
                ? "bg-black text-white hover:bg-slate-800"
                : "bg-white text-black hover:bg-[#e5e5e5]"
            )}
          >
            Book a demo
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle Black/White Theme"
            className={cn(
              "p-2 rounded-full border transition-all cursor-pointer",
              isLight
                ? "bg-slate-100 border-slate-300 text-black"
                : "bg-[#141414] border-white/20 text-white"
            )}
          >
            {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={isLight ? "p-2 text-slate-700" : "p-2 text-white/70 hover:text-white"}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={cn(
            "md:hidden border-b px-6 py-5 space-y-4",
            isLight ? "bg-white border-slate-200" : "bg-[#0a0a0a] border-white/10"
          )}
        >
          <a
            href="#matrix"
            onClick={() => setMobileMenuOpen(false)}
            className={isLight ? "block text-sm text-slate-700" : "block text-sm text-slate-300"}
          >
            Products
          </a>
          <a
            href="#crawlers"
            onClick={() => setMobileMenuOpen(false)}
            className={isLight ? "block text-sm text-slate-700" : "block text-sm text-slate-300"}
          >
            Solutions
          </a>
          <a
            href="#benchmarks"
            onClick={() => setMobileMenuOpen(false)}
            className={isLight ? "block text-sm text-slate-700" : "block text-sm text-slate-300"}
          >
            Resources
          </a>
          <a
            href="#pricing"
            onClick={() => setMobileMenuOpen(false)}
            className={isLight ? "block text-sm text-slate-700" : "block text-sm text-slate-300"}
          >
            Pricing
          </a>
          <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAudit();
              }}
              className={cn(
                "w-full py-2.5 rounded-full font-semibold text-xs",
                isLight ? "bg-black text-white" : "bg-white text-black"
              )}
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
