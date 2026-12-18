"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  FlaskConical,
  Layers,
  ShieldAlert,
  Sparkles,
  Sun,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { UploadPreviewSection } from "@/components/sections/UploadPreviewSection";
import { AuditDashboardSection } from "@/components/sections/AuditDashboardSection";
import { DiscrepancyReportSection } from "@/components/sections/DiscrepancyReportSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AUDIT_MODES, type AuditModeId } from "@/data/sampleAudits";

const MODE_ICON = {
  electricity: Zap,
  solar: Sun,
  comparison: Layers,
  custom: Sparkles,
} as const;

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Upload documents",
    detail: "Select or queue the sample PDF packet in the workspace.",
  },
  {
    step: "02",
    title: "Select checks",
    detail: "Keep default checks or append custom plain-English rules.",
  },
  {
    step: "03",
    title: "Run sample audit",
    detail: "Trigger the interactive browser simulation on the selected packet.",
  },
  {
    step: "04",
    title: "View discrepancy report",
    detail: "Inspect flagged variances, page citations, and checkpoint formulas.",
  },
];

interface AuditProductPageViewProps {
  modeId: AuditModeId;
}

export function AuditProductPageView({ modeId }: AuditProductPageViewProps) {
  const mode = AUDIT_MODES[modeId];
  const Icon = MODE_ICON[modeId];
  const [lastRunTimestamp, setLastRunTimestamp] = useState<string | null>(null);

  const handleAuditCompleted = () => {
    setLastRunTimestamp(
      new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    );
    const vault = document.getElementById("audit-vault");
    if (vault) {
      vault.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />

      <main>
        {/* Product Hero */}
        <section className="border-b border-border-warm pb-14 pt-10 sm:pb-16 sm:pt-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accent" className="gap-1.5">
                    <Icon className="h-3.5 w-3.5" />
                    {mode.code} / {mode.shortTitle.toUpperCase()}
                  </Badge>
                  <Badge variant="default" className="gap-1.5">
                    <FlaskConical className="h-3 w-3 text-accent" />
                    Phase 1 Interactive Sample Simulation
                  </Badge>
                </div>

                <h1 className="mt-5 font-serif text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl">
                  {mode.title}
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                  {mode.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button asChild size="lg">
                    <a href="#sample-workflow">
                      Run Sample Workflow
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button asChild variant="default" size="lg">
                    <Link href="/workspace">Open Full Workspace</Link>
                  </Button>
                </div>

                {/* Supported Documents */}
                <div className="mt-8 rounded-2xl border border-border-warm bg-cream-elevated p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                    SUPPORTED DOCUMENTS (TARGET PRODUCTION INPUTS)
                  </p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {mode.supportedDocuments.map((doc) => (
                      <div
                        key={doc}
                        className="flex items-start gap-2 text-sm text-ink"
                      >
                        <FileText className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{doc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Key Checks & Sample Output Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-charcoal-border bg-charcoal p-6 text-cream shadow-xl sm:p-7">
                  <div className="flex items-center justify-between gap-2 border-b border-charcoal-border pb-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cream/60">
                      SAMPLE OUTPUT PREVIEW
                    </span>
                    <span className="rounded bg-charcoal-card px-2 py-0.5 font-mono text-[10px] text-[#F48B6C]">
                      SIMULATED DATA
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-cream/55">
                    {mode.exampleResult.label}
                  </p>
                  <p className="mt-1 font-serif text-3xl text-[#F48B6C]">
                    {mode.exampleResult.value}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-cream/75">
                    {mode.exampleResult.detail}
                  </p>

                  <div className="mt-6 border-t border-charcoal-border pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-cream/60">
                      KEY CHECKS PERFORMED
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {mode.keyChecks.map((check) => (
                        <li
                          key={check}
                          className="flex items-start gap-2.5 text-sm text-cream/90"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6EE7B7]" />
                          <span>{check}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-start gap-2 rounded-xl border border-charcoal-border bg-charcoal-card p-3.5 text-xs text-cream/70">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#F48B6C]" />
                    <span>
                      All metrics, PDFs, and variances shown below are static
                      Phase 1 sample fixtures running locally in your browser.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Step Workflow Strip */}
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-border-warm bg-cream-elevated p-4"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                    STEP {item.step}
                  </p>
                  <p className="mt-1 font-serif text-lg text-ink">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Sample Workflow: Upload + Custom Checks */}
        <section id="sample-workflow" className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                  INTERACTIVE SAMPLE WORKFLOW (SIMULATED)
                </p>
                <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                  1. Queue documents &amp; 2. Configure audit rules.
                </h2>
              </div>
              <Badge variant="default">
                Sample Mode: {mode.shortTitle}
              </Badge>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <UploadPreviewSection
                selectedMode={modeId}
                onAuditCompleted={handleAuditCompleted}
              />
              <section className="rounded-2xl border border-border-warm bg-cream-elevated p-6 sm:p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">CUSTOM VERIFICATION RULES</p>
                <h3 className="mt-1 font-serif text-2xl text-ink">Configure your own checks</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">Save, enable and manage account-specific audit rules from the authenticated workspace. The public product preview does not request private account data.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button asChild><Link href="/login?next=%2Fworkspace">Sign in to manage rules</Link></Button>
                  <Button asChild variant="outline"><Link href="/signup">Create account</Link></Button>
                </div>
              </section>
            </div>
          </div>
        </section>

        {/* 3 & 4. Interactive Sample Results Table */}
        <AuditDashboardSection
          selectedMode={modeId}
          lastRunTimestamp={lastRunTimestamp}
        />

        {/* Mode-Specific Checkpoint Inspector */}
        <DiscrepancyReportSection
          checkpoints={mode.checkpoints}
          packetLabel={`${mode.heroFilename} — ${mode.checkpoints.length} SAMPLE CHECKPOINTS`}
        />

        <CtaSection />
      </main>

      <Footer />
    </div>
  );
}
