"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { MarqueeTicker } from "@/components/marquee-ticker";
import { OperationsCloudMatrix } from "@/components/operations-cloud-matrix";
import { CrawlerEcosystemSection } from "@/components/crawler-ecosystem-section";
import { BenchmarkDossiers } from "@/components/benchmark-dossiers";
import { PricingSection } from "@/components/pricing-section";
import { FAQSection } from "@/components/faq-section";
import { Footer } from "@/components/footer";
import { LiveAuditModal } from "@/components/live-audit-modal";

export default function Home() {
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [auditDomain, setAuditDomain] = useState("zerodha.com");

  const handleOpenAudit = (domain: string = "zerodha.com") => {
    setAuditDomain(domain);
    setAuditModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#050608] text-white flex flex-col justify-between selection:bg-[#2563eb] selection:text-white">
      {/* Top Navbar with H2 Recap Banner */}
      <Navbar onOpenAudit={() => handleOpenAudit()} />

      {/* DOSS Exact Hero with 3D Isometric Stack & Wireframe Globe */}
      <HeroSection onOpenAudit={() => handleOpenAudit()} />

      {/* 6-Column Bottom Hero Ticker */}
      <MarqueeTicker />

      {/* Operations Cloud Ingestion Matrix */}
      <OperationsCloudMatrix />

      {/* Multi-Model Crawler Ingestion Stream */}
      <CrawlerEcosystemSection />

      {/* Real-World High-Intent Benchmarks */}
      <BenchmarkDossiers />

      {/* Sovereign INR / Global Pricing */}
      <PricingSection onOpenAudit={() => handleOpenAudit()} />

      {/* FAQ Section */}
      <FAQSection />

      {/* Architectural Corporate Footer */}
      <Footer />

      {/* Live Audit Simulation Modal */}
      <LiveAuditModal
        isOpen={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
        initialDomain={auditDomain}
      />
    </main>
  );
}
