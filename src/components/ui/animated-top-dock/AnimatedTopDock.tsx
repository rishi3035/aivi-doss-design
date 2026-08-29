"use client";

import React, { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { createTopDockController, type TopDockOptions } from "./topDockController";
import { useTheme } from "../../theme-provider";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import "./top-dock.css";

export interface DockItem {
  id: string;
  label: string;
  href?: string;
  icon: ReactNode;
}

export interface AnimatedTopDockProps {
  proximity?: number;
  spring?: number;
  damping?: number;
  widthGrowth?: number;
  heightGrowth?: number;
  drop?: number;
  items?: readonly DockItem[];
  ctaText?: string;
  onCtaClick?: () => void;
  className?: string;
}

export function AnimatedTopDock({
  proximity = 122,
  spring = 0.19,
  damping = 0.7,
  widthGrowth = 17,
  heightGrowth = 16,
  drop = 3.5,
  items = [],
  ctaText = "Book Demo",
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
    <div className={`animated-top-dock-component atd-modern ${className}`}>
      {/* Main Command Bar */}
      <header className="atd-modern__bar">
        {/* Brand Wordmark with Micro-Proportioned Logo */}
        <a
          href="/"
          className="atd-modern__brand group pl-1 pr-2 flex items-center"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <div className="relative h-[18px] w-[74px] flex items-center justify-center">
            {isLight ? (
              <Image
                src="/logos/01_AIVI_Logo_Horizontal_Light_transparent.png"
                alt="AIVI"
                width={74}
                height={18}
                className="object-contain max-h-[18px] w-auto transition-transform group-hover:scale-105"
                priority
              />
            ) : (
              <Image
                src="/logos/04_AIVI_Logo_Horizontal_DarkBG_transparent.png"
                alt="AIVI"
                width={74}
                height={18}
                className="object-contain max-h-[18px] w-auto transition-transform group-hover:scale-105"
                priority
              />
            )}
          </div>
        </a>

        {/* Centered Proximity Dock */}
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
              className="atd-modern__item"
              data-dock-item
              type="button"
              aria-pressed={activeItem === item.id}
              onClick={() => handleItemClick(item)}
            >
              <span className="atd-modern__icon" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Right Action Callouts & Theme Switcher */}
        <div className="atd-modern__actions">
          {/* Black & White Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className={cn(
              "p-2 rounded-full border transition-all cursor-pointer flex items-center justify-center",
              isLight
                ? "bg-slate-100 hover:bg-slate-200 border-slate-300 text-black"
                : "bg-white/10 hover:bg-white/20 border-white/20 text-white"
            )}
          >
            {isLight ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={() => {
              const pricing = document.querySelector("#pricing");
              if (pricing) pricing.scrollIntoView({ behavior: "smooth" });
            }}
            className="atd-modern__ghost hidden sm:inline-block"
            type="button"
          >
            Pricing
          </button>

          <button
            onClick={onCtaClick}
            className="atd-modern__cta"
            type="button"
          >
            <span>{ctaText}</span>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3.2 8h9.1M8.6 4.3 12.4 8l-3.8 3.7" />
            </svg>
          </button>
        </div>
      </header>
    </div>
  );
}

export default AnimatedTopDock;
