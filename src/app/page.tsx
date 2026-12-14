"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AuditSelectionSection } from "@/components/sections/AuditSelectionSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { DiscrepancyReportSection } from "@/components/sections/DiscrepancyReportSection";
import { RoiCalculatorSection } from "@/components/sections/RoiCalculatorSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { SecuritySection } from "@/components/sections/SecuritySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";
import {
  PlanPreviewDialog,
  type SelectedPlanInfo,
} from "@/components/shared/PlanPreviewDialog";
import type { AuditModeId } from "@/data/sampleAudits";

export default function HomePage() {
  const [selectedMode, setSelectedMode] = useState<AuditModeId>("electricity");
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlanInfo | null>(
    null
  );
  const [planDialogOpen, setPlanDialogOpen] = useState(false);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectPlan = (plan: SelectedPlanInfo) => {
    setSelectedPlan(plan);
    setPlanDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />

      <main>
        <HeroSection
          selectedMode={selectedMode}
          onSelectMode={setSelectedMode}
          onNavigate={handleNavigate}
        />

        <AuditSelectionSection />

        <HowItWorksSection />

        <CapabilitiesSection />

        <DiscrepancyReportSection />

        <RoiCalculatorSection />

        <PricingSection onSelectPlan={handleSelectPlan} />

        <SecuritySection />

        <FaqSection />

        <CtaSection />
      </main>

      <Footer />

      <PlanPreviewDialog
        plan={selectedPlan}
        open={planDialogOpen}
        onOpenChange={setPlanDialogOpen}
      />
    </div>
  );
}
