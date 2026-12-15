"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, FlaskConical, Layers, Sparkles, Sun, Zap, LogOut } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { UploadPreviewSection } from "@/components/sections/UploadPreviewSection";
import { CustomInstructionSection } from "@/components/sections/CustomInstructionSection";
import { AuditDashboardSection } from "@/components/sections/AuditDashboardSection";
import { DiscrepancyReportSection } from "@/components/sections/DiscrepancyReportSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AUDIT_MODES, type AuditModeId } from "@/data/sampleAudits";
import { cn } from "@/lib/utils";

const AUDIT_MODE_ORDER: AuditModeId[] = ["electricity", "solar", "comparison", "custom"];
const MODE_ICON = { electricity: Zap, solar: Sun, comparison: Layers, custom: Sparkles } as const;

type HistoryItem = { id: string; title: string; audit_type: string; status: string; summary: Record<string, unknown> | null; created_at: string };
type Props = { email: string; fullName: string | null; userId: string; initialHistory: HistoryItem[] };

export default function WorkspaceClient({ email, fullName, userId, initialHistory }: Props) {
  const router = useRouter();
  const [selectedMode, setSelectedMode] = useState<AuditModeId>("electricity");
  const [lastRunTimestamp, setLastRunTimestamp] = useState<string | null>(null);
  const mode = AUDIT_MODES[selectedMode];

  const handleAuditCompleted = () => {
    setLastRunTimestamp(new Date().toLocaleTimeString("en-US", {
      hour: "2-digit", minute: "2-digit", second: "2-digit",
    }));
    router.refresh();
    document.getElementById("audit-vault")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <section className="border-b border-border-warm pb-8 pt-8 sm:pt-10">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:px-6 lg:flex-row lg:items-end lg:px-8">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="accent" className="gap-1.5"><FlaskConical className="h-3 w-3" /> SECURE WORKSPACE</Badge>
                <Badge variant="default">Phase 1 sample audit engine</Badge>
              </div>
              <h1 className="mt-4 font-serif text-4xl tracking-tight text-ink sm:text-5xl">VeriScope Audit Workspace</h1>
              <p className="mt-2 text-sm text-ink-muted">Signed in as {fullName || email}. Your account is authenticated; audit processing is still in sample mode.</p>
            </div>
            <form action="/auth/logout" method="post">
              <Button type="submit" variant="default" size="sm" className="w-fit shrink-0">
                <LogOut className="h-3.5 w-3.5" /> Sign out
              </Button>
            </form>
          </div>
          <div className="mx-auto mt-7 grid max-w-7xl gap-3 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {AUDIT_MODE_ORDER.map((id) => {
              const item = AUDIT_MODES[id];
              const Icon = MODE_ICON[id];
              const active = id === selectedMode;
              return (
                <button key={id} type="button" onClick={() => setSelectedMode(id)}
                  className={cn("flex items-start gap-3 rounded-xl border p-4 text-left transition-all",
                    active ? "border-charcoal bg-charcoal text-cream shadow-md" : "border-border-warm bg-cream-elevated text-ink hover:border-ink/30")}>
                  <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border",
                    active ? "border-charcoal-border bg-charcoal-card text-[#F48B6C]" : "border-border-warm bg-cream text-accent")}><Icon className="h-4 w-4" /></span>
                  <span className="min-w-0"><span className={cn("block font-mono text-[10px] uppercase tracking-[0.12em]", active ? "text-[#F48B6C]" : "text-ink-subtle")}>{item.code}</span><span className="mt-0.5 block truncate font-serif text-lg">{item.title}</span></span>
                </button>
              );
            })}
          </div>
        </section>
        <section className="py-12 sm:py-14">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <UploadPreviewSection selectedMode={selectedMode} userId={userId} onAuditCompleted={handleAuditCompleted} />
            <CustomInstructionSection selectedMode={selectedMode} />
          </div>
        </section>
        <AuditDashboardSection selectedMode={selectedMode} lastRunTimestamp={lastRunTimestamp} />
        <section className="border-b border-border-warm bg-cream py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div><p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">ACCOUNT HISTORY</p><h2 className="mt-2 font-serif text-3xl text-ink">Your saved audit runs</h2></div>
              <span className="font-mono text-xs text-ink-subtle">Latest 10 runs</span>
            </div>
            {initialHistory.length === 0 ? (
              <div className="mt-5 rounded-xl border border-dashed border-border-warm bg-cream-elevated p-6 text-sm text-ink-muted">No saved audit runs yet. Run a clearly labelled sample audit above to create your first history entry.</div>
            ) : (
              <div className="mt-5 overflow-x-auto rounded-xl border border-border-warm bg-cream-elevated"><table className="w-full min-w-[620px] text-left text-sm"><thead><tr className="border-b border-border-warm font-mono text-[10px] uppercase tracking-wider text-ink-subtle"><th className="px-4 py-3">Run</th><th className="px-4 py-3">Audit type</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Date</th></tr></thead><tbody className="divide-y divide-border-warm">{initialHistory.map((run) => <tr key={run.id}><td className="px-4 py-3 font-medium text-ink">{run.title}<span className="mt-1 block font-mono text-[10px] text-ink-subtle">{run.summary?.sample === true ? "SAMPLE DATA — NOT A LIVE DOCUMENT AUDIT" : "Saved audit"}</span></td><td className="px-4 py-3 capitalize text-ink-muted">{run.audit_type}</td><td className="px-4 py-3 capitalize text-ink-muted">{run.status}</td><td className="px-4 py-3 font-mono text-xs text-ink-muted">{new Date(run.created_at).toLocaleString()}</td></tr>)}</tbody></table></div>
            )}
          </div>
        </section>
        <DiscrepancyReportSection checkpoints={mode.checkpoints} packetLabel={`${mode.heroFilename} — ${mode.checkpoints.length} SAMPLE CHECKPOINTS`} />
      </main>
      <Footer />
    </div>
  );
}
