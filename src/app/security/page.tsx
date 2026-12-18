import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  EyeOff,
  FlaskConical,
  Lock,
  ServerOff,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SecuritySection } from "@/components/sections/SecuritySection";
import { CtaSection } from "@/components/sections/CtaSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Security & Privacy | VeriScope",
  description:
    "How VeriScope separates Phase 1 local browser sample mode from planned production document handling controls.",
};

const PHASE1_FACTS = [
  {
    icon: Lock,
    title: "Authenticated workspace",
    detail:
      "Real PDF upload is available only after sign-in from the workspace. Public product pages show illustrative sample results and do not start uploads.",
  },
  {
    icon: Database,
    title: "Private document storage",
    detail:
      "The current upload flow uses a non-public Supabase Storage bucket with PDF-only restrictions and a 20 MB per-file limit. Access is scoped to the signed-in account.",
  },
  {
    icon: FileCheck2,
    title: "File checks and processing",
    detail:
      "The processing route checks stored file metadata and the PDF signature before extracting embedded text. Scanned-document OCR is not configured.",
  },
  {
    icon: EyeOff,
    title: "Known limitations",
    detail:
      "Findings currently use deterministic rules, not AI verification. Resumable large-file uploads, background jobs, retention automation and formal security certification are not claimed as complete.",
  },
];

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />

      <main>
        <section className="border-b border-border-warm pb-14 pt-10 sm:pb-16 sm:pt-14">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Badge variant="sage" className="gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" />
              SECURITY &amp; PRIVACY ARCHITECTURE
            </Badge>
            <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
              Clear boundaries between Phase 1 sample mode and planned
              production controls.
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-muted">
              VeriScope is built for sensitive utility, solar, and commercial
              contract documents. Until backend processing and storage are
              implemented and audited, we state what is live today versus what
              is planned for production.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {PHASE1_FACTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-border-warm bg-cream-elevated p-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-warm bg-cream text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="mt-4 font-serif text-2xl text-ink">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/workspace">
                  Explore Sample Workspace
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/pricing">View Pricing &amp; Plans</Link>
              </Button>
            </div>
          </div>
        </section>

        <SecuritySection />

        <CtaSection />
      </main>

      <Footer />
    </div>
  );
}
