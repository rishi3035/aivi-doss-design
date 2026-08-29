"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Shield, Building2, MapPin, Mail, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "./theme-provider";

export function Footer() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <footer
      className={cn(
        "border-t pt-16 pb-12 transition-colors duration-300",
        isLight ? "bg-[#ffffff] text-[#0f172a] border-slate-200" : "bg-[#000000] text-white border-white/10"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b",
            isLight ? "border-slate-200" : "border-white/10"
          )}
        >
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="relative h-7 w-28 flex items-center">
                {isLight ? (
                  <Image
                    src="/logos/01_AIVI_Logo_Horizontal_Light_transparent.png"
                    alt="AIVI Logo"
                    width={120}
                    height={28}
                    className="object-contain"
                  />
                ) : (
                  <Image
                    src="/logos/04_AIVI_Logo_Horizontal_DarkBG_transparent.png"
                    alt="AIVI Logo"
                    width={120}
                    height={28}
                    className="object-contain"
                  />
                )}
              </div>
            </Link>
            <p
              className={cn(
                "text-xs font-light leading-relaxed max-w-sm",
                isLight ? "text-slate-600" : "text-[#a3a3a3]"
              )}
            >
              The premier Generative Engine Optimization (GEO) platform by <strong>AIVI Intelligence Private Limited</strong>. Powering autonomous citation dominance across ChatGPT, Perplexity, Claude, and Gemini with the Bharat Visibility Index.
            </p>

            <div
              className={cn(
                "pt-2 text-xs font-mono space-y-1.5 font-light",
                isLight ? "text-slate-600" : "text-white/70"
              )}
            >
              <div className="flex items-center gap-2 font-semibold">
                <Shield className="w-3.5 h-3.5" />
                <span>DPIIT Recognized Startup DIPP162791</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="w-3.5 h-3.5 opacity-60" />
                <span>CIN: U72900UP2024PTC198421</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 opacity-60" />
                <span>Medical College Road, Basharatpur, Gorakhpur, UP 273004</span>
              </div>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider mb-4 font-bold">
              Platform
            </h4>
            <ul
              className={cn(
                "space-y-2.5 text-xs font-light",
                isLight ? "text-slate-600" : "text-[#a3a3a3]"
              )}
            >
              <li><a href="#matrix" className={isLight ? "hover:text-black" : "hover:text-white"}>Operations Cloud</a></li>
              <li><a href="#crawlers" className={isLight ? "hover:text-black" : "hover:text-white"}>Crawler Ecosystem</a></li>
              <li><a href="#benchmarks" className={isLight ? "hover:text-black" : "hover:text-white"}>Benchmark Matrix</a></li>
              <li><a href="#pricing" className={isLight ? "hover:text-black" : "hover:text-white"}>Sovereign Pricing</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider mb-4 font-bold">
              Products
            </h4>
            <ul
              className={cn(
                "space-y-2.5 text-xs font-light",
                isLight ? "text-slate-600" : "text-[#a3a3a3]"
              )}
            >
              <li><a href="https://hackmywebsite.io/" target="_blank" rel="noopener noreferrer" className={isLight ? "hover:text-black" : "hover:text-white"}>Hack My Website</a></li>
              <li><a href="https://aivilabs.com/" target="_blank" rel="noopener noreferrer" className={isLight ? "hover:text-black" : "hover:text-white"}>AIVI Labs</a></li>
              <li><a href="https://nyayadraft.in/" target="_blank" rel="noopener noreferrer" className={isLight ? "hover:text-black" : "hover:text-white"}>NYAYA-DRAFT</a></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider mb-4 font-bold">
              Support
            </h4>
            <div
              className={cn(
                "space-y-2.5 text-xs font-light",
                isLight ? "text-slate-600" : "text-[#a3a3a3]"
              )}
            >
              <a href="mailto:support@aiviintelligence.com" className="flex items-center gap-2 hover:underline">
                <Mail className="w-3.5 h-3.5 opacity-60" />
                <span>support@aiviintelligence.com</span>
              </a>
              <a href="tel:+918299863488" className="flex items-center gap-2 hover:underline">
                <Phone className="w-3.5 h-3.5 opacity-60" />
                <span>+91 82998 63488</span>
              </a>
            </div>
          </div>
        </div>

        <div
          className={cn(
            "pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono gap-4",
            isLight ? "text-slate-500" : "text-white/50"
          )}
        >
          <p>© 2026 AIVI Intelligence Private Limited. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#pricing" className={isLight ? "hover:text-black" : "hover:text-white"}>Privacy Policy</a>
            <a href="#pricing" className={isLight ? "hover:text-black" : "hover:text-white"}>Terms of Service</a>
            <a href="#faq" className={isLight ? "hover:text-black" : "hover:text-white"}>Security Disclosures</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
