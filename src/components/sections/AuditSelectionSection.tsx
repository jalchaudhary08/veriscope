"use client";

import Link from "next/link";
import { ArrowRight, Zap, Sun, GitCompare, SlidersHorizontal } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/button";
import { AUDIT_MODES, type AuditModeId } from "@/data/sampleAudits";

const MODE_ICONS: Record<AuditModeId, React.ElementType> = {
  electricity: Zap,
  solar: Sun,
  comparison: GitCompare,
  custom: SlidersHorizontal,
};

const SIMPLE_DESCRIPTIONS: Record<AuditModeId, string> = {
  electricity: "Check commercial electricity bills for incorrect rates, charges and missed credits.",
  solar: "Compare solar production with utility credits and your agreed PPA rates.",
  comparison: "Compare contracts, quotes and invoices to spot changed prices or missing terms.",
  custom: "Set your own plain-English checks for PDFs, records and business documents.",
};

export function AuditSelectionSection() {
  return (
    <section id="audit-products" className="scroll-mt-28 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <SectionHeader eyebrow="FOUR TOOLS · ONE AUDIT WORKSPACE"
            title="Choose what you need to check."
            italicWord="what you need" />
          <p className="max-w-md text-base leading-relaxed text-ink-muted">
            Upload your documents, choose an audit, and review a clear report showing what matches and what needs attention.
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {(Object.keys(AUDIT_MODES) as AuditModeId[]).map((modeId) => {
            const item = AUDIT_MODES[modeId];
            const Icon = MODE_ICONS[modeId];
            return (
              <Link key={modeId} href={item.slug}
                className="group flex min-h-[245px] flex-col rounded-2xl border border-border-warm bg-cream-elevated p-5 transition-all duration-200 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-accent">{item.code}</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-warm bg-cream text-accent transition-colors group-hover:border-accent/30 group-hover:bg-accent/10"><Icon className="h-5 w-5" /></span>
                </div>
                <h3 className="mt-5 font-serif text-2xl leading-tight text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{SIMPLE_DESCRIPTIONS[modeId]}</p>
                <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-ink">Open tool <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            );
          })}
        </div>
        <div className="mt-7 flex flex-col gap-4 rounded-2xl border border-charcoal-border bg-charcoal p-5 text-cream sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div><p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#F48B6C]">CLEAR, FLAT-RATE PLANS</p><p className="mt-1 font-serif text-2xl">One audit or recurring monthly checks.</p></div>
          <Button asChild variant="default" size="lg" className="shrink-0"><Link href="/pricing">View pricing <ArrowRight className="h-4 w-4" /></Link></Button>
        </div>
      </div>
    </section>
  );
}
