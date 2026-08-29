"use client";

import React, { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { createTopDockController } from "./topDockController";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "../../theme-provider";
import "./top-dock.css";

export interface DockItem {
  id: string;
  label: string;
  href?: string;
  icon: ReactNode;
}

export interface AnimatedTopDockProps {
  variant?: "modern" | "sable" | "retro" | "glass";
  proximity?: number;
  spring?: number;
  damping?: number;
  widthGrowth?: number;
  heightGrowth?: number;
  drop?: number;
  items?: readonly DockItem[];
  brandTitle?: string;
  brandSubtitle?: string;
  ctaText?: string;
  onCtaClick?: () => void;
  className?: string;
}

const DEFAULT_MODERN_ITEMS: readonly DockItem[] = [
  {
    id: "live-audit",
    label: "Live Audit",
    href: "#matrix",
    icon: (
      <svg viewBox="0 0 16 16" fill="currentColor">
        <path d="M8 1.9 14.1 5v6L8 14.1 1.9 11V5z" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M1.9 5 8 8.1 14.1 5M8 8.1v6" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    id: "bvi-index",
    label: "BVI Index",
    href: "#matrix",
    icon: (
      <svg viewBox="0 0 16 16" fill="currentColor">
        <path d="M8 1.9 14.4 5.6 8 9.3 1.6 5.6z" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="m2.6 8 5.4 3.1L13.4 8M2.6 10.7 8 13.8l5.4-3.1" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    id: "crawlers",
    label: "Crawlers",
    href: "#crawlers",
    icon: (
      <svg viewBox="0 0 16 16" fill="currentColor">
        <rect x="2" y="2" width="5" height="5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <rect x="9" y="2" width="5" height="5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <rect x="2" y="9" width="5" height="5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <rect x="9" y="9" width="5" height="5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    id: "benchmarks",
    label: "Benchmarks",
    href: "#benchmarks",
    icon: (
      <svg viewBox="0 0 16 16" fill="currentColor">
        <path d="M3.4 2.4h5.4l3.8 3.8v7.4H3.4z" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M8.8 2.4v3.8h3.8M5.9 9h4.2M5.9 11.2h3" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    id: "pricing",
    label: "Pricing",
    href: "#pricing",
    icon: (
      <svg viewBox="0 0 16 16" fill="currentColor">
        <path d="M8.6 2.2H13v4.4l-6.6 6.6a1.2 1.2 0 0 1-1.7 0L2.2 10.5a1.2 1.2 0 0 1 0-1.7z" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="10.6" cy="4.6" r=".9" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    id: "faq",
    label: "FAQ",
    href: "#faq",
    icon: (
      <svg viewBox="0 0 16 16" fill="currentColor">
        <circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M8 4.6V8l2.4 1.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
];

export function AnimatedTopDock({
  proximity = 122,
  spring = 0.19,
  damping = 0.7,
  widthGrowth = 17,
  heightGrowth = 16,
  drop = 3.5,
  items = DEFAULT_MODERN_ITEMS,
  ctaText = "Run AI Audit",
  onCtaClick,
  className = "",
}: AnimatedTopDockProps) {
  const rootRef = useRef<HTMLElement>(null);
  const [activeItem, setActiveItem] = useState(items[0]?.id || "");
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    return createTopDockController(root, () => ({
      proximity,
      spring,
      damping,
      widthGrowth,
      heightGrowth,
      drop,
      lockTrack: true,
    }));
  }, [proximity, spring, damping, widthGrowth, heightGrowth, drop]);

  const handleItemClick = (item: DockItem) => {
    setActiveItem(item.id);
    if (item.href) {
      const target = document.querySelector(item.href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div className={cn("animated-top-dock-component atd-modern", isLight && "atd-light", className)}>
      {/* Upper Atmospheric Glow */}
      <div className="atd-modern__aurora" aria-hidden="true" />

      {/* Main Command Bar */}
      <header className={cn("atd-modern__bar", isLight && "bg-white/90 border-slate-200 shadow-md text-black")}>
        {/* Brand Wordmark with Official AIVI Logo */}
        <a
          href="/"
          className="atd-modern__brand group flex items-center gap-2"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <div className="relative h-7 w-28 flex items-center">
            {isLight ? (
              <Image
                src="/logos/01_AIVI_Logo_Horizontal_Light_transparent.png"
                alt="AIVI Logo"
                width={112}
                height={28}
                className="object-contain"
                priority
              />
            ) : (
              <Image
                src="/logos/04_AIVI_Logo_Horizontal_DarkBG_transparent.png"
                alt="AIVI Logo"
                width={112}
                height={28}
                className="object-contain"
                priority
              />
            )}
          </div>
        </a>

        {/* Centered Proximity Dock from 3004 */}
        <nav
          ref={rootRef}
          className="atd-modern__dock hidden md:flex"
          aria-label="Primary navigation"
          data-dock-state="idle"
          data-dock-max="0.00"
        >
          {items.map((item) => (
            <button
              key={item.id}
              className={cn("atd-modern__item", isLight && "text-slate-700 hover:text-black")}
              data-dock-item
              type="button"
              aria-pressed={activeItem === item.id}
              onClick={() => handleItemClick(item)}
            >
              <span className="atd-modern__icon" aria-hidden="true">
                {item.icon}
              </span>
              <span className="font-mono text-xs uppercase tracking-wider">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Right Action Callouts & B&W Theme Toggle */}
        <div className="atd-modern__actions flex items-center gap-3">
          {/* Black & White Theme Switcher */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className={cn(
              "p-2 rounded-full border transition-all cursor-pointer flex items-center justify-center",
              isLight
                ? "bg-slate-100 hover:bg-slate-200 border-slate-300 text-black shadow-sm"
                : "bg-[#141414] hover:bg-[#222222] border-white/20 text-white"
            )}
          >
            {isLight ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={() => {
              const pricing = document.querySelector("#pricing");
              if (pricing) pricing.scrollIntoView({ behavior: "smooth" });
            }}
            className={cn("atd-modern__ghost hidden sm:inline-block font-mono text-xs uppercase tracking-wider", isLight && "text-slate-700 hover:text-black")}
            type="button"
          >
            Pricing
          </button>

          <button
            onClick={onCtaClick}
            className={cn(
              "atd-modern__cta font-mono text-xs uppercase tracking-wider font-semibold cursor-pointer shadow-md",
              isLight
                ? "bg-black text-white hover:bg-slate-800"
                : "bg-white text-black hover:bg-slate-200"
            )}
            type="button"
          >
            <span>{ctaText}</span>
            <svg viewBox="0 0 16 16" aria-hidden="true" className="w-3.5 h-3.5">
              <path d="M3.2 8h9.1M8.6 4.3 12.4 8l-3.8 3.7" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
      </header>
    </div>
  );
}

export default AnimatedTopDock;
