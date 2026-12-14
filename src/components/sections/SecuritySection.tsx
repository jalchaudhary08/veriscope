import Link from "next/link";
import { ShieldCheck, Lock, FileCheck, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Badge } from "@/components/ui/badge";

const SECURITY_PILLARS = [
  {
    icon: Lock,
    code: "PLANNED CONTROL 01",
    title: "Scoped Processing Isolation",
    description:
      "Production architecture is planned to isolate uploaded PDFs per workspace so customer documents are processed strictly for report generation, without model training.",
  },
  {
    icon: ShieldCheck,
    code: "PLANNED CONTROL 02",
    title: "Configurable Retention Controls",
    description:
      "Planned retention controls will let teams choose between short-lived processing or workspace storage, rather than retaining files indefinitely by default.",
  },
  {
    icon: FileCheck,
    code: "CURRENT DESIGN 03",
    title: "Deterministic Citation Trails",
    description:
      "Every sample finding in VeriScope pairs arithmetic checks with exact source page numbers and formulas so human reviewers can verify every claim.",
  },
];

export function SecuritySection() {
  return (
    <section
      id="security"
      className="border-y border-border-warm bg-cream-elevated py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="07 / SECURITY & PRIVACY ARCHITECTURE"
            title="Built for sensitive financial and contractual PDFs."
            italicWord="sensitive financial"
            subtitle="Phase 1 runs 100% locally in your browser with sample data—no files are uploaded or stored. Below is our planned production data boundary."
          />
          <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
            <Badge variant="default">Phase 1: Local Sample Mode</Badge>
            <Link
              href="/security"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent hover:underline"
            >
              Read Full Security Architecture
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {SECURITY_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.code}
                className="rounded-2xl border border-border-warm bg-cream p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-accent">
                    {pillar.code}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-warm bg-cream-elevated text-ink">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-2xl text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
