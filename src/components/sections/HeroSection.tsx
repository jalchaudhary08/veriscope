"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertTriangle, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AUDIT_MODES, type AuditModeId } from "@/data/sampleAudits";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  selectedMode: AuditModeId;
  onSelectMode: (mode: AuditModeId) => void;
  onNavigate: (id: string) => void;
}

const TICKER_ITEMS = [
  "SAMPLE CHECK: FUEL RIDER +$1,240.80 VARIANCE FLAGGED",
  "POWER FACTOR 0.962 -> OMITTED CREDIT DETECTED",
  "SOLAR NEM EXPORT: 3,310 KWH UNCREDITED GAP",
  "MSA RATE CARD DIFF: $145/HR VS $165/HR INVOICED",
  "LEASE CAM AUDIT: CAPEX PASS-THROUGH EXCLUDED",
];

export function HeroSection({
  selectedMode,
  onSelectMode,
  onNavigate,
}: HeroSectionProps) {
  const [previewTab, setPreviewTab] = useState<"verified" | "raw">("verified");
  const mode = AUDIT_MODES[selectedMode];

  return (
    <section id="overview" className="relative overflow-hidden pt-8 sm:pt-12">
      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8 lg:pb-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-cream-elevated px-3 py-1">
              <span className="h-2 w-2 rounded-full bg-sage" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                FOR FINANCE, OPS &amp; PROCUREMENT · SAMPLE PREVIEW
              </span>
            </div>

            <h1 className="mt-5 font-serif text-4xl leading-[1.03] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
              Catch every{" "}
              <span className="italic text-accent">billing &amp; contract error</span>{" "}
              before you pay.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
              VeriScope audits commercial electricity bills, solar net-metering
              statements, vendor contracts, and custom PDF checklists—surfacing
              calculation errors, rate drift, and missing credits with
              source-page evidence.
            </p>

            {/* Quick 4-Workflow Switcher + Direct Product Links */}
            <div className="mt-6 rounded-xl border border-border-warm bg-cream-elevated p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                  4 AUDIT WORKFLOWS · PREVIEWING {mode.code}
                </span>
                <Link
                  href={mode.slug}
                  className="font-mono text-[11px] font-medium text-accent hover:underline"
                >
                  Open {mode.shortTitle} Page →
                </Link>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {(Object.keys(AUDIT_MODES) as AuditModeId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectMode(id)}
                    className={cn(
                      "rounded-lg px-2.5 py-1.5 font-mono text-[11px] transition-colors cursor-pointer",
                      selectedMode === id
                        ? "bg-charcoal text-cream"
                        : "bg-cream text-ink-muted hover:bg-cream-muted hover:text-ink"
                    )}
                  >
                    {AUDIT_MODES[id].shortTitle}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                onClick={() => onNavigate("audit-products")}
                className="font-mono text-xs uppercase tracking-wider"
              >
                Explore 4 Audit Products
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="font-mono text-xs uppercase tracking-wider"
              >
                <Link href="/workspace">Open Sample Workspace</Link>
              </Button>
            </div>
          </div>

          {/* Right Dark Charcoal Document Window */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-charcoal-border bg-charcoal p-4 text-cream shadow-2xl sm:p-5">
              {/* Window Top Chrome */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-charcoal-border pb-3.5">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#E06C52]" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#E5B567]" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#5EA27E]" />
                  <span className="ml-2 truncate font-mono text-[11px] text-cream/70">
                    {mode.heroFilename}
                  </span>
                </div>

                {/* Toggle Pill */}
                <div className="inline-flex rounded-lg border border-charcoal-border bg-charcoal-soft p-0.5">
                  <button
                    type="button"
                    onClick={() => setPreviewTab("verified")}
                    className={cn(
                      "rounded-md px-2.5 py-1 font-mono text-[10px] font-medium transition-colors cursor-pointer",
                      previewTab === "verified"
                        ? "bg-accent text-white"
                        : "text-cream/65 hover:text-cream"
                    )}
                  >
                    Sample Audit
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewTab("raw")}
                    className={cn(
                      "rounded-md px-2.5 py-1 font-mono text-[10px] font-medium transition-colors cursor-pointer",
                      previewTab === "raw"
                        ? "bg-cream/15 text-cream"
                        : "text-cream/65 hover:text-cream"
                    )}
                  >
                    Raw Extract
                  </button>
                </div>
              </div>

              {previewTab === "verified" ? (
                <div className="mt-4 space-y-3">
                  {/* Entity Header Card */}
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-charcoal-border bg-charcoal-card px-4 py-3">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-cream/55">
                        {mode.sampleLabel}
                      </p>
                      <p className="mt-0.5 truncate font-serif text-xl text-cream">
                        {mode.heroEntity}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/40 bg-accent/15 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[#F48B6C]">
                      <AlertTriangle className="h-3 w-3" />
                      {mode.heroStatus}
                    </span>
                  </div>

                  {/* 2x2 Extracted Metrics Grid */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {mode.heroMetrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-charcoal-border bg-charcoal-card p-3.5"
                      >
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-cream/50">
                          {metric.label}
                        </p>
                        <p
                          className={cn(
                            "mt-1 font-mono text-lg font-semibold",
                            metric.tone === "accent"
                              ? "text-[#F48B6C]"
                              : metric.tone === "sage"
                                ? "text-[#6EE7B7]"
                                : "text-cream"
                          )}
                        >
                          {metric.value}
                        </p>
                        <p className="mt-0.5 text-xs text-cream/60">
                          {metric.subtext}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Light Summary Strip Inside Dark Card */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-cream-elevated px-4 py-3 text-ink">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-sage" />
                      <span className="font-mono text-[11px] text-ink-muted">
                        {mode.heroBottomNote}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-accent">
                      {mode.heroBottomVariance}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="mt-4 rounded-xl border border-charcoal-border bg-charcoal-card p-4 font-mono text-xs leading-relaxed text-cream/80">
                  <div className="mb-2 flex items-center gap-2 text-cream/50">
                    <FileText className="h-3.5 w-3.5" />
                    <span>EXTRACTED RAW TEXT STREAM (SAMPLE)</span>
                  </div>
                  <pre className="overflow-x-auto whitespace-pre-wrap text-[11px] leading-6 text-cream/75">
                    {`[DOC_ID]: ${mode.heroFilename}
[ENTITY]: ${mode.heroEntity}
[MODE]: ${mode.title}
[CHECK_01]: ${mode.heroMetrics[0]?.label} -> ${mode.heroMetrics[0]?.value}
[CHECK_02]: ${mode.heroMetrics[1]?.label} -> ${mode.heroMetrics[1]?.value}
[CHECK_03]: ${mode.heroMetrics[2]?.label} -> ${mode.heroMetrics[2]?.value}
[VARIANCE]: ${mode.heroBottomVariance}`}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Dark Ticker Strip */}
      <div className="border-y border-charcoal-border bg-charcoal py-3 text-cream">
        <div className="overflow-hidden whitespace-nowrap">
          <div className="animate-ticker inline-flex items-center gap-10">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-cream/80"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
