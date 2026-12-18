"use client";

import Link from "next/link";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-4 py-12 text-ink">
      <section className="w-full max-w-lg rounded-2xl border border-border-warm bg-cream-elevated p-7 text-center shadow-sm sm:p-9">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">VERISCOPE · ERROR</p>
        <h1 className="mt-3 font-serif text-3xl">Something didn’t load correctly.</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">Your saved account records have not been changed by this screen. Try again, or return to the home page.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => reset()} className="rounded-lg bg-charcoal px-5 py-3 text-sm font-semibold text-white hover:opacity-90">Try again</button>
          <Link href="/" className="rounded-lg border border-border-warm px-5 py-3 text-sm font-semibold text-ink hover:border-accent">Back to home</Link>
        </div>
      </section>
    </main>
  );
}
