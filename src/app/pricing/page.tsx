"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PricingSection } from "@/components/sections/PricingSection";
import { RoiCalculatorSection } from "@/components/sections/RoiCalculatorSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";
import {
  PlanPreviewDialog,
  type SelectedPlanInfo,
} from "@/components/shared/PlanPreviewDialog";
import { Badge } from "@/components/ui/badge";

export default function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlanInfo | null>(
    null
  );
  const [planDialogOpen, setPlanDialogOpen] = useState(false);

  const handleSelectPlan = (plan: SelectedPlanInfo) => {
    setSelectedPlan(plan);
    setPlanDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />

      <main>
        <section className="pt-10 sm:pt-14">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <Badge variant="accent">TRANSPARENT PLANS &amp; WORKLOAD MODEL</Badge>
            <h1 className="mt-4 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
              Flat-rate pricing for single audits or ongoing teams.
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
              Start with a $29 one-time pass or choose monthly and annual plans
              for recurring bill and contract audits. Payment checkout is
              disabled during Phase 1 preview.
            </p>
          </div>
        </section>

        <div className="mt-10">
          <PricingSection onSelectPlan={handleSelectPlan} />
        </div>

        <RoiCalculatorSection />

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
