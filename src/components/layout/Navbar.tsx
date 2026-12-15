"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu, X, FileSearch, Zap, Sun, GitCompare, SlidersHorizontal,
  LayoutDashboard, CreditCard, ShieldCheck, LockKeyhole, Mail, ArrowUpRight,
  Grid2X2, Home, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AUDIT_MODES, type AuditModeId } from "@/data/sampleAudits";
import { cn } from "@/lib/utils";

const PRODUCT_ICONS: Record<AuditModeId, React.ElementType> = {
  electricity: Zap, solar: Sun, comparison: GitCompare, custom: SlidersHorizontal,
};
const PRODUCTS = (Object.keys(AUDIT_MODES) as AuditModeId[]).map((id) => ({
  id, href: AUDIT_MODES[id].slug, icon: PRODUCT_ICONS[id],
}));
const MAIN_LINKS = [
  { href: "/", label: "Overview", short: "01 Overview", icon: Home },
  { href: "/#audit-products", label: "Audit tools", short: "02 Audit tools", icon: Grid2X2 },
  { href: "/workspace", label: "Workspace", short: "03 Workspace", icon: LayoutDashboard },
  { href: "/pricing", label: "Pricing & ROI", short: "04 Pricing", icon: CreditCard },
];
const COMPANY_LINKS = [
  { href: "/contact", label: "Contact", detail: "Product and general enquiries", icon: Mail },
  { href: "/security", label: "Security", detail: "Current sample-mode safeguards", icon: ShieldCheck },
  { href: "/privacy", label: "Privacy", detail: "How the preview handles data", icon: LockKeyhole },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => setMenuOpen(false), [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border-warm/90 bg-cream/95">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10">
          <Link href="/" className="group flex min-w-0 shrink-0 items-center gap-3 rounded-xl" aria-label="VeriScope home">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-[14px] bg-charcoal text-cream shadow-md transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
              <FileSearch className="h-[19px] w-[19px] text-[#F08A68]" />
              <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-cream bg-[#69A58A]" />
            </span>
            <span className="flex flex-col">
              <span className="font-serif text-[23px] font-semibold leading-none tracking-[-.04em] text-ink">VeriScope</span>
              <span className="mt-1.5 font-mono text-[8px] uppercase tracking-[.22em] text-ink-subtle">AI document audit</span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 rounded-full border border-border-warm bg-cream-elevated/90 p-1.5 shadow-sm lg:flex">
            {MAIN_LINKS.map((item, index) => {
              const active = isActive(item.href);
              return (
                <Link key={item.href} href={item.href} aria-current={active && item.href !== "/#audit-products" ? "page" : undefined}
                  className={cn("whitespace-nowrap rounded-full px-4 py-2.5 text-[12px] font-semibold transition-all duration-200",
                    active ? "bg-charcoal text-cream shadow-sm" : "text-ink-muted hover:bg-cream-muted hover:text-ink")}>
                  <span className="mr-1.5 font-mono text-[9px] opacity-55">0{index + 1}</span>{item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Button asChild size="sm" className="hidden rounded-full px-4 text-[11px] font-bold tracking-wide sm:inline-flex">
              <Link href="/workspace">Open workspace <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </Button>
            <button type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}
              onClick={() => setMenuOpen((value) => !value)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-cream-elevated text-ink shadow-sm transition-all duration-200 hover:border-accent/40 hover:bg-accent-soft active:scale-95">
              {menuOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </div>

        <nav aria-label="Quick section navigation" className="scrollbar-hidden flex gap-2 overflow-x-auto px-4 pb-3 sm:px-6 lg:hidden">
          {MAIN_LINKS.map((item, index) => {
            const active = isActive(item.href);
            return (
              <Link key={item.href} href={item.href} aria-current={active && item.href !== "/#audit-products" ? "page" : undefined}
                className={cn("flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 font-mono text-[10px] font-medium transition-all",
                  active ? "border-charcoal bg-charcoal text-cream shadow-sm" : "border-border-warm bg-cream-elevated text-ink-muted hover:border-accent/40")}>
                <span className="opacity-55">0{index + 1}</span>{item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      {menuOpen ? (
        <div className="fixed inset-0 z-[100]">
          <button type="button" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)}
            className="absolute inset-0 h-full w-full cursor-default bg-[#171614]/45 backdrop-blur-[3px]" />
          <aside role="dialog" aria-modal="true" aria-label="Explore VeriScope"
            className="absolute inset-y-0 right-0 flex w-[min(92vw,430px)] flex-col overflow-y-auto border-l border-border-warm bg-cream-elevated p-5 shadow-2xl sm:p-7">
            <div className="flex items-center justify-between border-b border-border-warm pb-5">
              <div>
                <div className="flex items-center gap-2 text-accent"><Sparkles className="h-3.5 w-3.5" /><span className="font-mono text-[9px] font-semibold uppercase tracking-[.2em]">Navigation</span></div>
                <p className="mt-2 font-serif text-[28px] leading-none text-ink">Explore VeriScope</p>
                <p className="mt-1.5 text-xs text-ink-muted">Everything in one place, neatly organised.</p>
              </div>
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-cream text-ink transition-colors hover:bg-accent-soft">
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mb-2 mt-6 font-mono text-[9px] font-semibold uppercase tracking-[.2em] text-ink-subtle">01 / Main navigation</p>
            <div className="grid gap-2">
              {MAIN_LINKS.map((item, index) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}
                    className={cn("group flex items-center gap-3 rounded-2xl border p-3.5 transition-all",
                      active ? "border-charcoal bg-charcoal text-cream shadow-md" : "border-border-warm bg-white/70 text-ink hover:border-accent/40 hover:bg-white")}>
                    <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl", active ? "bg-white/10 text-[#F08A68]" : "bg-accent-soft text-accent")}><Icon className="h-[18px] w-[18px]" /></span>
                    <span className="min-w-0 flex-1"><span className="block text-sm font-bold">{item.label}</span><span className={cn("mt-0.5 block text-[11px]", active ? "text-cream/60" : "text-ink-muted")}>0{index + 1} · {item.href === "/" ? "Start here" : item.href === "/pricing" ? "Plans and workload" : item.href === "/workspace" ? "Review your sample audit" : "Explore all workflows"}</span></span>
                    <ArrowUpRight className="h-4 w-4 opacity-45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                );
              })}
            </div>

            <p className="mb-2 mt-7 font-mono text-[9px] font-semibold uppercase tracking-[.2em] text-ink-subtle">02 / Four audit tools</p>
            <div className="grid gap-2">
              {PRODUCTS.map((item, index) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link key={item.id} href={item.href} onClick={() => setMenuOpen(false)}
                    className={cn("group flex items-center gap-3 rounded-2xl border p-3 transition-all",
                      active ? "border-charcoal bg-charcoal text-cream" : "border-border-warm bg-white/70 text-ink hover:border-accent/40 hover:bg-white")}>
                    <span className={cn("flex h-9 w-9 items-center justify-center rounded-xl", active ? "bg-white/10 text-[#F08A68]" : "bg-cream text-accent")}><Icon className="h-4 w-4" /></span>
                    <span className="min-w-0 flex-1"><span className="block text-[13px] font-bold">{AUDIT_MODES[item.id].title}</span><span className={cn("mt-0.5 block text-[11px]", active ? "text-cream/60" : "text-ink-muted")}>{AUDIT_MODES[item.id].tagline}</span></span>
                    <span className="font-mono text-[9px] text-ink-subtle">0{index + 1}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                );
              })}
            </div>

            <p className="mb-2 mt-7 font-mono text-[9px] font-semibold uppercase tracking-[.2em] text-ink-subtle">03 / Help & information</p>
            <div className="grid grid-cols-3 gap-2">
              {COMPANY_LINKS.map((item) => {
                const Icon = item.icon;
                return <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}
                  className="rounded-2xl border border-border-warm bg-white/70 p-3 text-center transition-all hover:border-accent/40 hover:bg-white">
                  <Icon className="mx-auto h-4 w-4 text-accent" /><span className="mt-2 block text-xs font-bold text-ink">{item.label}</span>
                </Link>;
              })}
            </div>

            <Button asChild size="lg" className="mt-7 h-12 w-full rounded-full text-xs font-bold uppercase tracking-wider">
              <Link href="/workspace" onClick={() => setMenuOpen(false)}>Open sample workspace <ArrowUpRight className="h-4 w-4" /></Link>
            </Button>
            <p className="mt-4 text-center text-[10px] leading-relaxed text-ink-subtle">Phase 1 is an interactive sample preview. Audit results are illustrative.</p>
          </aside>
        </div>
      ) : null}
    </>
  );
}
