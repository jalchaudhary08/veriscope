"use client";

import { Check, ArrowUpRight, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { SelectedPlanInfo } from "@/components/shared/PlanPreviewDialog";

const PLANS: (SelectedPlanInfo & { eyebrow: string; highlighted?: boolean; ctaLabel: string; fit: string })[] = [
  {
    eyebrow: "SINGLE AUDIT PASS", name: "One-Time Audit", price: "$29", cadence: "one-time",
    summary: "For a single utility bill packet, solar statement or contract-versus-invoice review. No subscription.",
    fit: "For one-off checks",
    ctaLabel: "Choose one-time audit",
    features: ["Up to 10 PDFs in a single audit batch", "Electricity, Solar, Comparison or Custom mode", "Discrepancy report with page references", "CSV & JSON structured export"],
  },
  {
    eyebrow: "RECURRING TEAMS", name: "Monthly Pro", price: "$99", cadence: "/ month",
    summary: "For finance and operations teams reviewing recurring utility bills, vendor invoices and custom checklists.",
    fit: "For monthly reviews",
    highlighted: true,
    ctaLabel: "Choose Monthly Pro",
    features: ["Up to 150 PDFs audited per month", "Saved custom audit instruction templates", "Multi-document cross-comparison workflows", "Side-by-side discrepancy inspector & exports"],
  },
  {
    eyebrow: "ANNUAL COMMITMENT", name: "Annual OS", price: "$799", cadence: "/ year",
    summary: "Full-year access at a 32% discount compared with monthly billing, designed for multi-site operators and controllers.",
    fit: "For ongoing operations",
    ctaLabel: "Choose Annual OS",
    features: ["Up to 2,000 PDFs audited per year", "Unlimited custom rule sets & presets", "Priority batch processing queue", "Dedicated audit history & variance archive"],
  },
];

interface PricingSectionProps { onSelectPlan: (plan: SelectedPlanInfo) => void; }

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section id="pricing" className="pb-20 sm:pb-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeader eyebrow="03 / SIMPLE, TRANSPARENT PRICING"
          title="Choose the level of review that fits your team."
          italicWord="fits your team" align="center" />
        <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-6 text-ink-muted">Start with one audit or choose a plan for repeat document reviews. No confusing usage maths.</p>

        <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-3">
          {PLANS.map((plan, index) => {
            const isDark = Boolean(plan.highlighted);
            return (
              <div key={plan.name}
                className={isDark
                  ? "relative flex flex-col overflow-hidden rounded-[28px] border border-charcoal bg-charcoal p-6 text-cream shadow-float ring-1 ring-accent/25 sm:p-8 lg:scale-[1.025] lg:z-10"
                  : "group relative flex flex-col overflow-hidden rounded-[28px] border border-border-warm bg-cream-elevated p-6 text-ink shadow-[0_5px_22px_rgba(39,32,24,.035)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-soft sm:p-8"}>
                {isDark ? <div className="pointer-events-none absolute -right-14 -top-20 h-52 w-52 rounded-full bg-accent/15 blur-3xl" /> : null}
                <div className="relative flex items-center justify-between gap-2">
                  <span className={`font-mono text-[9px] font-semibold uppercase tracking-[.2em] ${isDark ? "text-[#F08A68]" : "text-accent"}`}>{plan.eyebrow}</span>
                  {isDark ? <Badge variant="dark" className="border-accent/40 bg-accent/10 text-[#F08A68]"><Sparkles className="mr-1 h-3 w-3" /> MOST POPULAR</Badge> : <span className="font-mono text-[9px] text-ink-subtle">0{index + 1} / 03</span>}
                </div>

                <div className="relative mt-5">
                  <h3 className="font-serif text-[27px] tracking-[-.025em]">{plan.name}</h3>
                  <p className={`mt-1 text-xs ${isDark ? "text-cream/55" : "text-ink-muted"}`}>{plan.fit}</p>
                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="font-serif text-[54px] leading-none tracking-[-.06em]">{plan.price}</span>
                    <span className={`font-mono text-[11px] ${isDark ? "text-cream/60" : "text-ink-muted"}`}>{plan.cadence}</span>
                  </div>
                  <p className={`mt-4 min-h-[68px] text-[13px] leading-6 ${isDark ? "text-cream/70" : "text-ink-muted"}`}>{plan.summary}</p>
                </div>

                <ul className={`relative mt-6 space-y-3 border-t pt-6 ${isDark ? "border-white/15" : "border-border-warm"}`}>
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[13px] leading-5">
                      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${isDark ? "bg-emerald-400/10 text-emerald-300" : "bg-sage-soft text-sage"}`}><Check className="h-3 w-3" /></span>
                      <span className={isDark ? "text-cream/90" : "text-ink"}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button type="button" variant={isDark ? "default" : "dark"} className="relative mt-auto h-12 w-full rounded-full text-[10px] font-bold uppercase tracking-[.12em] transition-transform active:scale-[.98] sm:mt-8"
                  onClick={() => onSelectPlan(plan)}>
                  {plan.ctaLabel} <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
