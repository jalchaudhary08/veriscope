"use client";

import { Check, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { SelectedPlanInfo } from "@/components/shared/PlanPreviewDialog";

const PLANS: (SelectedPlanInfo & {
  eyebrow: string;
  highlighted?: boolean;
  ctaLabel: string;
})[] = [
  {
    eyebrow: "SINGLE AUDIT PASS",
    name: "One-Time Audit",
    price: "$29",
    cadence: "one-time",
    summary:
      "Ideal for auditing a single utility bill packet, solar statement, or contract-vs-invoice comparison without a subscription.",
    ctaLabel: "Select $29 One-Time",
    features: [
      "Up to 10 PDFs in a single audit batch",
      "Electricity, Solar, Comparison, or Custom mode",
      "Full discrepancy report with page references",
      "CSV & JSON structured export",
    ],
  },
  {
    eyebrow: "RECURRING TEAMS",
    name: "Monthly Pro",
    price: "$99",
    cadence: "/ month",
    summary:
      "Built for finance and operations teams auditing recurring monthly utility bills, vendor invoices, and custom checklists.",
    highlighted: true,
    ctaLabel: "Select $99/mo Plan",
    features: [
      "Up to 150 PDFs audited per month",
      "Saved custom audit instruction templates",
      "Multi-document cross-comparison workflows",
      "Side-by-side discrepancy inspector & exports",
    ],
  },
  {
    eyebrow: "ANNUAL COMMITMENT",
    name: "Annual OS",
    price: "$799",
    cadence: "/ year",
    summary:
      "Full-year access at a 32% discount compared to monthly billing, designed for multi-site operators and controllers.",
    ctaLabel: "Select $799/yr Plan",
    features: [
      "Up to 2,000 PDFs audited per year",
      "Unlimited custom rule sets & presets",
      "Priority batch processing queue",
      "Dedicated audit history & variance archive",
    ],
  },
];

interface PricingSectionProps {
  onSelectPlan: (plan: SelectedPlanInfo) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section id="pricing" className="pb-16 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 / TRANSPARENT FLAT-RATE PRICING"
          title="Predictable pricing for single audits or ongoing teams."
          italicWord="ongoing teams"
          align="center"
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const isDark = Boolean(plan.highlighted);
            return (
              <div
                key={plan.name}
                className={
                  isDark
                    ? "flex flex-col justify-between rounded-2xl border border-charcoal-border bg-charcoal p-7 text-cream shadow-xl sm:p-8"
                    : "flex flex-col justify-between rounded-2xl border border-border-warm bg-cream-elevated p-7 text-ink sm:p-8"
                }
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] font-medium uppercase tracking-[0.14em] ${
                        isDark ? "text-[#F48B6C]" : "text-accent"
                      }`}
                    >
                      {plan.eyebrow}
                    </span>
                    {isDark ? (
                      <Badge
                        variant="dark"
                        className="border-accent/40 text-[#F48B6C]"
                      >
                        MOST POPULAR
                      </Badge>
                    ) : null}
                  </div>

                  <h3 className="mt-3 font-serif text-2xl">{plan.name}</h3>

                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="font-serif text-5xl tracking-tight">
                      {plan.price}
                    </span>
                    <span
                      className={`font-mono text-xs ${
                        isDark ? "text-cream/65" : "text-ink-muted"
                      }`}
                    >
                      {plan.cadence}
                    </span>
                  </div>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isDark ? "text-cream/75" : "text-ink-muted"
                    }`}
                  >
                    {plan.summary}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-current/10 pt-6">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isDark ? "text-[#6EE7B7]" : "text-sage"
                          }`}
                        />
                        <span className={isDark ? "text-cream/90" : "text-ink"}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  type="button"
                  variant={isDark ? "default" : "dark"}
                  className="mt-8 w-full font-mono text-xs uppercase tracking-wider"
                  onClick={() => onSelectPlan(plan)}
                >
                  {plan.ctaLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
