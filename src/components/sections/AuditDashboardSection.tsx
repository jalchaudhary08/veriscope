"use client";

import { useMemo, useState } from "react";
import { Search, ArrowUpRight, AlertCircle, CheckCircle2, AlertTriangle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  AUDIT_MODES,
  type AuditFindingRow,
  type AuditModeId,
} from "@/data/sampleAudits";
import { cn } from "@/lib/utils";

interface AuditDashboardSectionProps {
  selectedMode: AuditModeId;
  lastRunTimestamp: string | null;
}

type StatusFilter = "All" | "Verified" | "Warning" | "Discrepancy";

export function AuditDashboardSection({
  selectedMode,
  lastRunTimestamp,
}: AuditDashboardSectionProps) {
  const mode = AUDIT_MODES[selectedMode];
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [inspectedRow, setInspectedRow] = useState<AuditFindingRow | null>(null);

  const filteredFindings = useMemo(() => {
    return mode.findings.filter((row) => {
      const matchesStatus =
        statusFilter === "All" || row.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        row.category.toLowerCase().includes(q) ||
        row.document.toLowerCase().includes(q) ||
        row.summary.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [mode.findings, searchQuery, statusFilter]);

  return (
    <section id="audit-vault" className="border-y border-border-warm bg-cream-elevated py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Workspace Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-sage" />
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-sage">
                SAMPLE AUDIT WORKSPACE · {mode.sampleLabel}
              </p>
            </div>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
              Sample Audit Results Dashboard
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="default">
              {lastRunTimestamp
                ? `Simulated Run: ${lastRunTimestamp}`
                : "Illustrative Sample Output"}
            </Badge>
          </div>
        </div>

        {/* 4 KPI Cards (mirrors COIShield Live Workspace) */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border-warm bg-cream p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
              SAMPLE PDFS AUDITED
            </p>
            <p className="mt-2 font-serif text-3xl text-ink">
              {mode.kpis.totalDocs}
            </p>
          </div>
          <div className="rounded-xl border border-border-warm bg-cream p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-sage">
              VERIFIED CHECKS
            </p>
            <p className="mt-2 font-serif text-3xl text-sage">
              {mode.kpis.verifiedChecks}
            </p>
          </div>
          <div className="rounded-xl border border-border-warm bg-cream p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
              FLAGGED ITEMS
            </p>
            <p className="mt-2 font-serif text-3xl text-accent">
              {mode.kpis.flaggedItems}
            </p>
          </div>
          <div className="rounded-xl border border-border-warm bg-cream p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
              SAMPLE VARIANCE FOUND
            </p>
            <p className="mt-2 font-serif text-3xl text-ink">
              {mode.kpis.identifiedVariance}
            </p>
          </div>
        </div>

        {/* Search + Filter Controls */}
        <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search category, PDF, or finding..."
              className="pl-10"
              aria-label="Filter sample audit findings"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(["All", "Verified", "Warning", "Discrepancy"] as StatusFilter[]).map(
              (status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={cn(
                    "rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer",
                    statusFilter === status
                      ? "border-charcoal bg-charcoal text-cream"
                      : "border-border-warm bg-cream text-ink-muted hover:text-ink"
                  )}
                >
                  {status}
                </button>
              )
            )}
          </div>
        </div>

        {/* Data Table */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-border-warm bg-cream">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <thead>
                <tr className="border-b border-border-warm bg-cream-muted/50 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                  <th className="px-5 py-3.5 font-medium">Audit Check</th>
                  <th className="px-5 py-3.5 font-medium">Source Document</th>
                  <th className="px-5 py-3.5 font-medium">Expected</th>
                  <th className="px-5 py-3.5 font-medium">Found / Billed</th>
                  <th className="px-5 py-3.5 font-medium">Variance</th>
                  <th className="px-5 py-3.5 font-medium">Status</th>
                  <th className="px-5 py-3.5 text-right font-medium">Inspect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-warm text-sm">
                {filteredFindings.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-5 py-10 text-center text-sm text-ink-muted"
                    >
                      No sample findings match your current filter.
                    </td>
                  </tr>
                ) : (
                  filteredFindings.map((row) => (
                    <tr
                      key={row.id}
                      className="transition-colors hover:bg-cream-elevated"
                    >
                      <td className="px-5 py-4 font-medium text-ink">
                        {row.category}
                      </td>
                      <td className="px-5 py-4 font-mono text-xs text-ink-muted">
                        {row.document}
                      </td>
                      <td className="px-5 py-4 font-mono text-xs text-ink">
                        {row.expectedValue}
                      </td>
                      <td className="px-5 py-4 font-mono text-xs text-ink">
                        {row.billedOrFoundValue}
                      </td>
                      <td className="px-5 py-4 font-mono text-xs font-medium text-ink">
                        {row.varianceAmount}
                      </td>
                      <td className="px-5 py-4">
                        <Badge
                          variant={
                            row.status === "Verified"
                              ? "sage"
                              : row.status === "Warning"
                                ? "amber"
                                : "crimson"
                          }
                        >
                          {row.status}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setInspectedRow(row)}
                          className="inline-flex items-center gap-1 font-mono text-xs font-medium text-accent hover:underline cursor-pointer"
                        >
                          Inspect
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Evidence Detail Modal */}
      <Dialog
        open={Boolean(inspectedRow)}
        onOpenChange={(open) => {
          if (!open) setInspectedRow(null);
        }}
      >
        <DialogContent>
          {inspectedRow ? (
            <>
              <DialogHeader>
                <div className="mb-2 flex items-center gap-2">
                  <Badge
                    variant={
                      inspectedRow.status === "Verified"
                        ? "sage"
                        : inspectedRow.status === "Warning"
                          ? "amber"
                          : "crimson"
                    }
                  >
                    {inspectedRow.status}
                  </Badge>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                    Sample Evidence
                  </span>
                </div>
                <DialogTitle>{inspectedRow.category}</DialogTitle>
                <DialogDescription>{inspectedRow.summary}</DialogDescription>
              </DialogHeader>

              <div className="mt-4 space-y-3 rounded-xl border border-charcoal-border bg-charcoal p-4 text-cream">
                <div className="flex items-center justify-between border-b border-charcoal-border pb-2.5 font-mono text-xs">
                  <span className="text-cream/60">Source Reference</span>
                  <span className="text-cream">{inspectedRow.document}</span>
                </div>
                <div className="flex items-center justify-between border-b border-charcoal-border pb-2.5 font-mono text-xs">
                  <span className="text-cream/60">Page Location</span>
                  <span className="text-cream">{inspectedRow.pageRef}</span>
                </div>
                <div className="flex items-center justify-between border-b border-charcoal-border pb-2.5 font-mono text-xs">
                  <span className="text-cream/60">Expected Value</span>
                  <span className="text-[#6EE7B7]">
                    {inspectedRow.expectedValue}
                  </span>
                </div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-cream/60">Observed / Billed</span>
                  <span className="text-[#F48B6C]">
                    {inspectedRow.billedOrFoundValue}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                  {inspectedRow.status === "Verified" ? (
                    <CheckCircle2 className="h-4 w-4 text-sage" />
                  ) : inspectedRow.status === "Warning" ? (
                    <AlertTriangle className="h-4 w-4 text-amber-warm" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-crimson" />
                  )}
                  Variance: {inspectedRow.varianceAmount}
                </span>
                <Button variant="dark" onClick={() => setInspectedRow(null)}>
                  Done
                </Button>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
