"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { MarqueeTicker } from "@/components/marquee-ticker";
import { InteractiveIntentCluster } from "@/components/interactive-intent-cluster";
import { AiVsGoogleSimulator } from "@/components/ai-vs-google-simulator";
import { OperationsCloudMatrix } from "@/components/operations-cloud-matrix";
import { LlmsManifestVisualizer } from "@/components/llms-manifest-visualizer";
import { CrawlerEcosystemSection } from "@/components/crawler-ecosystem-section";
import { RoiCitationCalculator } from "@/components/roi-citation-calculator";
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
    <main className="min-h-screen bg-[#000000] text-white flex flex-col justify-between selection:bg-white selection:text-black">
      {/* Top Navbar with H2 Recap Banner */}
      <Navbar onOpenAudit={() => handleOpenAudit()} />

      {/* DOSS Exact Hero with 3D Isometric Stack & Wireframe Globe */}
      <HeroSection onOpenAudit={() => handleOpenAudit()} />

      {/* 6-Column Bottom Hero Ticker */}
      <MarqueeTicker />

      {/* 1. Wope-Style Interactive Prompt Intent Clusters */}
      <InteractiveIntentCluster />

      {/* 2. Interactive AI vs Google 10 Blue Links Split Search Simulator */}
      <AiVsGoogleSimulator />

      {/* 3. Operations Cloud Ingestion Matrix */}
      <OperationsCloudMatrix />

      {/* 4. Surfer-Style /llms.txt Manifest & Schema Visualizer */}
      <LlmsManifestVisualizer />

      {/* 5. Multi-Model Crawler Ingestion Stream */}
      <CrawlerEcosystemSection />

      {/* 6. Interactive ROI & Citation Capture Value Calculator */}
      <RoiCitationCalculator />

      {/* 7. Real-World High-Intent Benchmarks */}
      <BenchmarkDossiers />

      {/* 8. Sovereign INR / Global Pricing */}
      <PricingSection onOpenAudit={() => handleOpenAudit()} />

      {/* 9. FAQ Section */}
      <FAQSection />

      {/* 10. Architectural Corporate Footer */}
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
