import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-4 py-12 text-ink">
      <section className="w-full max-w-lg rounded-2xl border border-border-warm bg-cream-elevated p-7 text-center shadow-sm sm:p-9">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">404 · PAGE NOT FOUND</p>
        <h1 className="mt-3 font-serif text-3xl">We couldn’t find that page.</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">The link may be old or the page may have moved. Choose a destination below.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-lg bg-charcoal px-5 py-3 text-sm font-semibold text-white">Back to home</Link>
          <Link href="/workspace" className="rounded-lg border border-border-warm px-5 py-3 text-sm font-semibold text-ink hover:border-accent">Open workspace</Link>
        </div>
      </section>
    </main>
  );
}
