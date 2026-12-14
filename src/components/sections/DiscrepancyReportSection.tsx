"use client";

import { useEffect, useState } from "react";
import { Copy, Check, FileCheck2 } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  SAMPLE_DISCREPANCY_CHECKPOINTS,
  type DiscrepancyCheckpoint,
} from "@/data/sampleAudits";
import { cn } from "@/lib/utils";

interface DiscrepancyReportSectionProps {
  checkpoints?: DiscrepancyCheckpoint[];
  packetLabel?: string;
}

export function DiscrepancyReportSection({
  checkpoints = SAMPLE_DISCREPANCY_CHECKPOINTS,
  packetLabel = "SAMPLE_UTILITY_BILL_OCT_2026.PDF — DISCREPANCY PACKET",
}: DiscrepancyReportSectionProps) {
  const [activeId, setActiveId] = useState(checkpoints[0]?.id ?? "");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setActiveId(checkpoints[0]?.id ?? "");
  }, [checkpoints]);

  const activeItem =
    checkpoints.find((c) => c.id === activeId) ?? checkpoints[0];

  if (!activeItem) return null;

  const handleCopySummary = async () => {
    const text = `[SAMPLE DISCREPANCY] ${activeItem.title}\nSource: ${activeItem.sourceDoc} (${activeItem.pageRef})\nExpected: ${activeItem.expectedFormula}\nObserved: ${activeItem.observedOutput}\nImpact: ${activeItem.financialImpact}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section
      id="discrepancy-report"
      className="border-y border-border-warm bg-cream-elevated py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="04 / EXAMPLE DISCREPANCY REPORT"
            title="Anatomy of a VeriScope Finding"
            subtitle="Click any numbered checkpoint below to inspect how VeriScope pairs calculation errors, missing fields, and verified checks with source evidence. (Sample Data)"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleCopySummary}
            className="shrink-0 font-mono text-[11px]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-sage" />
                Copied Summary
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Sample Finding
              </>
            )}
          </Button>
        </div>

        {/* Interactive Checkpoint List */}
        <div className="mt-8 rounded-2xl border border-border-warm bg-cream p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
              {packetLabel}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-sage">
              {checkpoints.length} SAMPLE CHECKPOINTS
            </span>
          </div>

          <div className="space-y-2.5">
            {checkpoints.map((cp) => {
              const isSelected = cp.id === activeId;
              return (
                <button
                  key={cp.id}
                  type="button"
                  onClick={() => setActiveId(cp.id)}
                  className={cn(
                    "flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left transition-all cursor-pointer",
                    isSelected
                      ? "border-accent bg-cream-elevated shadow-xs"
                      : "border-border-warm bg-cream-elevated/60 hover:border-border-strong"
                  )}
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-accent">
                      [{cp.code}] {cp.severity}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-medium text-ink">
                      {cp.title}
                    </p>
                  </div>
                  <Badge
                    variant={
                      cp.severity === "Verified"
                        ? "sage"
                        : cp.severity === "Missing Data"
                          ? "amber"
                          : "crimson"
                    }
                    className="shrink-0"
                  >
                    {cp.badge}
                  </Badge>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dark Charcoal Evidence Inspector Panel */}
        <div className="mt-5 rounded-2xl border border-charcoal-border bg-charcoal p-6 text-cream sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F48B6C]">
              CHECKPOINT {activeItem.code} · {activeItem.severity}
            </span>
            <span className="font-mono text-[11px] text-cream/60">
              {activeItem.sourceDoc} ({activeItem.pageRef})
            </span>
          </div>

          <h3 className="mt-3 font-serif text-2xl text-cream sm:text-3xl">
            {activeItem.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-cream/75">
            {activeItem.explanation}
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-charcoal-border bg-charcoal-card p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-cream/55">
                EXPECTED CALCULATION
              </p>
              <p className="mt-1.5 font-mono text-xs text-[#6EE7B7]">
                {activeItem.expectedFormula}
              </p>
            </div>
            <div className="rounded-xl border border-charcoal-border bg-charcoal-card p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-cream/55">
                OBSERVED IN PDF
              </p>
              <p className="mt-1.5 font-mono text-xs text-cream">
                {activeItem.observedOutput}
              </p>
            </div>
            <div className="rounded-xl border border-charcoal-border bg-charcoal-card p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-cream/55">
                FINANCIAL VARIANCE
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#F48B6C]">
                <FileCheck2 className="h-3.5 w-3.5" />
                {activeItem.financialImpact}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
