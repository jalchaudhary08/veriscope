"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

interface RoiCalculatorSectionProps {
  onNavigate?: (id: string) => void;
}

export function RoiCalculatorSection({ onNavigate }: RoiCalculatorSectionProps) {
  const [monthlyDocs, setMonthlyDocs] = useState(120);
  const [minutesPerDoc, setMinutesPerDoc] = useState(25);
  const [hourlyCost, setHourlyCost] = useState(55);

  // Transparent deterministic math based strictly on user inputs:
  const manualHoursPerMonth = (monthlyDocs * minutesPerDoc) / 60;
  // Assume ~85% review time reduction as an interactive model parameter (clearly labeled)
  const estimatedHoursSavedMonthly = Math.round(manualHoursPerMonth * 0.85);
  const estimatedHoursSavedAnnual = estimatedHoursSavedMonthly * 12;
  const estimatedAnnualLaborOffset = estimatedHoursSavedAnnual * hourlyCost;
  const annualPlatformCost = 799; // Annual plan
  const netEstimatedOffset = estimatedAnnualLaborOffset - annualPlatformCost;

  return (
    <section id="pricing-roi" className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border-warm bg-cream-elevated p-6 sm:p-10">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
            05 / INTERACTIVE TIME & COST ESTIMATOR
          </p>
          <h2 className="mt-2.5 font-serif text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
            Estimate your annual document review workload.
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Adjust the sliders below to model manual review hours and labor
            cost based on your team&apos;s own volume.
          </p>

          {/* 3 Interactive Sliders */}
          <div className="mt-8 space-y-7">
            <div>
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="font-medium text-ink">
                  Monthly PDFs Audited (Bills, Contracts, Statements)
                </span>
                <span className="font-mono text-sm font-semibold text-accent">
                  {monthlyDocs} docs / mo
                </span>
              </div>
              <Slider
                value={[monthlyDocs]}
                min={10}
                max={500}
                step={10}
                onValueChange={([v]) => setMonthlyDocs(v)}
                aria-label="Monthly PDFs audited"
              />
            </div>

            <div>
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="font-medium text-ink">
                  Avg. Manual Review Time per Document
                </span>
                <span className="font-mono text-sm font-semibold text-accent">
                  {minutesPerDoc} min
                </span>
              </div>
              <Slider
                value={[minutesPerDoc]}
                min={5}
                max={90}
                step={5}
                onValueChange={([v]) => setMinutesPerDoc(v)}
                aria-label="Average manual review time per document"
              />
            </div>

            <div>
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="font-medium text-ink">
                  Blended Reviewer Hourly Cost
                </span>
                <span className="font-mono text-sm font-semibold text-accent">
                  ${hourlyCost} / hr
                </span>
              </div>
              <Slider
                value={[hourlyCost]}
                min={25}
                max={150}
                step={5}
                onValueChange={([v]) => setHourlyCost(v)}
                aria-label="Blended reviewer hourly cost"
              />
            </div>
          </div>

          {/* Dark Charcoal Output Panel */}
          <div className="mt-9 rounded-2xl border border-charcoal-border bg-charcoal p-6 text-cream sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-charcoal-border pb-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cream/60">
                ESTIMATED WORKLOAD MODEL (85% REVIEW TIME REDUCTION ASSUMPTION)
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6EE7B7]">
                BENCHMARKED VS. $799/YR PLAN
              </span>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-cream/55">
                  CURRENT MANUAL REVIEW TIME
                </p>
                <p className="mt-1 font-mono text-2xl font-semibold text-cream sm:text-3xl">
                  {Math.round(manualHoursPerMonth)} hrs / mo
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-cream/55">
                  EST. ANNUAL LABOR COST OFFSET
                </p>
                <p className="mt-1 font-mono text-2xl font-semibold text-[#F48B6C] sm:text-3xl">
                  {formatCurrency(estimatedAnnualLaborOffset)} / yr
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-cream/55">
                  EST. HOURS RECLAIMED ANNUALLY
                </p>
                <p className="mt-1 font-mono text-2xl font-semibold text-cream sm:text-3xl">
                  {estimatedHoursSavedAnnual} hrs / yr
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-cream/55">
                  NET ESTIMATE AFTER ANNUAL PLAN ($799)
                </p>
                <p className="mt-1 font-mono text-2xl font-semibold text-[#6EE7B7] sm:text-3xl">
                  {netEstimatedOffset >= 0 ? "+" : ""}
                  {formatCurrency(netEstimatedOffset)} / yr
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-charcoal-border pt-5 sm:flex-row sm:items-center">
              <p className="text-xs text-cream/60">
                Illustrative calculation only; excludes any billing overcharges
                identified.
              </p>
              {onNavigate ? (
                <Button
                  type="button"
                  onClick={() => onNavigate("audit-workspace")}
                  className="shrink-0 font-mono text-xs uppercase tracking-wider"
                >
                  Try Sample Audit
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              ) : (
                <Button
                  asChild
                  className="shrink-0 font-mono text-xs uppercase tracking-wider"
                >
                  <Link href="/workspace">
                    Open Sample Workspace
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
