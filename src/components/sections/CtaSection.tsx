import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="pb-16 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-charcoal-border bg-charcoal px-6 py-12 text-center text-cream sm:px-12 sm:py-16">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#F48B6C]">
            READY TO INSPECT THE WORKFLOW
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl leading-tight sm:text-5xl">
            Stop approving PDFs on{" "}
            <span className="italic text-[#F48B6C]">summary totals</span>{" "}
            alone.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cream/75 sm:text-base">
            Open the VeriScope Sample Workspace or explore any of our four audit
            products to see how discrepancies are flagged with source-page
            evidence.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="font-mono text-xs uppercase tracking-wider"
            >
              <Link href="/workspace">
                Explore Sample Workspace
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="darkOutline"
              className="font-mono text-xs uppercase tracking-wider"
            >
              <Link href="/pricing">View Pricing &amp; ROI</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
