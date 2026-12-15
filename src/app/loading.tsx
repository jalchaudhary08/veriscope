import { FileSearch } from "lucide-react";

export default function Loading() {
  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-cream px-6">
      <div className="flex flex-col items-center text-center">
        <span className="relative flex h-14 w-14 items-center justify-center rounded-[18px] bg-charcoal text-[#F08A68] shadow-[0_10px_30px_rgba(30,25,19,.16)]">
          <FileSearch className="h-6 w-6" />
          <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-[3px] border-cream bg-[#69A58A]" />
        </span>
        <p className="mt-5 font-serif text-2xl tracking-tight text-ink">Preparing your workspace</p>
        <p className="mt-2 text-sm text-ink-muted">Getting your audit view ready…</p>
        <span className="mt-5 h-1 w-40 overflow-hidden rounded-full bg-[#e8dfd4]">
          <span className="block h-full w-1/2 animate-[loading-sweep_1.1s_ease-in-out_infinite] rounded-full bg-accent" />
        </span>
      </div>
    </main>
  );
}
