"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, FlaskConical, Layers, Sparkles, Sun, Zap } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { UploadPreviewSection } from "@/components/sections/UploadPreviewSection";
import { CustomInstructionSection } from "@/components/sections/CustomInstructionSection";
import { AuditDashboardSection } from "@/components/sections/AuditDashboardSection";
import { DiscrepancyReportSection } from "@/components/sections/DiscrepancyReportSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AUDIT_MODES,
  type AuditModeId,
} from "@/data/sampleAudits";

const AUDIT_MODE_ORDER: AuditModeId[] = ["electricity", "solar", "comparison", "custom"];
import { cn } from "@/lib/utils";

const MODE_ICON = {
  electricity: Zap,
  solar: Sun,
  comparison: Layers,
  custom: Sparkles,
} as const;

export default function WorkspacePage() {
  const [selectedMode, setSelectedMode] = useState<AuditModeId>("electricity");
  const [lastRunTimestamp, setLastRunTimestamp] = useState<string | null>(null);
  const mode = AUDIT_MODES[selectedMode];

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
        {/* Workspace Header + Mode Switcher */}
        <section className="border-b border-border-warm pb-10 pt-10 sm:pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accent" className="gap-1.5">
                    <FlaskConical className="h-3 w-3" />
                    PHASE 1 INTERACTIVE WORKSPACE
                  </Badge>
                  <Badge variant="default">Client-Side Sample Simulation</Badge>
                </div>
                <h1 className="mt-4 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                  VeriScope Audit Workspace
                </h1>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                  Switch between all four audit engines below to test sample
                  document queues, customize plain-English audit rules, and
                  inspect line-item discrepancy reports.
                </p>
              </div>

              <Button asChild variant="default" size="sm" className="w-fit shrink-0">
                <Link href={mode.slug}>
                  Open {mode.shortTitle} Product Page
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>

            {/* 4-Mode Workspace Switcher */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {AUDIT_MODE_ORDER.map((id) => {
                const item = AUDIT_MODES[id];
                const Icon = MODE_ICON[id];
                const isActive = id === selectedMode;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedMode(id)}
                    className={cn(
                      "flex items-start gap-3 rounded-xl border p-4 text-left transition-all",
                      isActive
                        ? "border-charcoal bg-charcoal text-cream shadow-md"
                        : "border-border-warm bg-cream-elevated text-ink hover:border-ink/30"
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border",
                        isActive
                          ? "border-charcoal-border bg-charcoal-card text-[#F48B6C]"
                          : "border-border-warm bg-cream text-accent"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p
                        className={cn(
                          "font-mono text-[10px] uppercase tracking-[0.12em]",
                          isActive ? "text-[#F48B6C]" : "text-ink-subtle"
                        )}
                      >
                        {item.code}
                      </p>
                      <p className="mt-0.5 truncate font-serif text-lg">
                        {item.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Step 1 & 2: Queue + Rules */}
        <section className="py-12 sm:py-14">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <UploadPreviewSection
              selectedMode={selectedMode}
              onAuditCompleted={handleAuditCompleted}
            />
            <CustomInstructionSection selectedMode={selectedMode} />
          </div>
        </section>

        {/* Step 3 & 4: Dashboard Table */}
        <AuditDashboardSection
          selectedMode={selectedMode}
          lastRunTimestamp={lastRunTimestamp}
        />

        {/* Mode-Specific Discrepancy Checkpoints */}
        <DiscrepancyReportSection
          checkpoints={mode.checkpoints}
          packetLabel={`${mode.heroFilename} — ${mode.checkpoints.length} SAMPLE CHECKPOINTS`}
        />
      </main>

      <Footer />
    </div>
  );
}
