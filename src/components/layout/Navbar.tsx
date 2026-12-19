"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu, X, FileSearch, Zap, Sun, GitCompare, SlidersHorizontal,
  LayoutDashboard, CreditCard, ShieldCheck, LockKeyhole, Mail, ArrowRight,
  Grid2X2, Home
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AUDIT_MODES, type AuditModeId } from "@/data/sampleAudits";
import { cn } from "@/lib/utils";
import { createClient as createSupabaseBrowserClient } from "@/lib/supabase/client";

const PRODUCT_ICONS: Record<AuditModeId, React.ElementType> = {
  electricity: Zap,
  solar: Sun,
  comparison: GitCompare,
  custom: SlidersHorizontal,
};

const PRODUCTS = (Object.keys(AUDIT_MODES) as AuditModeId[]).map((id) => ({
  id,
  href: AUDIT_MODES[id].slug,
  icon: PRODUCT_ICONS[id],
}));

const MAIN_LINKS = [
  { href: "/", label: "01. Overview", short: "01 Overview", icon: Home },
  { href: "/#audit-products", label: "02. Audit Tools", short: "02 Audit Tools", icon: Grid2X2 },
  { href: "/workspace", label: "03. Workspace", short: "03 Workspace", icon: LayoutDashboard },
  { href: "/pricing", label: "04. Pricing & ROI", short: "04 Pricing", icon: CreditCard },
];

const COMPANY_LINKS = [
  { href: "/contact", label: "Contact", detail: "Product and general enquiries", icon: Mail },
  { href: "/security", label: "Security", detail: "Current sample-mode safeguards", icon: ShieldCheck },
  { href: "/privacy", label: "Privacy", detail: "How the preview handles data", icon: LockKeyhole },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [authUser, setAuthUser] = useState<{ email: string; initials: string } | null>(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    let active = true;
    supabase.auth.getUser().then(({ data }) => {
      if (!active) return;
      const email = data.user?.email ?? "";
      const metadataName = data.user?.user_metadata?.full_name;
      const displayName = typeof metadataName === "string" ? metadataName : email;
      setAuthUser(data.user ? {
        email,
        initials: displayName.trim().split(/\s+/).map((part: string) => part[0]).join("").slice(0, 2).toUpperCase() || "U",
      } : null);
      setAuthReady(true);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const email = session?.user.email ?? "";
      const metadataName = session?.user.user_metadata?.full_name;
      const displayName = typeof metadataName === "string" ? metadataName : email;
      setAuthUser(session?.user ? {
        email,
        initials: displayName.trim().split(/\s+/).map((part: string) => part[0]).join("").slice(0, 2).toUpperCase() || "U",
      } : null);
      setAuthReady(true);
    });
    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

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

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border-warm bg-cream/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2.5 rounded-lg" aria-label="VeriScope home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-charcoal text-cream shadow-sm">
            <FileSearch className="h-[18px] w-[18px] text-accent" />
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-xl font-semibold leading-none tracking-tight text-ink">VeriScope</span>
            <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.15em] text-ink-subtle">AI document audit</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 rounded-xl border border-border-warm bg-cream-elevated p-1 lg:flex">
          {MAIN_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined}
                className={cn("whitespace-nowrap rounded-lg px-3 py-2 font-mono text-[11px] font-medium transition-colors",
                  active ? "bg-charcoal text-cream shadow-sm" : "text-ink-muted hover:bg-cream-muted hover:text-ink")}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {authReady && authUser ? (
            <>
              <span className="hidden max-w-[150px] truncate text-xs text-ink-muted xl:block">{authUser.email}</span>
              <Button asChild size="sm" className="font-mono text-[9px] uppercase tracking-wider sm:text-[10px]">
                <Link href="/workspace"><span className="mr-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-cream/15 text-[9px]">{authUser.initials}</span>Workspace</Link>
              </Button>
              <form action="/auth/logout" method="post" className="hidden sm:block">
                <button type="submit" className="rounded-lg border border-border-warm px-3 py-2 text-[10px] font-medium text-ink-muted hover:bg-cream-muted">Sign out</button>
              </form>
            </>
          ) : authReady ? (
            <>
              <Button asChild size="sm" className="inline-flex justify-center font-mono text-[9px] uppercase tracking-wider sm:min-w-[112px] sm:justify-center sm:text-[10px]">
                <Link href="/login">Log in</Link>
              </Button>
              <Button asChild size="sm" className="inline-flex justify-center font-mono text-[9px] uppercase tracking-wider sm:min-w-[112px] sm:justify-center sm:text-[10px]">
                <Link href="/signup">Create account</Link>
              </Button>
            </>
          ) : (
            <span className="h-9 w-20 animate-pulse rounded-lg bg-cream-muted" aria-label="Checking account" />
          )}
          <Button asChild size="sm" className="hidden sm:inline-flex font-mono text-[10px] uppercase tracking-wider">
            <Link href="/workspace">Open Workspace <ArrowRight className="h-3.5 w-3.5" /></Link>
          </Button>
          <button type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-warm bg-cream-elevated text-ink transition-colors hover:bg-cream-muted">
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <nav aria-label="Quick section navigation" className="flex gap-1.5 overflow-x-auto px-4 pb-2.5 mobile-tool-nav sm:px-6 lg:hidden">
        {MAIN_LINKS.map((item) => {
          const active = isActive(item.href);
          return (
            <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined}
              className={cn("shrink-0 rounded-lg border px-3 py-2 font-mono text-[10px] font-medium transition-colors",
                active ? "border-charcoal bg-charcoal text-cream" : "border-border-warm bg-cream-elevated text-ink-muted")}>
              {item.short}
            </Link>
          );
        })}
      </nav>

      {menuOpen ? (
        <div className="fixed inset-0 z-[60]">
          <button type="button" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-charcoal/45 backdrop-blur-sm" />
          <aside className="absolute right-0 top-0 flex h-full w-[min(90vw,390px)] flex-col overflow-y-auto border-l border-border-warm bg-cream-elevated p-5 shadow-2xl sm:p-7">
            <div className="flex items-center justify-between border-b border-border-warm pb-5">
              <div>
                <p className="font-serif text-2xl font-semibold text-ink">Explore VeriScope</p>
                <p className="mt-1 text-xs text-ink-muted">Everything in one place</p>
              </div>
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-warm bg-cream text-ink">
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mb-2 mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">Main navigation</p>
            <div className="grid gap-2">
              {MAIN_LINKS.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}
                    className={cn("flex items-center gap-3 rounded-xl border p-3.5 transition-colors",
                      active ? "border-charcoal bg-charcoal text-cream" : "border-border-warm bg-cream hover:bg-cream-muted")}>
                    <Icon className={cn("h-4 w-4 shrink-0", active ? "text-[#F48B6C]" : "text-accent")} />
                    <span className="text-sm font-semibold">{item.label.replace(/^\d+\.\s*/, "")}</span>
                    <ArrowRight className="ml-auto h-4 w-4 opacity-50" />
                  </Link>
                );
              })}
            </div>

            <p className="mb-2 mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">Four audit tools</p>
            <div className="grid gap-2">
              {PRODUCTS.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link key={item.id} href={item.href} onClick={() => setMenuOpen(false)}
                    className={cn("flex items-center gap-3 rounded-xl border p-3 transition-colors",
                      active ? "border-charcoal bg-charcoal text-cream" : "border-border-warm bg-cream hover:bg-cream-muted")}>
                    <span className={cn("flex h-8 w-8 items-center justify-center rounded-lg", active ? "bg-cream/10 text-[#F48B6C]" : "bg-cream-elevated text-accent")}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold">{AUDIT_MODES[item.id].title}</span>
                      <span className={cn("mt-0.5 block text-xs", active ? "text-cream/65" : "text-ink-muted")}>{AUDIT_MODES[item.id].tagline}</span>
                    </span>
                    <ArrowRight className="ml-auto h-4 w-4 shrink-0 opacity-50" />
                  </Link>
                );
              })}
            </div>

            <p className="mb-2 mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">Help &amp; information</p>
            <div className="grid gap-2">
              {COMPANY_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3 rounded-xl border border-border-warm bg-cream p-3 transition-colors hover:bg-cream-muted">
                    <Icon className="h-4 w-4 shrink-0 text-accent" />
                    <span>
                      <span className="block text-sm font-semibold text-ink">{item.label}</span>
                      <span className="mt-0.5 block text-xs text-ink-muted">{item.detail}</span>
                    </span>
                    <ArrowRight className="ml-auto h-4 w-4 shrink-0 opacity-50" />
                  </Link>
                );
              })}
            </div>
            {authReady && authUser ? (
              <div className="mt-6 space-y-2">
                <div className="rounded-xl border border-border-warm bg-cream p-3">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-ink-subtle">Signed in</p>
                  <p className="mt-1 truncate text-sm font-semibold text-ink">{authUser.email}</p>
                </div>
                <Button asChild size="lg" className="w-full font-mono text-xs uppercase tracking-wider">
                  <Link href="/workspace" onClick={() => setMenuOpen(false)}>Open My Workspace <ArrowRight className="h-4 w-4" /></Link>
                </Button>
                <form action="/auth/logout" method="post">
                  <Button type="submit" size="lg" variant="outline" className="w-full font-mono text-[10px] uppercase tracking-wider">Sign out</Button>
                </form>
              </div>
            ) : authReady ? (
              <>
                <div className="mt-6 grid grid-cols-2 gap-2">
                  <Button asChild size="lg" variant="outline" className="w-full font-mono text-[10px] uppercase tracking-wider">
                    <Link href="/login" onClick={() => setMenuOpen(false)}>Sign in</Link>
                  </Button>
                  <Button asChild size="lg" className="w-full font-mono text-[10px] uppercase tracking-wider">
                    <Link href="/signup" onClick={() => setMenuOpen(false)}>Create account</Link>
                  </Button>
                </div>
                <Button asChild size="lg" className="mt-2 w-full font-mono text-xs uppercase tracking-wider">
                  <Link href="/workspace" onClick={() => setMenuOpen(false)}>Open Audit Workspace <ArrowRight className="h-4 w-4" /></Link>
                </Button>
              </>
            ) : (
              <div className="mt-6 h-11 animate-pulse rounded-xl bg-cream-muted" aria-label="Checking account" />
            )}
            <p className="mt-4 text-center text-[11px] leading-relaxed text-ink-subtle">Phase 1 is an interactive sample preview. Audit results are illustrative.</p>
          </aside>
        </div>
      ) : null}
    </header>
  );
}
