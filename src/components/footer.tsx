"use client";

import React from "react";
import Link from "next/link";
import { Shield, Building2, MapPin, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#050608] text-white border-t border-white/[0.08] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/[0.06]">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div className="w-3.5 h-3.5 bg-white rounded-sm" />
                <div className="w-3.5 h-3.5 border-2 border-white rounded-sm" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white uppercase font-sans">
                AIVI
              </span>
            </Link>
            <p className="text-xs text-[#94a3b8] font-light leading-relaxed max-w-sm">
              The premier Generative Engine Optimization (GEO) platform by <strong>AIVI Intelligence Private Limited</strong>. Powering autonomous citation dominance across ChatGPT, Perplexity, Claude, and Gemini with the Bharat Visibility Index.
            </p>

            <div className="pt-2 text-xs font-mono text-slate-400 space-y-1.5 font-light">
              <div className="flex items-center gap-2 text-[#3b82f6]">
                <Shield className="w-3.5 h-3.5" />
                <span>DPIIT Recognized Startup DIPP162791</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="w-3.5 h-3.5 text-slate-500" />
                <span>CIN: U72900UP2024PTC198421</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                <span>Medical College Road, Basharatpur, Gorakhpur, UP 273004</span>
              </div>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-xs font-mono text-white uppercase tracking-wider mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-light">
              <li><a href="#matrix" className="hover:text-[#3b82f6] transition-colors">Operations Cloud</a></li>
              <li><a href="#crawlers" className="hover:text-[#3b82f6] transition-colors">Crawler Ecosystem</a></li>
              <li><a href="#benchmarks" className="hover:text-[#3b82f6] transition-colors">Benchmark Matrix</a></li>
              <li><a href="#pricing" className="hover:text-[#3b82f6] transition-colors">Sovereign Pricing</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-xs font-mono text-white uppercase tracking-wider mb-4">
              Products
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-light">
              <li><a href="https://hackmywebsite.io/" target="_blank" rel="noopener noreferrer" className="hover:text-[#3b82f6] transition-colors">Hack My Website</a></li>
              <li><a href="https://aivilabs.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#3b82f6] transition-colors">AIVI Labs</a></li>
              <li><a href="https://nyayadraft.in/" target="_blank" rel="noopener noreferrer" className="hover:text-[#3b82f6] transition-colors">NYAYA-DRAFT</a></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="text-xs font-mono text-white uppercase tracking-wider mb-4">
              Support
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400 font-light">
              <a href="mailto:support@aiviintelligence.com" className="flex items-center gap-2 hover:text-[#3b82f6] transition-colors">
                <Mail className="w-3.5 h-3.5 text-slate-500" />
                <span>support@aiviintelligence.com</span>
              </a>
              <a href="tel:+918299863488" className="flex items-center gap-2 hover:text-[#3b82f6] transition-colors">
                <Phone className="w-3.5 h-3.5 text-slate-500" />
                <span>+91 82998 63488</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-500 gap-4">
          <p>© 2026 AIVI Intelligence Private Limited. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#pricing" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#pricing" className="hover:text-slate-300 transition-colors">Terms of Service</a>
            <a href="#faq" className="hover:text-slate-300 transition-colors">Security Disclosures</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
