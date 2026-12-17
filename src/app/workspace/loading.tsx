export default function WorkspaceLoading() {
  return (
    <main className="min-h-screen bg-cream px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl animate-pulse space-y-5">
        <div className="h-4 w-36 rounded bg-cream-muted" />
        <div className="rounded-2xl border border-border-warm bg-cream-elevated p-7">
          <div className="h-3 w-32 rounded bg-cream-muted" />
          <div className="mt-4 h-9 w-64 max-w-full rounded bg-cream-muted" />
          <div className="mt-3 h-4 w-full max-w-xl rounded bg-cream-muted" />
          <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => <div key={index} className="h-28 rounded-xl bg-cream-muted" />)}
          </div>
        </div>
        <div className="h-72 rounded-2xl border border-border-warm bg-cream-elevated" />
      </div>
      <p className="sr-only" role="status">Loading your secure workspace…</p>
    </main>
  );
}
