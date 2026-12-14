import Link from "next/link";
import { ArrowRight, FileClock, Search } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";

export default function AuditHistoryPage() {
  return <AppShell title="Audit history" eyebrow="RECORDS / ALL AUDITS">
    <div className="flex flex-col gap-4 rounded-2xl border border-border-warm bg-cream-elevated p-5 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="font-serif text-2xl">Your previous reviews</h2><p className="mt-1 text-sm text-ink-muted">Completed and in-progress audits will appear here.</p></div><Link href="/workspace" className="inline-flex items-center justify-center gap-2 rounded-lg bg-charcoal px-4 py-2.5 text-sm text-cream">Start an audit <ArrowRight className="h-4 w-4" /></Link></div>
    <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-border-strong bg-cream-elevated px-6 py-16 text-center"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cream-muted text-ink-muted"><FileClock className="h-6 w-6" /></span><h3 className="mt-5 font-serif text-2xl">No audit records yet</h3><p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">Once backend storage is connected, every real audit will be saved here with its status, findings and downloadable report.</p><Link href="/workspace" className="mt-6 text-sm font-semibold text-accent hover:underline">Explore the sample workspace →</Link></div>
    <p className="mt-4 text-xs text-ink-subtle">Search and filters will become available when audit records are persisted.</p>
  </AppShell>;
}
