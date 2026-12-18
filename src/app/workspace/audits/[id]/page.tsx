import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download, FileSearch, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

type AuditRow = {
  id: string;
  title: string;
  audit_type: string;
  status: string;
  source_filename: string | null;
  summary: Record<string, unknown> | null;
  result: Record<string, unknown> | null;
  created_at: string;
  completed_at: string | null;
};

type FindingRow = {
  id: string;
  category: string;
  severity: string;
  title: string;
  description: string | null;
  evidence: Record<string, unknown> | null;
};

function displayValue(value: unknown) {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") return String(value);
  return JSON.stringify(value, null, 2);
}

export default async function AuditDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getClaims();
  if (authError || !authData?.claims?.sub) notFound();

  const { data: auditData, error: auditError } = await supabase
    .from("audit_runs")
    .select("id,title,audit_type,status,source_filename,summary,result,created_at,completed_at")
    .eq("id", id)
    .maybeSingle();

  if (auditError || !auditData) notFound();

  const { data: findingsData } = await supabase
    .from("audit_findings")
    .select("id,category,severity,title,description,evidence")
    .eq("audit_id", id)
    .order("created_at", { ascending: true });

  const audit = auditData as unknown as AuditRow;
  const findings = (findingsData ?? []) as unknown as FindingRow[];
  const isSample = audit.summary?.sample === true;

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <Link href="/workspace#audit-history" className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-accent">
          <ArrowLeft className="h-4 w-4" /> Back to audit history
        </Link>

        <section className="mt-6 rounded-2xl border border-border-warm bg-cream-elevated p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{audit.audit_type}</Badge>
            <Badge variant={audit.status === "completed" ? "sage" : audit.status === "failed" ? "crimson" : "default"}>{audit.status}</Badge>
            {isSample && <Badge variant="default">Sample data</Badge>}
          </div>
          <div className="mt-4 flex justify-end"><Link href={"/api/audits/"+encodeURIComponent(id)+"/export"} className="inline-flex items-center gap-2 rounded-lg border border-border-warm bg-cream px-3 py-2 text-sm font-medium text-ink hover:border-accent hover:text-accent"><Download className="h-4 w-4"/> Export CSV</Link></div>
          <h1 className="mt-4 break-words font-serif text-3xl sm:text-4xl">{audit.title}</h1>
          <p className="mt-2 text-sm text-ink-muted">Created {new Date(audit.created_at).toLocaleString()}</p>
          {audit.source_filename && <p className="mt-3 break-words font-mono text-xs text-ink-subtle">Source: {audit.source_filename}</p>}
          {isSample && (
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-300/50 bg-amber-50 p-4 text-amber-950">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
              <p className="text-sm leading-relaxed">This record contains illustrative sample output. It is not an analysis of a customer-uploaded document and must not be used as a financial or compliance decision.</p>
            </div>
          )}
        </section>

        <section className="mt-6 rounded-2xl border border-border-warm bg-cream-elevated p-6 sm:p-8">
          <div className="flex items-center gap-2"><FileSearch className="h-5 w-5 text-accent" /><h2 className="font-serif text-2xl">Run summary</h2></div>
          <dl className="mt-5 grid gap-3 sm:grid-cols-2">
            {Object.entries(audit.summary ?? {}).map(([key, value]) => (
              <div key={key} className="min-w-0 rounded-xl border border-border-warm bg-cream p-4">
                <dt className="text-xs capitalize text-ink-muted">{key.replaceAll("_", " ")}</dt>
                <dd className="mt-1 break-words font-mono text-sm font-semibold text-ink">{displayValue(value)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-6 rounded-2xl border border-border-warm bg-cream-elevated p-6 sm:p-8">
          <div className="flex items-end justify-between gap-3">
            <div><p className="font-mono text-[10px] uppercase tracking-wider text-accent">Evidence records</p><h2 className="mt-1 font-serif text-2xl">Findings</h2></div>
            <Badge>{findings.length} records</Badge>
          </div>
          {findings.length === 0 ? (
            <p className="mt-5 rounded-xl border border-dashed border-border-warm bg-cream p-6 text-sm text-ink-muted">No individual findings were saved for this audit run.</p>
          ) : (
            <div className="mt-5 space-y-3">
              {findings.map((finding) => (
                <article key={finding.id} className="rounded-xl border border-border-warm bg-cream p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-ink">{finding.title}</h3>
                    <Badge variant={finding.severity === "high" || finding.severity === "critical" ? "crimson" : finding.severity === "medium" ? "amber" : "default"}>{finding.severity}</Badge>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{finding.description || "No description supplied."}</p>
                  {finding.evidence && <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-words rounded-lg bg-charcoal p-4 font-mono text-xs leading-relaxed text-cream">{JSON.stringify(finding.evidence, null, 2)}</pre>}
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="mt-6 rounded-2xl border border-border-warm bg-cream-elevated p-6 sm:p-8">
          <h2 className="font-serif text-2xl">Saved result payload</h2>
          <p className="mt-1 text-sm text-ink-muted">The complete structured result saved with this run.</p>
          <pre className="mt-4 max-h-[520px] overflow-auto whitespace-pre-wrap break-words rounded-xl bg-charcoal p-4 font-mono text-xs leading-relaxed text-cream">{JSON.stringify(audit.result ?? {}, null, 2)}</pre>
        </section>
      </main>
      <Footer />
    </div>
  );
}
