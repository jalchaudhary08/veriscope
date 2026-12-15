"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, CheckCircle2, AlertTriangle, FileText,
  Sparkles, ShieldCheck, ScanLine, CircleDot
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AUDIT_MODES, type AuditModeId } from "@/data/sampleAudits";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  selectedMode: AuditModeId;
  onSelectMode: (mode: AuditModeId) => void;
  onNavigate: (id: string) => void;
}

const TICKER_ITEMS = [
  "RATE DRIFT DETECTED", "MISSING CREDITS FLAGGED", "PAGE-LEVEL EVIDENCE",
  "CONTRACT TERMS COMPARED", "CUSTOM CHECKLISTS",
];

export function HeroSection({ selectedMode, onSelectMode, onNavigate }: HeroSectionProps) {
  const [previewTab, setPreviewTab] = useState<"verified" | "raw">("verified");
  const mode = AUDIT_MODES[selectedMode];

  return (
    <section id="overview" className="relative isolate overflow-hidden pt-9 sm:pt-14 lg:pt-16">
      <div className="soft-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] opacity-70" />
      <div className="pointer-events-none absolute -right-36 top-12 -z-10 h-[430px] w-[430px] rounded-full bg-accent-soft/60 blur-[90px]" />
      <div className="mx-auto w-full min-w-0 max-w-[1440px] px-4 pb-12 sm:px-6 sm:pb-20 lg:px-10 lg:pb-24">
        <div className="grid min-w-0 grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[.92fr_1.08fr] lg:gap-14">
          <div className="relative z-10 min-w-0">
            <div className="pill-label">For finance, ops & procurement</div>
            <h1 className="mt-5 w-full max-w-[760px] break-words font-serif text-[clamp(2.1rem,9.2vw,3rem)] leading-[1.02] tracking-[-.055em] text-ink sm:mt-6 sm:text-6xl lg:text-[clamp(3.7rem,5.3vw,5.35rem)]">
              Find the errors hiding in your <span className="italic text-accent">business documents.</span>
            </h1>
            <p className="mt-5 w-full max-w-[590px] text-[14px] leading-6 text-ink-muted sm:mt-6 sm:text-[17px] sm:leading-8">
              VeriScope checks commercial electricity bills, solar statements, contracts and invoices — so your team can spot incorrect charges, missing credits and changed terms before they become costly.
            </p>
            <div className="hero-actions mt-7 flex w-full min-w-0 flex-col gap-3 min-[640px]:flex-row">
              <Button size="lg" onClick={() => onNavigate("audit-products")}
                className="hero-action-primary h-[50px] w-full min-w-0 min-[640px]:flex-1 justify-center rounded-full px-4 text-[10px] font-bold uppercase tracking-[.1em] shadow-[0_8px_20px_rgba(215,101,67,.2)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(215,101,67,.28)] active:translate-y-0">
                Explore audit tools <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button asChild size="lg" variant="outline"
                className="hero-action-secondary h-[50px] w-full min-w-0 min-[640px]:w-auto justify-center rounded-full border-border-strong bg-cream-elevated/80 px-4 text-[10px] font-bold uppercase tracking-[.1em] transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:bg-white sm:w-auto">
                <Link href="/workspace">Open sample workspace <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border-warm pt-5">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-ink-muted"><ShieldCheck className="h-4 w-4 text-sage" /> Evidence-led findings</span>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-ink-muted"><FileText className="h-4 w-4 text-accent" /> Four audit workflows</span>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-ink-muted"><Sparkles className="h-4 w-4 text-accent" /> Clear review experience</span>
            </div>
          </div>

          <div className="relative mx-auto w-full min-w-0 max-w-[690px] lg:ml-auto">
            <div className="pointer-events-none absolute -left-7 top-12 h-32 w-32 rounded-full border border-accent/15 sm:-left-10 sm:h-44 sm:w-44" />
            <div className="pointer-events-none absolute -bottom-8 -right-6 h-36 w-36 rounded-full bg-[#dce9df]/70 blur-3xl" />
            <div className="relative w-full min-w-0 overflow-hidden rounded-[24px] border border-[#3b3731] bg-[#171614] p-2.5 text-[#f7f3ec] shadow-[0_28px_80px_rgba(30,25,19,.22)] sm:rounded-[32px] sm:p-5">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-2 pb-4 pt-1 sm:px-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#f08a68]"><ScanLine className="h-4 w-4" /></span>
                  <div className="min-w-0">
                    <p className="truncate font-mono text-[10px] font-semibold tracking-[.08em] text-white/85">VERISCOPE / AUDIT PREVIEW</p>
                    <p className="mt-0.5 font-mono text-[8px] tracking-[.12em] text-white/40">ILLUSTRATIVE SAMPLE DATA</p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  <span className="font-mono text-[8px] font-semibold uppercase tracking-[.12em] text-emerald-200">Review ready</span>
                </div>
              </div>

              <div className="px-1 pt-4 sm:px-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[.2em] text-white/45">Choose an audit preview</p>
                    <p className="mt-1 font-serif text-xl tracking-tight sm:text-2xl">{mode.shortTitle}</p>
                  </div>
                  <div className="inline-flex rounded-full border border-white/10 bg-white/[.06] p-1">
                    <button type="button" onClick={() => setPreviewTab("verified")}
                      className={cn("rounded-full px-3 py-1.5 font-mono text-[9px] transition-all", previewTab === "verified" ? "bg-[#d76543] text-white shadow-sm" : "text-white/55 hover:text-white")}>Findings</button>
                    <button type="button" onClick={() => setPreviewTab("raw")}
                      className={cn("rounded-full px-3 py-1.5 font-mono text-[9px] transition-all", previewTab === "raw" ? "bg-white/15 text-white" : "text-white/55 hover:text-white")}>Raw data</button>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {(Object.keys(AUDIT_MODES) as AuditModeId[]).map((id) => (
                    <button key={id} type="button" onClick={() => onSelectMode(id)}
                      className={cn("rounded-full border px-3 py-2 font-mono text-[9px] transition-all duration-200 active:scale-95",
                        selectedMode === id ? "border-[#d76543]/70 bg-[#d76543]/15 text-[#ffab8c]" : "border-white/10 bg-white/[.035] text-white/55 hover:border-white/25 hover:text-white")}>
                      {AUDIT_MODES[id].shortTitle}
                    </button>
                  ))}
                </div>

                {previewTab === "verified" ? (
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#24221e] p-4">
                      <div className="min-w-0">
                        <p className="font-mono text-[8px] uppercase tracking-[.18em] text-white/40">{mode.sampleLabel}</p>
                        <p className="mt-1 truncate font-serif text-lg sm:text-xl">{mode.heroEntity}</p>
                      </div>
                      <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#d76543]/35 bg-[#d76543]/10 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-wider text-[#f49a78]"><AlertTriangle className="h-3 w-3" />{mode.heroStatus}</span>
                    </div>
                    <div className="grid min-w-0 grid-cols-2 gap-2 sm:gap-2.5">
                      {mode.heroMetrics.map((metric) => (
                        <div key={metric.label} className="min-w-0 rounded-2xl border border-white/[.07] bg-[#24221e] p-3 sm:p-4">
                          <p className="font-mono text-[8px] uppercase tracking-[.14em] text-white/40">{metric.label}</p>
                          <p className={cn("mt-2 break-words font-mono text-[16px] font-semibold sm:text-lg",
                            metric.tone === "accent" ? "text-[#f08a68]" : metric.tone === "sage" ? "text-emerald-300" : "text-white")}>{metric.value}</p>
                          <p className="mt-1 text-[10px] leading-4 text-white/45">{metric.subtext}</p>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-col gap-2 rounded-2xl bg-[#f8f5ef] p-3.5 text-[#25221e] sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-[#28785a]" /><span className="font-mono text-[9px] leading-4 text-[#70695f]">{mode.heroBottomNote}</span></div>
                      <span className="font-mono text-[11px] font-semibold text-[#d76543]">{mode.heroBottomVariance}</span>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 rounded-2xl border border-white/10 bg-[#24221e] p-4 font-mono text-[10px] leading-6 text-white/70">
                    <div className="mb-2 flex items-center gap-2 text-white/40"><FileText className="h-3.5 w-3.5" /> EXTRACTED SAMPLE FIELDS</div>
                    <pre className="overflow-x-auto whitespace-pre-wrap">{'[DOCUMENT] ' + mode.heroFilename + '\n[ENTITY]   ' + mode.heroEntity + '\n[MODE]     ' + mode.title + '\n[CHECK 01] ' + mode.heroMetrics[0]?.label + ': ' + mode.heroMetrics[0]?.value + '\n[CHECK 02] ' + mode.heroMetrics[1]?.label + ': ' + mode.heroMetrics[1]?.value + '\n[VARIANCE] ' + mode.heroBottomVariance}</pre>
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between border-t border-white/10 px-1 pt-3">
                  <span className="font-mono text-[8px] uppercase tracking-[.16em] text-white/35">Sample interface · Not a live audit</span>
                  <Link href={mode.slug} className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#f08a68] transition-colors hover:text-white">Explore workflow <ArrowUpRight className="h-3.5 w-3.5" /></Link>
                </div>
              </div>
            </div>

            <div className="animate-float absolute -left-4 top-[18%] hidden items-center gap-2.5 rounded-2xl border border-border-warm bg-cream-elevated px-4 py-3 shadow-float sm:flex lg:-left-8">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sage-soft text-sage"><CheckCircle2 className="h-4 w-4" /></span>
              <span><span className="block text-[10px] font-bold text-ink">Evidence attached</span><span className="mt-0.5 block font-mono text-[8px] text-ink-subtle">PAGE-LEVEL REFERENCES</span></span>
            </div>
            <div className="animate-float absolute -bottom-6 right-5 hidden items-center gap-2.5 rounded-2xl border border-border-warm bg-cream-elevated px-4 py-3 shadow-float [animation-delay:1.2s] sm:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent-soft text-accent"><CircleDot className="h-4 w-4" /></span>
              <span><span className="block text-[10px] font-bold text-ink">Variance flagged</span><span className="mt-0.5 block font-mono text-[8px] text-ink-subtle">REVIEW THE SOURCE</span></span>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-hidden border-y border-charcoal-border bg-charcoal py-3.5 text-cream">
        <div className="overflow-hidden whitespace-nowrap">
          <div className="animate-ticker inline-flex items-center gap-10">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, index) => (
              <span key={item + index} className="inline-flex items-center gap-2.5 font-mono text-[9px] font-medium uppercase tracking-[.18em] text-white/65 sm:text-[10px]">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />{item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
