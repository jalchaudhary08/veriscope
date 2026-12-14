import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function CapabilitiesSection() {
  return (
    <section className="pb-16 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 / PRECISION CONTROLS"
          title="Built to catch what human eyes skip."
          italicWord="human eyes skip"
        />

        <div className="mt-8 grid gap-5 lg:grid-cols-12">
          {/* Left Dark Charcoal Feature Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-charcoal-border bg-charcoal p-7 text-cream lg:col-span-7 sm:p-9">
            <div>
              <Badge variant="dark" className="border-accent/40 text-[#F48B6C]">
                LINE-ITEM &amp; FORMULA VERIFICATION
              </Badge>
              <h3 className="mt-5 font-serif text-3xl leading-tight sm:text-4xl">
                Summary totals hide tiered rate errors.
              </h3>
              <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-cream/75 sm:text-base">
                A bill can balance to the penny on its final total while still
                applying an outdated fuel rider, omitting a power-factor credit,
                or billing above a contracted rate card. VeriScope recalculates
                every underlying tier and clause.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-charcoal-border pt-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-cream/55">
                  TARIFF MATH
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-cream sm:text-base">
                  $0.01 Tolerance
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-cream/55">
                  MISSING FIELDS
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-[#6EE7B7] sm:text-base">
                  Auto-Flagged
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-cream/55">
                  CITATIONS
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-[#F48B6C] sm:text-base">
                  Page &amp; Line
                </p>
              </div>
            </div>
          </div>

          {/* Right Warm Cream Feature Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-border-warm bg-cream-elevated p-7 lg:col-span-5 sm:p-9">
            <div>
              <Badge variant="sage">CROSS-DOCUMENT DIFFING</Badge>
              <h3 className="mt-5 font-serif text-3xl leading-tight text-ink">
                Hold questionable invoices before payout.
              </h3>
              <p className="mt-3.5 text-sm leading-relaxed text-ink-muted">
                Compare vendor invoices directly against signed MSAs, change
                orders, or lease schedules. Surface unapproved rate drift and
                payment term shifts before AP approves payment.
              </p>
            </div>

            {/* Mini Alert Preview Card */}
            <div className="mt-8 rounded-xl border border-border-warm bg-cream p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                    SAMPLE HOLD FLAG · INVOICE #409
                  </p>
                  <p className="mt-1 font-serif text-lg text-ink">
                    Northstar Freight Services
                  </p>
                </div>
                <span className="rounded-full bg-crimson-soft px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-crimson">
                  +$20/HR DRIFT
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
