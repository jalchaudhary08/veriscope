import Link from "next/link";
import { ArrowUpRight, FileSearch } from "lucide-react";
import { AUDIT_MODES, type AuditModeId } from "@/data/sampleAudits";

export function Footer() {
  return (
    <footer className="border-t border-border-warm bg-cream-elevated">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-[15px] bg-charcoal text-cream shadow-sm transition-transform group-hover:-rotate-3"><FileSearch className="h-[19px] w-[19px] text-[#F08A68]" /></span>
              <span><span className="block font-serif text-[25px] font-semibold leading-none tracking-[-.04em] text-ink">VeriScope</span><span className="mt-1.5 block font-mono text-[8px] uppercase tracking-[.2em] text-ink-subtle">Commercial document audit</span></span>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-7 text-ink-muted">Check commercial electricity bills, solar statements, contracts and invoices — with clear findings and source-page references.</p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-border-warm bg-cream px-3 py-2 font-mono text-[9px] uppercase tracking-[.12em] text-ink-subtle"><span className="h-1.5 w-1.5 rounded-full bg-sage" /> Phase 1 interactive preview · Sample data</span>
          </div>
          <div>
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[.2em] text-ink-subtle">Audit workflows</p>
            <ul className="mt-5 space-y-3.5 text-sm">
              {(Object.keys(AUDIT_MODES) as AuditModeId[]).map((id) => <li key={id}><Link href={AUDIT_MODES[id].slug} className="text-ink-muted transition-colors hover:text-accent">{AUDIT_MODES[id].title}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[.2em] text-ink-subtle">Explore VeriScope</p>
            <ul className="mt-5 space-y-3.5 text-sm">
              {[{label:"Workspace",href:"/workspace"},{label:"Pricing & ROI",href:"/pricing"},{label:"Contact",href:"/contact"},{label:"Security",href:"/security"},{label:"Privacy",href:"/privacy"}].map((item)=><li key={item.href}><Link href={item.href} className="inline-flex items-center gap-1 text-ink-muted transition-colors hover:text-accent">{item.label}<ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" /></Link></li>)}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-border-warm pt-6 text-[10px] text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 VeriScope. Sample figures are illustrative and not live audit results.</p>
          <p className="font-mono uppercase tracking-[.12em]">Thoughtful checks. Clearer decisions.</p>
        </div>
      </div>
    </footer>
  );
}
