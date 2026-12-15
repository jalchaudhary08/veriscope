import Link from "next/link";
import { FileSearch } from "lucide-react";
import { AUDIT_MODES, type AuditModeId } from "@/data/sampleAudits";

export function Footer() {
  return (
    <footer className="border-t border-border-warm bg-cream-elevated">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-charcoal text-cream"><FileSearch className="h-4 w-4 text-accent" /></span>
              <span><span className="block font-serif text-xl font-semibold text-ink">VeriScope</span><span className="font-mono text-[9px] uppercase tracking-[0.15em] text-ink-subtle">Commercial document audit</span></span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted">Check commercial electricity bills, solar statements, contracts and invoices — with clear findings and source-page references.</p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">Phase 1 interactive preview · Sample data</p>
          </div>
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-subtle">Four audit tools</p>
            <ul className="mt-4 space-y-3 text-sm">
              {(Object.keys(AUDIT_MODES) as AuditModeId[]).map((id) => <li key={id}><Link href={AUDIT_MODES[id].slug} className="text-ink-muted transition-colors hover:text-accent">{AUDIT_MODES[id].title}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-subtle">Company</p>
            <ul className="mt-4 space-y-3 text-sm">
              {[{label:"Workspace",href:"/workspace"},{label:"Pricing",href:"/pricing"},{label:"Contact",href:"/contact"},{label:"Security",href:"/security"},{label:"Privacy",href:"/privacy"}].map((item)=><li key={item.href}><Link href={item.href} className="text-ink-muted transition-colors hover:text-accent">{item.label}</Link></li>)}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-border-warm pt-6 text-[11px] text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 VeriScope. Sample figures are illustrative and not live audit results.</p>
          <p>Next.js · TypeScript · Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
