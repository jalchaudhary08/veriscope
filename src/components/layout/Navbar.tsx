"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu, X, FileSearch, Zap, Sun, GitCompare, SlidersHorizontal,
  LayoutDashboard, CreditCard, ShieldCheck, LockKeyhole, Mail, ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AUDIT_MODES, type AuditModeId } from "@/data/sampleAudits";
import { cn } from "@/lib/utils";

const PRODUCT_ICONS: Record<AuditModeId, React.ElementType> = {
  electricity: Zap,
  solar: Sun,
  comparison: GitCompare,
  custom: SlidersHorizontal,
};

const PRODUCTS = (Object.keys(AUDIT_MODES) as AuditModeId[]).map((id, index) => ({
  id,
  href: AUDIT_MODES[id].slug,
  label: ["Electricity Audit", "Solar Audit", "Document Compare", "Custom Audit"][index],
  short: ["01 Electricity", "02 Solar", "03 Compare", "04 Custom"][index],
  icon: PRODUCT_ICONS[id],
}));

const COMPANY_LINKS = [
  { href: "/workspace", label: "Workspace", detail: "Open your audit workspace", icon: LayoutDashboard },
  { href: "/pricing", label: "Pricing", detail: "Plans and usage limits", icon: CreditCard },
  { href: "/contact", label: "Contact", detail: "Get in touch with VeriScope", icon: Mail },
  { href: "/security", label: "Security", detail: "How sample mode handles documents", icon: ShieldCheck },
  { href: "/privacy", label: "Privacy", detail: "Data handling and privacy notes", icon: LockKeyhole },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const activeProduct = PRODUCTS.some((item) => item.href === pathname);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-border-warm bg-cream/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 rounded-lg">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-charcoal text-cream shadow-sm">
            <FileSearch className="h-5 w-5 text-accent" />
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-xl font-semibold leading-none tracking-tight text-ink">VeriScope</span>
            <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.15em] text-ink-subtle">Commercial document audit</span>
          </span>
        </Link>

        <nav aria-label="Main audit tools" className="hidden items-center gap-1 rounded-xl border border-border-warm bg-cream-elevated p-1 xl:flex">
          {PRODUCTS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.id} href={item.href} aria-current={active ? "page" : undefined}
                className={cn("whitespace-nowrap rounded-lg px-3 py-2 font-mono text-[11px] font-medium transition-colors",
                  active ? "bg-charcoal text-cream shadow-sm" : "text-ink-muted hover:bg-cream-muted hover:text-ink")}>
                {item.label}
              </Link>
            );
          })}
          <Link href="/pricing" aria-current={pathname === "/pricing" ? "page" : undefined}
            className={cn("whitespace-nowrap rounded-lg px-3 py-2 font-mono text-[11px] font-medium transition-colors",
              pathname === "/pricing" ? "bg-charcoal text-cream" : "text-ink-muted hover:bg-cream-muted hover:text-ink")}>
            Pricing
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex font-mono text-[11px] uppercase tracking-wider">
            <Link href="/workspace">Open Workspace <ArrowRight className="h-3.5 w-3.5" /></Link>
          </Button>
          <button type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-warm bg-cream-elevated text-ink transition-colors hover:bg-cream-muted">
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <nav aria-label="Quick audit navigation" className="xl:hidden flex gap-1.5 overflow-x-auto px-4 pb-3 mobile-tool-nav sm:px-6">
        {PRODUCTS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link key={item.id} href={item.href} aria-current={active ? "page" : undefined}
              className={cn("shrink-0 rounded-lg border px-3.5 py-2.5 font-mono text-[11px] font-medium transition-colors",
                active ? "border-charcoal bg-charcoal text-cream" : "border-border-warm bg-cream-elevated text-ink-muted")}>
              {item.short}
            </Link>
          );
        })}
        <Link href="/pricing" className={cn("shrink-0 rounded-lg border px-3.5 py-2.5 font-mono text-[11px] font-medium",
          pathname === "/pricing" ? "border-charcoal bg-charcoal text-cream" : "border-border-warm bg-cream-elevated text-ink-muted")}>
          Pricing
        </Link>
      </nav>

      {menuOpen ? (
        <div className="fixed inset-0 top-0 z-[60]">
          <button type="button" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-charcoal/45 backdrop-blur-sm" />
          <aside className="absolute right-0 top-0 flex h-full w-[min(90vw,410px)] flex-col overflow-y-auto border-l border-border-warm bg-cream-elevated p-5 shadow-2xl sm:p-7">
            <div className="flex items-center justify-between border-b border-border-warm pb-5">
              <div><p className="font-serif text-2xl font-semibold text-ink">Explore VeriScope</p><p className="mt-1 text-xs text-ink-muted">Your document audit platform</p></div>
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu" className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-warm bg-cream text-ink"><X className="h-5 w-5" /></button>
            </div>

            <p className="mb-2 mt-7 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">Four audit tools</p>
            <div className="grid gap-2">
              {PRODUCTS.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return <Link key={item.id} href={item.href} onClick={() => setMenuOpen(false)}
                  className={cn("flex items-center gap-3 rounded-xl border p-3.5 transition-colors",
                    active ? "border-charcoal bg-charcoal text-cream" : "border-border-warm bg-cream hover:bg-cream-muted")}>
                  <span className={cn("flex h-9 w-9 items-center justify-center rounded-lg", active ? "bg-cream/10 text-[#F48B6C]" : "bg-cream-elevated text-accent")}><Icon className="h-4 w-4" /></span>
                  <span className="min-w-0"><span className="block text-sm font-semibold">{AUDIT_MODES[item.id].title}</span><span className={cn("mt-0.5 block text-xs", active ? "text-cream/65" : "text-ink-muted")}>{AUDIT_MODES[item.id].tagline}</span></span>
                  <ArrowRight className="ml-auto h-4 w-4 shrink-0 opacity-60" />
                </Link>;
              })}
            </div>

            <p className="mb-2 mt-7 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">Workspace &amp; company</p>
            <div className="grid gap-2">
              {COMPANY_LINKS.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}
                  className={cn("flex items-center gap-3 rounded-xl border p-3.5 transition-colors",
                    active ? "border-charcoal bg-charcoal text-cream" : "border-border-warm bg-cream hover:bg-cream-muted")}>
                  <Icon className={cn("h-4 w-4 shrink-0", active ? "text-[#F48B6C]" : "text-accent")} />
                  <span><span className="block text-sm font-semibold">{item.label}</span><span className={cn("mt-0.5 block text-xs", active ? "text-cream/65" : "text-ink-muted")}>{item.detail}</span></span>
                  <ArrowRight className="ml-auto h-4 w-4 shrink-0 opacity-50" />
                </Link>;
              })}
            </div>
            <Button asChild size="lg" className="mt-7 w-full font-mono text-xs uppercase tracking-wider">
              <Link href="/workspace" onClick={() => setMenuOpen(false)}>Open Audit Workspace <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <p className="mt-5 text-center text-[11px] leading-relaxed text-ink-subtle">Phase 1 is an interactive sample preview. Audit results shown in demo mode are illustrative.</p>
          </aside>
        </div>
      ) : null}
    </header>
  );
}
