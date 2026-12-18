"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity, ArrowRight, ArrowUpRight, CheckCircle2, Clock3, FileClock,
  FileSearch, Files, FlaskConical, LayoutDashboard, Layers, LogOut,
  Plus, ShieldCheck, Sparkles, Sun, TrendingUp, TriangleAlert, Zap
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { UploadPreviewSection } from "@/components/sections/UploadPreviewSection";
import { CustomInstructionSection } from "@/components/sections/CustomInstructionSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AUDIT_MODES, type AuditModeId } from "@/data/sampleAudits";
import { cn } from "@/lib/utils";

const AUDIT_MODE_ORDER: AuditModeId[] = ["electricity", "solar", "comparison", "custom"];
const MODE_ICON = { electricity: Zap, solar: Sun, comparison: Layers, custom: Sparkles } as const;

type HistoryItem = { id: string; title: string; audit_type: string; status: string; summary: Record<string, unknown> | null; created_at: string };
type Props = { email: string; fullName: string | null; userId: string; initialHistory: HistoryItem[] };

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "new-audit", label: "New audit", icon: Plus },
  { id: "audit-results", label: "Audit results", icon: FileSearch },
  { id: "audit-history", label: "Audit history", icon: FileClock },
];

export default function WorkspaceClient({ email, fullName, userId, initialHistory }: Props) {
  const router = useRouter();
  const [selectedMode, setSelectedMode] = useState<AuditModeId>("electricity");
  const [activeNav, setActiveNav] = useState("overview");

  const stats = useMemo(() => ({
    total: initialHistory.length,
    completed: initialHistory.filter((run) => run.status === "completed").length,
    processing: initialHistory.filter((run) => run.status === "processing" || run.status === "queued").length,
    failed: initialHistory.filter((run) => run.status === "failed").length,
  }), [initialHistory]);

  const handleAuditCompleted = () => {
    router.refresh();
    document.getElementById("audit-vault")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const jumpTo = (id: string) => {
    setActiveNav(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-ink">
      <Navbar />
      <main className="mx-auto max-w-[1600px] px-3 py-5 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-[238px_minmax(0,1fr)] lg:gap-7">
          <aside className="h-fit rounded-2xl border border-border-warm bg-[#FBFAF7] p-4 lg:sticky lg:top-28">
            <div className="flex items-center gap-3 border-b border-border-warm pb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-charcoal text-[#F48B6C]"><FileSearch className="h-5 w-5" /></span>
              <div className="min-w-0"><p className="font-serif text-lg font-semibold">VeriScope</p><p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-subtle">Audit command center</p></div>
            </div>
            <p className="mb-2 mt-5 font-mono text-[9px] uppercase tracking-[0.16em] text-ink-subtle">Workspace</p>
            <nav className="flex gap-2 overflow-x-auto lg:grid" aria-label="Workspace navigation">
              {navItems.map((item) => {
                const Icon = item.icon;
                return <button key={item.id} type="button" onClick={() => jumpTo(item.id)}
                  className={cn("flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition-colors",
                    activeNav === item.id ? "bg-charcoal text-cream shadow-sm" : "text-ink-muted hover:bg-cream-muted hover:text-ink")}>
                  <Icon className={cn("h-4 w-4", activeNav === item.id ? "text-[#F48B6C]" : "text-ink-subtle")} />{item.label}
                </button>;
              })}
            </nav>
            <div className="mt-5 hidden rounded-xl bg-charcoal p-4 text-cream lg:block">
              <div className="flex items-center gap-2 text-[#8AD8B8]"><ShieldCheck className="h-4 w-4" /><span className="font-mono text-[9px] uppercase tracking-wider">Account secured</span></div>
              <p className="mt-2 text-xs leading-relaxed text-cream/65">Your workspace data is scoped to your signed-in account.</p>
            </div>
            <div className="mt-4 hidden border-t border-border-warm pt-4 lg:block">
              <p className="truncate text-xs font-medium text-ink">{fullName || email}</p>
              <p className="mt-1 truncate text-[10px] text-ink-subtle">{email}</p>
              <form action="/auth/logout" method="post" className="mt-3">
                <button type="submit" className="inline-flex items-center gap-2 text-xs font-semibold text-ink-muted hover:text-accent"><LogOut className="h-3.5 w-3.5" /> Sign out</button>
              </form>
            </div>
          </aside>

          <div className="min-w-0 space-y-6">
            <section id="overview" className="scroll-mt-28 rounded-2xl border border-border-warm bg-[#FBFAF7] p-5 sm:p-7">
              <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent" className="gap-1.5"><FlaskConical className="h-3 w-3" /> SECURE WORKSPACE</Badge>
                    <Badge variant="default">Live rule-based PDF engine</Badge>
                  </div>
                  <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">Your workspace</p>
                  <h1 className="mt-2 font-serif text-3xl tracking-tight text-ink sm:text-4xl">Audit command center</h1>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-muted">Manage document checks, review saved audit runs and start a new audit from one place.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button asChild variant="outline" className="font-mono text-[10px] uppercase tracking-wider"><Link href="/#audit-products">Explore tools <ArrowUpRight className="h-4 w-4" /></Link></Button>
                  <Button onClick={() => jumpTo("new-audit")} className="font-mono text-[10px] uppercase tracking-wider"><Plus className="h-4 w-4" /> New audit</Button>
                </div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: "Saved audit runs", value: stats.total, note: "Latest 10 records", icon: Files, tone: "text-ink" },
                  { label: "Completed", value: stats.completed, note: "Saved as completed", icon: CheckCircle2, tone: "text-sage" },
                  { label: "In progress", value: stats.processing, note: "Queued or processing", icon: Clock3, tone: "text-accent" },
                  { label: "Failed", value: stats.failed, note: "Needs review", icon: TriangleAlert, tone: "text-crimson" },
                ].map((item) => {
                  const Icon = item.icon;
                  return <div key={item.label} className="rounded-xl border border-border-warm bg-cream p-4">
                    <div className="flex items-center justify-between"><span className="text-xs text-ink-muted">{item.label}</span><Icon className={cn("h-4 w-4", item.tone)} /></div>
                    <p className={cn("mt-3 font-serif text-3xl", item.tone)}>{item.value}</p>
                    <p className="mt-1 text-[10px] text-ink-subtle">{item.note}</p>
                  </div>;
                })}
              </div>
              <p className="mt-3 text-[10px] text-ink-subtle">Counts reflect the latest 10 saved audit records. No sample findings are included in these account metrics.</p>
            </section>

            <section id="new-audit" className="scroll-mt-28 rounded-2xl border border-border-warm bg-[#FBFAF7] p-5 sm:p-7">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div><p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">01 / START HERE</p><h2 className="mt-2 font-serif text-2xl text-ink sm:text-3xl">Choose an audit workflow</h2><p className="mt-1 text-sm text-ink-muted">Select the document check you want to run.</p></div>
                <Badge variant="default">4 audit workflows</Badge>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {AUDIT_MODE_ORDER.map((id) => {
                  const item = AUDIT_MODES[id];
                  const Icon = MODE_ICON[id];
                  const active = id === selectedMode;
                  return <button key={id} type="button" onClick={() => setSelectedMode(id)}
                    className={cn("group flex min-h-[126px] flex-col rounded-xl border p-4 text-left transition-all",
                      active ? "border-charcoal bg-charcoal text-cream shadow-md" : "border-border-warm bg-cream text-ink hover:-translate-y-0.5 hover:border-ink/30")}>
                    <span className="flex w-full items-center justify-between"><span className={cn("font-mono text-[9px] uppercase tracking-[0.14em]", active ? "text-[#F48B6C]" : "text-accent")}>{item.code}</span><span className={cn("flex h-8 w-8 items-center justify-center rounded-lg", active ? "bg-white/10 text-[#F48B6C]" : "bg-cream-muted text-accent")}><Icon className="h-4 w-4" /></span></span>
                    <span className="mt-3 font-serif text-lg">{item.title}</span>
                    <span className={cn("mt-1 text-[11px]", active ? "text-cream/60" : "text-ink-subtle")}>{active ? "Selected workflow" : "Select workflow"}</span>
                  </button>;
                })}
              </div>
              <div className="mt-5 grid gap-5 xl:grid-cols-2">
                <UploadPreviewSection selectedMode={selectedMode} userId={userId} onAuditCompleted={handleAuditCompleted} />
                <CustomInstructionSection selectedMode={selectedMode} />
              </div>
            </section>

            <section id="audit-results" className="scroll-mt-28 rounded-2xl border border-border-warm bg-[#FBFAF7] p-5 sm:p-7">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">02 / REVIEW</p>
                  <h2 className="mt-2 font-serif text-2xl text-ink sm:text-3xl">Real audit results</h2>
                  <p className="mt-1 text-sm text-ink-muted">Open a saved run to inspect extracted fields, evidence and discrepancies.</p>
                </div>
                <Badge variant="default">Saved account records</Badge>
              </div>
              {initialHistory.length === 0 ? (
                <div className="mt-5 rounded-xl border border-dashed border-border-warm bg-cream p-7 text-center">
                  <p className="font-serif text-xl text-ink">Your audit results will appear here</p>
                  <p className="mt-1 text-sm text-ink-muted">Upload a PDF and run an audit to create your first real result.</p>
                </div>
              ) : (
                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  {initialHistory.slice(0, 4).map((run) => (
                    <Link key={run.id} href={`/workspace/audits/${run.id}`} className="rounded-xl border border-border-warm bg-cream p-4 transition hover:border-accent">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="accent">{run.audit_type}</Badge>
                        <Badge variant={run.status === "completed" ? "sage" : run.status === "failed" ? "crimson" : "default"}>{run.status}</Badge>
                      </div>
                      <h3 className="mt-3 font-semibold text-ink">{run.title}</h3>
                      <p className="mt-1 text-xs text-ink-subtle">{new Date(run.created_at).toLocaleString()}</p>
                      <p className="mt-3 text-xs text-accent">Open saved report <ArrowUpRight className="inline h-3 w-3" /></p>
                    </Link>
                  ))}
                </div>
              )}
              <p className="mt-4 text-[11px] leading-relaxed text-ink-subtle">The current engine checks embedded PDF text with deterministic rules. It does not yet perform OCR or AI verification. Review findings against the original document before making financial decisions.</p>
            </section>

            <section id="audit-history" className="scroll-mt-28 rounded-2xl border border-border-warm bg-[#FBFAF7] p-5 sm:p-7">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div><p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">03 / YOUR RECORDS</p><h2 className="mt-2 font-serif text-2xl text-ink sm:text-3xl">Audit history</h2><p className="mt-1 text-sm text-ink-muted">Your latest saved audit runs from this account.</p></div>
                <span className="font-mono text-[10px] text-ink-subtle">Latest 10 runs</span>
              </div>
              {initialHistory.length === 0 ? (
                <div className="mt-5 rounded-xl border border-dashed border-border-warm bg-cream p-8 text-center">
                  <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-cream-muted text-ink-subtle"><FileClock className="h-5 w-5" /></span>
                  <h3 className="mt-3 font-serif text-xl text-ink">No saved audits yet</h3>
                  <p className="mx-auto mt-1 max-w-sm text-sm text-ink-muted">When you save an audit run, it will appear here with its status and date.</p>
                  <Button onClick={() => jumpTo("new-audit")} variant="outline" className="mt-4">Start your first audit <ArrowRight className="h-4 w-4" /></Button>
                </div>
              ) : (
                <div className="mt-5 overflow-x-auto rounded-xl border border-border-warm bg-cream">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <thead><tr className="border-b border-border-warm font-mono text-[10px] uppercase tracking-wider text-ink-subtle"><th className="px-4 py-3">Audit</th><th className="px-4 py-3">Type</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Date</th></tr></thead>
                    <tbody className="divide-y divide-border-warm">{initialHistory.map((run) => <tr key={run.id} className="hover:bg-cream-elevated"><td className="px-4 py-3 font-medium text-ink"><Link href={`/workspace/audits/${run.id}`} className="group inline-flex items-center gap-1.5 hover:text-accent">{run.title}<ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link><span className="mt-1 block font-mono text-[9px] text-ink-subtle">{run.summary?.sample === true ? "SAMPLE DATA — NOT A LIVE DOCUMENT AUDIT" : "Saved audit record"}</span></td><td className="px-4 py-3 capitalize text-ink-muted">{run.audit_type}</td><td className="px-4 py-3"><Badge variant={run.status === "completed" ? "sage" : run.status === "failed" ? "crimson" : "default"}>{run.status}</Badge></td><td className="px-4 py-3 font-mono text-[10px] text-ink-muted">{new Date(run.created_at).toLocaleString()}</td></tr>)}</tbody>
                  </table>
                </div>
              )}
            </section>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-charcoal px-5 py-4 text-cream">
              <div className="flex items-center gap-3"><Activity className="h-5 w-5 text-[#F48B6C]" /><div><p className="text-sm font-semibold">VeriScope workspace</p><p className="text-[11px] text-cream/55">Signed in as {email}</p></div></div>
              <form action="/auth/logout" method="post"><Button type="submit" variant="outline" size="sm" className="border-white/20 bg-transparent text-cream hover:bg-white/10"><LogOut className="h-3.5 w-3.5" /> Sign out</Button></form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
