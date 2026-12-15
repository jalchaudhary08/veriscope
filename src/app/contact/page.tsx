import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, FileSearch } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact | VeriScope",
  description: "Contact and product enquiry information for VeriScope.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <section className="border-b border-border-warm py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Badge variant="accent">CONTACT · PRODUCT ENQUIRIES</Badge>
            <div className="mt-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-charcoal text-accent"><MessageCircle className="h-7 w-7" /></div>
            <h1 className="mt-6 max-w-3xl font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Let’s talk about your document audit workflow.</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">VeriScope is being developed for teams that review utility bills, solar statements, contracts and invoices. Explore the sample workflows to see how the product is intended to work.</p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border-warm bg-cream-elevated p-6"><FileSearch className="h-6 w-6 text-accent" /><h2 className="mt-4 font-serif text-2xl">Explore the product</h2><p className="mt-2 text-sm leading-relaxed text-ink-muted">Open the interactive sample workspace and inspect the four audit modes.</p><Button asChild className="mt-5 w-full"><Link href="/workspace">Open workspace <ArrowRight className="h-4 w-4" /></Link></Button></div>
              <div className="rounded-2xl border border-border-warm bg-cream-elevated p-6"><MessageCircle className="h-6 w-6 text-accent" /><h2 className="mt-4 font-serif text-2xl">Contact channel</h2><p className="mt-2 text-sm leading-relaxed text-ink-muted">A verified support email and connected enquiry form have not yet been configured for this preview. We will publish a working contact channel before accepting customer enquiries.</p><Button asChild variant="outline" className="mt-5 w-full"><Link href="/pricing">View plans</Link></Button></div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
