"use client";

export default function WorkspaceError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-cream px-4 py-12">
      <section className="w-full max-w-lg rounded-2xl border border-border-warm bg-cream-elevated p-7 text-center shadow-sm">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">WORKSPACE ERROR</p>
        <h1 className="mt-3 font-serif text-3xl text-ink">We couldn’t load this workspace.</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">Your saved records have not been changed. Try loading the page again. If the issue continues, sign out and sign in again.</p>
        <button type="button" onClick={() => reset()} className="mt-6 rounded-lg bg-charcoal px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90">Try again</button>
      </section>
    </main>
  );
}
