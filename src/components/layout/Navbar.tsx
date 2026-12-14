"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, FileSearch, ChevronDown, Zap, Sun, GitCompare, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AUDIT_MODES, type AuditModeId } from "@/data/sampleAudits";
import { cn } from "@/lib/utils";

const PRODUCT_ICONS: Record<AuditModeId, React.ElementType> = {
  electricity: Zap,
  solar: Sun,
  comparison: GitCompare,
  custom: SlidersHorizontal,
};

const PRIMARY_LINKS = [
  { href: "/", label: "01. Overview" },
  { href: "/workspace", label: "02. Workspace" },
  { href: "/pricing", label: "03. Pricing" },
  { href: "/security", label: "04. Security" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  const isProductRoute = (Object.keys(AUDIT_MODES) as AuditModeId[]).some(
    (id) => AUDIT_MODES[id].slug === pathname
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border-warm bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-charcoal text-cream">
            <FileSearch className="h-4 w-4 text-accent" />
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-ink">
              VeriScope
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-subtle">
              AI DOCUMENT AUDIT
            </span>
          </span>
        </Link>

        {/* Desktop Segmented Pill Nav (COIShield-inspired) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 rounded-xl border border-border-warm bg-cream-elevated p-1 lg:flex"
        >
          <Link
            href="/"
            className={cn(
              "rounded-lg px-3 py-1.5 font-mono text-[11px] font-medium transition-all",
              pathname === "/"
                ? "bg-charcoal text-cream shadow-xs"
                : "text-ink-muted hover:text-ink"
            )}
          >
            01. Overview
          </Link>

          {/* Audit Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProductsOpen((prev) => !prev)}
              aria-expanded={productsOpen}
              className={cn(
                "inline-flex items-center gap-1 rounded-lg px-3 py-1.5 font-mono text-[11px] font-medium transition-all cursor-pointer",
                isProductRoute
                  ? "bg-charcoal text-cream shadow-xs"
                  : "text-ink-muted hover:text-ink"
              )}
            >
              02. Audit Products
              <ChevronDown
                className={cn(
                  "h-3 w-3 transition-transform",
                  productsOpen ? "rotate-180" : ""
                )}
              />
            </button>

            {productsOpen ? (
              <div className="absolute left-0 top-full pt-2 w-80 z-50">
                <div className="rounded-2xl border border-border-warm bg-cream-elevated p-2 shadow-xl">
                  {(Object.keys(AUDIT_MODES) as AuditModeId[]).map((id) => {
                    const mode = AUDIT_MODES[id];
                    const Icon = PRODUCT_ICONS[id];
                    const active = pathname === mode.slug;
                    return (
                      <Link
                        key={id}
                        href={mode.slug}
                        onClick={() => setProductsOpen(false)}
                        className={cn(
                          "flex items-start gap-3 rounded-xl p-2.5 transition-colors",
                          active
                            ? "bg-charcoal text-cream"
                            : "hover:bg-cream-muted/70 text-ink"
                        )}
                      >
                        <span
                          className={cn(
                            "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border",
                            active
                              ? "border-charcoal-border bg-charcoal-card text-[#F48B6C]"
                              : "border-border-warm bg-cream text-accent"
                          )}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold">
                            {mode.title}
                          </span>
                          <span
                            className={cn(
                              "mt-0.5 block text-[11px] leading-snug",
                              active ? "text-cream/70" : "text-ink-muted"
                            )}
                          >
                            {mode.tagline}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>

          {PRIMARY_LINKS.slice(1).map((item, idx) => {
            const isActive = pathname === item.href;
            const num = `0${idx + 3}`;
            const cleanLabel = item.label.replace(/^\d+\.\s*/, "");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3 py-1.5 font-mono text-[11px] font-medium transition-all",
                  isActive
                    ? "bg-charcoal text-cream shadow-xs"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                {num}. {cleanLabel}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <Link href="/login" className="hidden rounded-lg px-3 py-2 text-xs font-medium text-ink-muted transition hover:text-ink sm:inline-flex">Sign in</Link>
          <Button
            asChild
            size="sm"
            className="hidden sm:inline-flex font-mono text-[11px] uppercase tracking-wider"
          >
            <Link href="/dashboard">Open Dashboard</Link>
          </Button>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-warm bg-cream-elevated text-ink lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen ? (
        <div className="border-t border-border-warm bg-cream-elevated px-4 py-5 lg:hidden max-h-[82vh] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={cn(
                "w-full rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                pathname === "/"
                  ? "bg-charcoal text-cream"
                  : "text-ink hover:bg-cream-muted"
              )}
            >
              Home Overview
            </Link>

            <div className="mt-2 px-2 pb-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                Audit Products
              </p>
            </div>

            {(Object.keys(AUDIT_MODES) as AuditModeId[]).map((id) => {
              const mode = AUDIT_MODES[id];
              const Icon = PRODUCT_ICONS[id];
              const active = pathname === mode.slug;
              return (
                <Link
                  key={id}
                  href={mode.slug}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                    active
                      ? "bg-charcoal text-cream"
                      : "text-ink hover:bg-cream-muted"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      active ? "text-[#F48B6C]" : "text-accent"
                    )}
                  />
                  <span>{mode.title}</span>
                </Link>
              );
            })}

            <div className="mt-2 px-2 pb-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                Platform
              </p>
            </div>

            {PRIMARY_LINKS.slice(1).map((item) => {
              const active = pathname === item.href;
              const cleanLabel = item.label.replace(/^\d+\.\s*/, "");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "w-full rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                    active
                      ? "bg-charcoal text-cream"
                      : "text-ink hover:bg-cream-muted"
                  )}
                >
                  {cleanLabel}
                </Link>
              );
            })}

            <Link href="/login" onClick={() => setMobileOpen(false)} className="mt-2 rounded-xl px-4 py-3 text-sm font-medium text-ink-muted hover:bg-cream-muted">Sign in</Link>
            <Button
              asChild
              size="lg"
              className="mt-3 w-full font-mono text-xs uppercase tracking-wider"
            >
              <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
                Open Dashboard
              </Link>
            </Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
