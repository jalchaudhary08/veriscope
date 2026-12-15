"use client";

import Link from "next/link";
import { ArrowUpRight, Zap, Sun, GitCompare, SlidersHorizontal, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/button";
import { AUDIT_MODES, type AuditModeId } from "@/data/sampleAudits";

const MODE_ICONS: Record<AuditModeId, React.ElementType> = {
  electricity: Zap, solar: Sun, comparison: GitCompare, custom: SlidersHorizontal,
};
const SIMPLE_DESCRIPTIONS: Record<AuditModeId, string> = {
  electricity: "Find incorrect tariff rates, unexpected charges and credits missing from commercial electricity bills.",
  solar: "Reconcile solar exports, net-metering credits and the rates in your power purchase agreement.",
  comparison: "Compare contracts, quotes and invoices to catch changed prices, terms or missing line items.",
  custom: "Create plain-English checks for the business PDFs and records your team works with every day.",
};

export function AuditSelectionSection() {
  return (
    <section id="audit-products" className="scroll-mt-32 py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <SectionHeader eyebrow="01 / FOUR PURPOSE-BUILT AUDIT TOOLS"
            title="One clear place to catch what others miss."
            italicWord="catch what others miss" />
          <p className="max-w-md text-sm leading-7 text-ink-muted sm:text-base">
            Choose the document you need to check. VeriScope organises the review, highlights what needs attention and keeps the evidence close to every finding.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-2 2xl:grid-cols-4">
          {(Object.keys(AUDIT_MODES) as AuditModeId[]).map((modeId, index) => {
            const item = AUDIT_MODES[modeId];
            const Icon = MODE_ICONS[modeId];
            return (
              <Link key={modeId} href={item.slug}
                className="group relative flex min-h-[260px] flex-col overflow-hidden rounded-[26px] border border-border-warm bg-cream-elevated p-6 shadow-[0_3px_14px_rgba(39,32,24,.025)] transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-float sm:p-7">
                <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-accent-soft/70 blur-2xl transition-transform duration-500 group-hover:scale-150" />
                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-[9px] font-semibold uppercase tracking-[.22em] text-accent">AUDIT 0{index + 1}</span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border-warm bg-white text-accent shadow-sm transition-all duration-300 group-hover:rotate-[-5deg] group-hover:border-accent/30 group-hover:bg-accent group-hover:text-white"><Icon className="h-5 w-5" /></span>
                </div>
                <h3 className="relative mt-7 font-serif text-[26px] leading-tight tracking-[-.025em] text-ink">{item.title}</h3>
                <p className="relative mt-3 text-[13px] leading-6 text-ink-muted sm:text-sm">{SIMPLE_DESCRIPTIONS[modeId]}</p>
                <span className="relative mt-auto flex items-center gap-2 pt-7 text-xs font-bold text-ink">
                  Explore this tool <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cream-muted transition-all group-hover:translate-x-1 group-hover:bg-accent group-hover:text-white"><ArrowUpRight className="h-3.5 w-3.5" /></span>
                </span>
              </Link>
            );
          })}
        </div>

        <div className="relative mt-6 flex flex-col gap-5 overflow-hidden rounded-[26px] border border-charcoal-border bg-charcoal p-6 text-cream shadow-float sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border border-white/5" />
          <div className="relative">
            <div className="flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[.2em] text-[#F08A68]"><Sparkles className="h-3.5 w-3.5" /> SIMPLE TO START · BUILT FOR REPEAT REVIEWS</div>
            <p className="mt-2 font-serif text-2xl leading-tight sm:text-[30px]">One document today. A clearer process every month.</p>
            <p className="mt-2 text-xs text-cream/60 sm:text-sm">See the sample workspace or compare the available plans.</p>
          </div>
          <Button asChild size="lg" className="relative h-12 shrink-0 rounded-full px-6 text-xs font-bold uppercase tracking-wider">
            <Link href="/pricing">Explore pricing <ArrowUpRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
