import { FileUp, ScanText, Calculator, ClipboardCheck, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";

const STEPS = [
  { step: "01", title: "Add your documents", description: "Bring bills, solar statements, vendor invoices or reference contracts into one audit packet.", icon: FileUp },
  { step: "02", title: "Extract the details", description: "Read key line items, rates, meter values and contract clauses in a structured format.", icon: ScanText },
  { step: "03", title: "Check the numbers", description: "Compare the extracted values against tariff schedules, agreed rates and your chosen rules.", icon: Calculator },
  { step: "04", title: "Review the evidence", description: "Inspect flagged differences with page references, expected formulas and variance summaries.", icon: ClipboardCheck },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <SectionHeader eyebrow="02 / A CLEAR FOUR-STEP FLOW"
            title="From a stack of PDFs to a decision you can trust."
            italicWord="a decision you can trust" />
          <p className="max-w-md text-sm leading-7 text-ink-muted">A guided workflow keeps the process understandable at every step — from the first upload to the final evidence report.</p>
        </div>

        <div className="relative mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {STEPS.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="group relative overflow-hidden rounded-[24px] border border-border-warm bg-cream-elevated p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-soft sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold tracking-[.2em] text-accent">STEP {item.step}</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cream text-accent transition-all group-hover:bg-accent group-hover:text-white"><Icon className="h-5 w-5" /></span>
                </div>
                <h3 className="mt-7 font-serif text-[25px] leading-tight text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{item.description}</p>
                <div className="mt-8 flex items-center justify-between border-t border-border-warm pt-4">
                  <span className="font-mono text-[9px] uppercase tracking-[.18em] text-ink-subtle">VERISCOPE FLOW</span>
                  {index < 3 ? <ArrowRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-1" /> : <ClipboardCheck className="h-4 w-4 text-sage" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
