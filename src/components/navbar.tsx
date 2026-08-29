"use client";

import React, { useState } from "react";
import { AnimatedTopDock, DockItem } from "./ui/animated-top-dock/AnimatedTopDock";
import { Menu, X, Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "./theme-provider";

interface NavbarProps {
  onOpenAudit: () => void;
}

export function Navbar({ onOpenAudit }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  const NAV_ITEMS: readonly DockItem[] = [
    {
      id: "matrix",
      label: "Platform",
      href: "#matrix",
      icon: (
        <svg viewBox="0 0 16 16">
          <rect x="2" y="2" width="5" height="5" rx="1" />
          <rect x="9" y="2" width="5" height="5" rx="1" />
          <rect x="2" y="9" width="5" height="5" rx="1" />
          <rect x="9" y="9" width="5" height="5" rx="1" />
        </svg>
      ),
    },
    {
      id: "crawlers",
      label: "Crawlers",
      href: "#crawlers",
      icon: (
        <svg viewBox="0 0 16 16">
          <path d="M8 1.9 14.1 5v6L8 14.1 1.9 11V5z" />
          <path d="M1.9 5 8 8.1 14.1 5M8 8.1v6" />
        </svg>
      ),
    },
    {
      id: "benchmarks",
      label: "Benchmarks",
      href: "#benchmarks",
      icon: (
        <svg viewBox="0 0 16 16">
          <path d="M3.4 2.4h5.4l3.8 3.8v7.4H3.4z" />
          <path d="M8.8 2.4v3.8h3.8M5.9 9h4.2M5.9 11.2h3" />
        </svg>
      ),
    },
    {
      id: "pricing",
      label: "Pricing",
      href: "#pricing",
      icon: (
        <svg viewBox="0 0 16 16">
          <path d="M8.6 2.2H13v4.4l-6.6 6.6a1.2 1.2 0 0 1-1.7 0L2.2 10.5a1.2 1.2 0 0 1 0-1.7z" />
          <circle cx="10.6" cy="4.6" r=".9" />
        </svg>
      ),
    },
    {
      id: "faq",
      label: "FAQ",
      href: "#faq",
      icon: (
        <svg viewBox="0 0 16 16">
          <circle cx="8" cy="5.5" r="2" />
          <path d="M8 9.5v2M8 13.5h.01" />
        </svg>
      ),
    },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Fixed Animated Command Dock */}
      <AnimatedTopDock
        proximity={122}
        spring={0.19}
        damping={0.7}
        widthGrowth={17}
        heightGrowth={16}
        drop={3.5}
        items={NAV_ITEMS}
        ctaText="Book Demo"
        onCtaClick={() => onOpenAudit()}
      />

      {/* Mobile Drawer Floating Trigger */}
      <div className="md:hidden fixed top-3 right-4 z-50 flex items-center gap-2">
        <button
          onClick={toggleTheme}
          aria-label="Toggle Theme"
          className={cn(
            "w-9 h-9 rounded-full border flex items-center justify-center backdrop-blur-md shadow-md cursor-pointer",
            isLight
              ? "bg-white border-slate-300 text-black"
              : "bg-[#111116]/90 border-white/10 text-white"
          )}
        >
          {isLight ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
        </button>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={cn(
            "w-9 h-9 rounded-full border flex items-center justify-center backdrop-blur-md shadow-md cursor-pointer",
            isLight
              ? "bg-white border-slate-300 text-black"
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
            "md:hidden fixed inset-x-4 top-16 p-6 rounded-3xl border backdrop-blur-2xl shadow-2xl z-50 space-y-4",
            isLight ? "bg-white/95 border-slate-300 text-black" : "bg-[#0A0A12]/95 border-white/10 text-white"
          )}
        >
          <div className="flex flex-col space-y-2">
            {NAV_ITEMS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 text-sm font-light py-2 border-b transition-colors",
                  isLight ? "text-slate-700 hover:text-black border-slate-100" : "text-[#A3A3A3] hover:text-white border-white/5"
                )}
              >
                <span className="w-4 h-4">{link.icon}</span>
                <span>{link.label}</span>
              </a>
            ))}
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAudit();
            }}
            className={cn(
              "w-full py-3 rounded-full text-xs font-mono font-bold uppercase tracking-wider shadow-lg cursor-pointer",
              isLight ? "bg-black text-white" : "bg-white text-black"
            )}
          >
            Book a demo
          </button>
        </div>
      )}
    </header>
  );
}

export default Navbar;
