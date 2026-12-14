import Link from "next/link";
import type { ReactNode } from "react";
import { Activity, ArrowUpRight, FileClock, FileSearch, LayoutDashboard, Settings2, ShieldCheck } from "lucide-react";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/workspace", label: "New audit", icon: FileSearch },
  { href: "/audit-history", label: "Audit history", icon: FileClock },
  { href: "/settings", label: "Settings", icon: Settings2 },
];

export function AppShell({ children, title, eyebrow = "WORKSPACE" }: { children: ReactNode; title: string; eyebrow?: string }) {
  return (
    <div className="min-h-screen bg-[#F4F2EC] text-ink">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border-warm bg-cream-elevated lg:flex">
        <Link href="/" className="flex h-20 items-center gap-3 border-b border-border-warm px-6">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-charcoal text-[#F48B6C]"><FileSearch className="h-5 w-5" /></span>
          <span><span className="block text-sm font-semibold">VeriScope</span><span className="font-mono text-[9px] uppercase tracking-[.16em] text-ink-subtle">Audit workspace</span></span>
        </Link>
        <div className="px-4 pt-7"><p className="px-3 font-mono text-[10px] uppercase tracking-[.16em] text-ink-subtle">Workspace</p>
          <nav className="mt-3 space-y-1">{links.map(({href,label,icon:Icon}) => <Link key={href} href={href} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-ink-muted transition hover:bg-cream-muted hover:text-ink"><Icon className="h-4 w-4" />{label}</Link>)}</nav>
        </div>
        <div className="mt-auto p-4"><div className="rounded-2xl border border-border-warm bg-cream p-4"><div className="flex items-center gap-2 text-xs font-semibold"><ShieldCheck className="h-4 w-4 text-sage" />Private by design</div><p className="mt-2 text-xs leading-relaxed text-ink-muted">Production document processing will be enabled after backend setup.</p><Link href="/security" className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-accent">Security details <ArrowUpRight className="h-3 w-3" /></Link></div></div>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border-warm bg-cream/95 px-4 backdrop-blur sm:px-8">
          <div className="flex items-center gap-2 text-xs text-ink-subtle"><Activity className="h-4 w-4 text-sage" /> Preview environment</div>
          <div className="flex items-center gap-3"><Link href="/" className="text-xs text-ink-muted hover:text-ink">Marketing site</Link><Link href="/login" className="rounded-lg border border-border-warm px-3 py-2 text-xs font-medium">Sign in</Link></div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-10">
          <div className="mb-8"><p className="font-mono text-[10px] uppercase tracking-[.18em] text-accent">{eyebrow}</p><h1 className="mt-2 font-serif text-4xl tracking-tight sm:text-5xl">{title}</h1></div>
          {children}
        </main>
        <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-border-warm bg-cream-elevated px-2 py-2 lg:hidden">{links.map(({href,label,icon:Icon}) => <Link key={href} href={href} className="flex flex-col items-center gap-1 py-1 text-[10px] text-ink-muted"><Icon className="h-4 w-4" />{label}</Link>)}</nav>
      </div>
    </div>
  );
}
