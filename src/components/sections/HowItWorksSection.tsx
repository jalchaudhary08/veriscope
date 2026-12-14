import { SectionHeader } from "@/components/shared/SectionHeader";

const STEPS = [
  {
    step: "STEP 01",
    title: "Multi-PDF Ingestion",
    description:
      "Drop utility bills, solar statements, vendor invoices, or reference contracts into a single audit packet.",
  },
  {
    step: "STEP 02",
    title: "Line-Item Extraction",
    description:
      "Tables, tariffs, meter multipliers, and contractual clauses are parsed into structured, verifiable fields.",
  },
  {
    step: "STEP 03",
    title: "Cross-Document Math",
    description:
      "Every rate, subtotal, tax base, and credit threshold is recalculated against your selected or custom rules.",
  },
  {
    step: "STEP 04",
    title: "Evidence Report",
    description:
      "Receive a clean discrepancy packet citing exact page numbers, expected formulas, and financial variance.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="02 / AUTOMATED WORKFLOW"
            title="Zero manual line-by-line checking. Audit-ready in minutes."
            italicWord="Audit-ready in minutes"
          />
          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            Replace fragile spreadsheets and manual PDF cross-referencing with
            a repeatable verification pipeline built for finance and operations
            teams.
          </p>
        </div>

        <div className="mt-10 grid overflow-hidden rounded-2xl border border-border-warm bg-cream-elevated sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item, idx) => (
            <div
              key={item.step}
              className={`p-6 sm:p-7 ${
                idx < STEPS.length - 1
                  ? "border-b border-border-warm lg:border-b-0 lg:border-r"
                  : ""
              } ${idx === 1 ? "sm:border-r-0 lg:border-r" : ""} ${
                idx === 0 || idx === 2 ? "sm:border-r" : ""
              }`}
            >
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
                {item.step}
              </p>
              <h3 className="mt-3 font-serif text-2xl text-ink">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
