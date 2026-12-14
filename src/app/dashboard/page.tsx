import Link from "next/link";
import { ArrowRight, FileCheck2, FileClock, FileSearch, ShieldAlert, TrendingUp } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";

const stats = [
  { label: "Audits completed", value: "—", note: "No live audit data yet", icon: FileCheck2 },
  { label: "Documents reviewed", value: "—", note: "Connect backend to begin", icon: FileSearch },
  { label: "Items flagged", value: "—", note: "No customer results yet", icon: ShieldAlert },
  { label: "Potential variance", value: "—", note: "Calculated from real audits", icon: TrendingUp },
];

const actions = [
  { title: "Electricity bill audit", detail: "Check tariff rates, demand charges and billing adjustments.", href: "/electricity-bill-audit", tag: "UTILITIES" },
  { title: "Solar bill audit", detail: "Review net-metering credits and solar statement calculations.", href: "/solar-bill-audit", tag: "SOLAR" },
  { title: "Document comparison", detail: "Compare invoices with contracts, rate cards and purchase orders.", href: "/document-comparison", tag: "CONTRACTS" },
  { title: "Custom audit", detail: "Define review rules for your own document checklist.", href: "/custom-audit", tag: "FLEXIBLE" },
];

export default function DashboardPage() {
  return <AppShell title="Your audit command centre" eyebrow="VERISCOPE / OVERVIEW">
    <div className="mb-7 flex flex-col justify-between gap-4 rounded-2xl border border-charcoal-border bg-charcoal p-6 text-cream sm:flex-row sm:items-center sm:p-8">
      <div><p className="font-mono text-[10px] uppercase tracking-[.16em] text-[#F48B6C]">GET STARTED</p><h2 className="mt-2 font-serif text-3xl">Turn documents into clear decisions.</h2><p className="mt-2 max-w-xl text-sm leading-relaxed text-cream/65">Choose an audit workflow to explore the current sample experience. Live processing will be enabled after backend integration.</p></div>
      <Link href="/workspace" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#F48B6C] px-5 py-3 text-sm font-semibold text-charcoal">Open workspace <ArrowRight className="h-4 w-4" /></Link>
    </div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map(({label,value,note,icon:Icon}) => <div key={label} className="rounded-2xl border border-border-warm bg-cream-elevated p-5"><div className="flex items-center justify-between"><p className="text-sm text-ink-muted">{label}</p><Icon className="h-4 w-4 text-accent" /></div><p className="mt-4 font-serif text-4xl">{value}</p><p className="mt-1 text-xs text-ink-subtle">{note}</p></div>)}</div>
    <div className="mt-10 flex items-end justify-between gap-3"><div><p className="font-mono text-[10px] uppercase tracking-[.16em] text-accent">AUDIT LIBRARY</p><h2 className="mt-2 font-serif text-3xl">Choose a workflow</h2></div><Link href="/audit-history" className="hidden items-center gap-1 text-sm text-ink-muted hover:text-accent sm:inline-flex">View history <ArrowRight className="h-4 w-4" /></Link></div>
    <div className="mt-5 grid gap-4 md:grid-cols-2">{actions.map((item,index) => <Link href={item.href} key={item.href} className="group rounded-2xl border border-border-warm bg-cream-elevated p-6 transition hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg"><div className="flex items-center justify-between"><span className="font-mono text-[10px] tracking-[.14em] text-accent">{item.tag}</span><span className="text-xs text-ink-subtle">0{index+1}</span></div><h3 className="mt-5 font-serif text-2xl">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.detail}</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">Explore workflow <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span></Link>)}</div>
    <div className="mt-8 flex items-start gap-3 rounded-xl border border-border-warm bg-cream-muted/60 p-4"><FileClock className="mt-0.5 h-4 w-4 shrink-0 text-ink-subtle" /><p className="text-xs leading-relaxed text-ink-muted">This is a frontend preview. Statistics and history are intentionally empty until real accounts, database records and audit processing are connected.</p></div>
  </AppShell>;
}
