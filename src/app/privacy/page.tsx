import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Database, EyeOff, FileCheck2, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Privacy | VeriScope",
  description: "VeriScope Phase 1 privacy and sample-mode data handling information.",
};

const NOTES = [
  { icon: FileCheck2, title: "Phase 1 uses sample documents", text: "The current interactive preview uses preloaded sample documents and illustrative audit results. It is not a production document-processing service." },
  { icon: Database, title: "No customer document storage in this preview", text: "The current Phase 1 frontend does not provide a connected customer upload backend or persistent document vault. Do not upload confidential business records to a demo." },
  { icon: EyeOff, title: "No unverified privacy promises", text: "Production retention periods, deletion workflows, subprocessors, model-provider handling and customer data rights will be documented before live customer documents are accepted." },
  { icon: ShieldCheck, title: "Security details", text: "See the Security page for the boundary between current sample mode and planned production controls." },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <section className="border-b border-border-warm py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Badge variant="accent">PRIVACY · PHASE 1 PREVIEW</Badge>
            <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Clear information about how the preview handles data.</h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-muted sm:text-lg">VeriScope is designed for business documents that may contain commercially sensitive information. This page explains the current demo boundary; it is not a substitute for the full production privacy policy.</p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {NOTES.map((item) => { const Icon=item.icon; return <article key={item.title} className="rounded-2xl border border-border-warm bg-cream-elevated p-6"><span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-warm bg-cream text-accent"><Icon className="h-5 w-5" /></span><h2 className="mt-4 font-serif text-2xl">{item.title}</h2><p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.text}</p></article>; })}
            </div>
            <div className="mt-8 rounded-2xl border border-accent/25 bg-accent/5 p-5 sm:p-6"><p className="font-semibold text-ink">Before production launch</p><p className="mt-2 text-sm leading-relaxed text-ink-muted">A complete policy must identify the data controller, collected data, purposes, legal basis where applicable, processors, international transfers, retention periods, deletion process and contact channel. Those details must be verified and approved before this becomes a live customer policy.</p></div>
            <div className="mt-7 flex flex-wrap gap-3"><Button asChild><Link href="/security">Read security details <ArrowRight className="h-4 w-4" /></Link></Button><Button asChild variant="outline"><Link href="/workspace">Open sample workspace</Link></Button></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
