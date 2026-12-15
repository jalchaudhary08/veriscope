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
  { href: "/", label: "Overview", short: "Overview", icon: Home },
  { href: "/#audit-products", label: "Audit tools", short: "Audit tools", icon: Grid2X2 },
  { href: "/workspace", label: "Workspace", short: "Workspace", icon: LayoutDashboard },
  { href: "/pricing", label: "Pricing & ROI", short: "Pricing & ROI", icon: CreditCard },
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
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border-warm/90 bg-cream/95 shadow-[0_3px_16px_rgba(35,29,22,.035)] backdrop-blur-xl">
        <div className="mx-auto flex w-full min-w-0 max-w-[1440px] items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-6 lg:px-10">
          <Link href="/" className="group flex min-w-0 shrink-0 items-center gap-2 rounded-xl sm:gap-3" aria-label="VeriScope home">
            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-[11px] bg-charcoal text-cream shadow-md transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 sm:h-10 sm:w-10">
              <FileSearch className="h-[18px] w-[18px] text-[#F08A68]" />
              <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-cream bg-[#69A58A]" />
            </span>
            <span className="flex flex-col">
              <span className="font-serif text-[19px] font-semibold leading-none tracking-[-.04em] text-ink sm:text-[23px]">VeriScope</span>
              <span className="mt-1 hidden font-mono text-[7px] uppercase tracking-[.2em] text-ink-subtle min-[390px]:block sm:text-[8px]">AI document audit</span>
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <Button asChild size="sm" variant="outline" className="h-8 rounded-full border-border-strong bg-cream-elevated px-2.5 text-[9px] font-bold tracking-wide transition-all hover:border-accent/40 hover:bg-white sm:h-10 sm:px-4 sm:text-[11px]">
              <Link href="/login">Log in</Link>
            </Button>
            <Button asChild size="sm" className="h-8 rounded-full px-2.5 text-[9px] font-bold tracking-wide shadow-[0_5px_14px_rgba(215,101,67,.16)] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(215,101,67,.24)] active:scale-[.97] sm:h-10 sm:px-4 sm:text-[11px]">
              <Link href="/signup">Create account <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" /></Link>
            </Button>
            <button type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}
              onClick={() => setMenuOpen((value) => !value)}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-border-warm bg-cream-elevated text-ink shadow-sm transition-all duration-200 hover:border-accent/40 hover:bg-accent-soft active:scale-95 sm:h-10 sm:w-10">
              {menuOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </div>

        <nav aria-label="Main navigation" className="mx-auto max-w-[1440px] px-4 pb-3 sm:px-6 lg:px-10">
          <div className="grid grid-cols-4 gap-1 rounded-[14px] border border-[#ded7cc] bg-[#eee9df] p-1 sm:mx-auto sm:max-w-[760px] sm:rounded-[16px] sm:p-1.5">
            {MAIN_LINKS.map((item, index) => {
              const active = isActive(item.href);
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href}
                  aria-current={active && item.href !== "/#audit-products" ? "page" : undefined}
                  className={cn(
                    "group flex min-h-[38px] min-w-0 items-center justify-center gap-1 rounded-[10px] px-1.5 py-2 text-center transition-all duration-200 active:scale-[.97] sm:min-h-[42px] sm:gap-2 sm:rounded-xl sm:px-3",
                    active
                      ? "bg-charcoal text-cream shadow-[0_2px_7px_rgba(24,22,19,.18)]"
                      : "text-ink-muted hover:bg-white/75 hover:text-ink"
                  )}>
                  <Icon className={cn("hidden h-3.5 w-3.5 shrink-0 sm:block", active ? "text-[#F08A68]" : "opacity-65")} />
                  <span className="min-w-0">
                    <span className="block font-mono text-[8px] leading-[1.15] opacity-55 sm:text-[9px]">0{index + 1}.</span>
                    <span className="mt-0.5 block whitespace-normal text-[9px] font-semibold leading-[1.1] sm:text-[11px]">{item.short}</span>
                  </span>
                </Link>
              );
            })}
          </div>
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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-cream text-ink transition-all hover:bg-accent-soft active:scale-95">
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
                    className={cn("group flex items-center gap-3 rounded-2xl border p-3.5 transition-all duration-200 active:scale-[.99]",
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
                    className={cn("group flex items-center gap-3 rounded-2xl border p-3 transition-all duration-200 active:scale-[.99]",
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
                  className="rounded-2xl border border-border-warm bg-white/70 p-3 text-center transition-all hover:border-accent/40 hover:bg-white active:scale-[.98]">
                  <Icon className="mx-auto h-4 w-4 text-accent" /><span className="mt-2 block text-xs font-bold text-ink">{item.label}</span>
                </Link>;
              })}
            </div>

            <Button asChild size="lg" className="mt-7 h-12 w-full rounded-full text-xs font-bold uppercase tracking-wider transition-all active:scale-[.98]">
              <Link href="/workspace" onClick={() => setMenuOpen(false)}>Open sample workspace <ArrowUpRight className="h-4 w-4" /></Link>
            </Button>
            <p className="mt-4 text-center text-[10px] leading-relaxed text-ink-subtle">Phase 1 is an interactive sample preview. Audit results are illustrative.</p>
          </aside>
        </div>
      ) : null}
    </>
  );
}
