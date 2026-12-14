import Link from "next/link";
import { FileSearch } from "lucide-react";
import { AUDIT_MODES, type AuditModeId } from "@/data/sampleAudits";

export function Footer() {
  return (
    <footer className="border-t border-border-warm bg-cream-elevated">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-charcoal text-cream">
                <FileSearch className="h-4 w-4 text-accent" />
              </span>
              <div>
                <p className="text-sm font-semibold tracking-tight text-ink">
                  VeriScope
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
                  AI DOCUMENT AUDIT PLATFORM
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted">
              Precision B2B document auditing for commercial electricity bills,
              solar net-metering statements, contract-to-invoice comparisons, and
              custom operational checklists.
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
              PHASE 1 INTERACTIVE FRONTEND · SAMPLE DATA PREVIEW
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-subtle">
              Audit Products
            </p>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {(Object.keys(AUDIT_MODES) as AuditModeId[]).map((modeId) => (
                <li key={modeId}>
                  <Link
                    href={AUDIT_MODES[modeId].slug}
                    className="text-ink-muted transition-colors hover:text-accent"
                  >
                    {AUDIT_MODES[modeId].title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-subtle">
              Platform
            </p>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {[
                { label: "Home Overview", href: "/" },
                { label: "Audit Workspace", href: "/workspace" },
                { label: "Dashboard", href: "/dashboard" },
                { label: "Audit History", href: "/audit-history" },
                { label: "Settings", href: "/settings" },
                { label: "Sign In", href: "/login" },
                { label: "Pricing & ROI", href: "/pricing" },
                { label: "Security & Privacy", href: "/security" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ink-muted transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border-warm pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-ink-subtle">
            © 2026 VeriScope. Phase 1 frontend preview — all sample figures are illustrative only.
          </p>
          <p className="font-mono text-[11px] text-ink-subtle">
            Built with Next.js · TypeScript · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
