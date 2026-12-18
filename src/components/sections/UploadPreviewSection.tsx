"use client";

import { useState } from "react";
import Link from "next/link";
import { FileText, UploadCloud, Play, Loader2, CheckCircle2, RotateCcw, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/lib/supabase/client";
import type { AuditModeId } from "@/data/sampleAudits";

interface Props {
  selectedMode: AuditModeId;
  onAuditCompleted: () => void;
  userId?: string;
}

const MAX_FILE_BYTES = 20 * 1024 * 1024;

export function UploadPreviewSection({ selectedMode, onAuditCompleted, userId }: Props) {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [aiConsent, setAiConsent] = useState(false);
  const comparison = selectedMode === "comparison";

  function choose(list: FileList | null) {
    if (!list) return;
    const selected = Array.from(list);
    if (selected.length !== (comparison ? 2 : 1)) {
      setError(comparison ? "Choose exactly two PDFs." : "Choose one PDF.");
      return;
    }
    if (selected.some((file) =>
      file.type !== "application/pdf" ||
      !file.name.toLowerCase().endsWith(".pdf") ||
      file.size === 0 ||
      file.size > MAX_FILE_BYTES
    )) {
      setError("Choose valid, non-empty PDF files. Each file must be 20 MB or smaller.");
      return;
    }
    setFiles(selected);
    setError(null);
    setDone(false);
    setMessage(null);
  }

  async function run() {
    if (files.length !== (comparison ? 2 : 1) || busy) return;
    setBusy(true);
    setError(null);
    setMessage(null);
    setDone(false);
    let auditId: string | null = null;
    let processingStarted = false;
    try {
      const init = await fetch("/api/audits/upload-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          audit_type: selectedMode,
          title: comparison ? "Document comparison" : selectedMode + " document audit",
          files: files.map((file) => ({ name: file.name, size: file.size })),
        }),
      });
      const session = await init.json();
      if (!init.ok) throw new Error(session.error ?? "Could not prepare secure upload.");
      auditId = typeof session.audit_id === "string" ? session.audit_id : null;
      if (!Array.isArray(session.uploads) || session.uploads.length !== files.length) {
        throw new Error("The upload session response was incomplete. Please retry.");
      }

      const supabase = createClient();
      for (let index = 0; index < session.uploads.length; index++) {
        const item = session.uploads[index];
        const { error: uploadError } = await supabase.storage
          .from("veriscope-private-documents")
          .uploadToSignedUrl(item.path, item.token, files[index], { contentType: "application/pdf" });
        if (uploadError) throw new Error("Secure upload failed. Please retry the audit.");
      }

      processingStarted = true;
      const response = await fetch("/api/audits/" + encodeURIComponent(session.audit_id) + "/process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ai_consent: aiConsent }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Audit could not be completed.");

      setDone(true);
      setMessage("Audit saved. Open your workspace history to review the extracted fields and findings.");
      onAuditCompleted();
    } catch (caught) {
      if (auditId && !processingStarted) {
        try {
          await fetch("/api/audits/" + encodeURIComponent(auditId) + "/cancel", { method: "POST" });
        } catch {
          // Preserve the original upload error; the user can retry from the workspace.
        }
      }
      setError(caught instanceof Error ? caught.message : "Audit failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (!userId) {
    return (
      <section className="rounded-2xl border border-border-warm bg-cream-elevated p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cream text-accent">
            <LockKeyhole className="h-5 w-5" />
          </span>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">SECURE WORKSPACE REQUIRED</p>
            <h3 className="mt-1 font-serif text-2xl text-ink">Sign in to upload documents</h3>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted">
          Real PDF uploads are available inside your authenticated workspace. This public product page shows illustrative sample findings; no upload will be started here.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button asChild><Link href="/login?next=%2Fworkspace">Sign in to continue</Link></Button>
          <Button asChild variant="outline"><Link href="/signup">Create account</Link></Button>
        </div>
        <p className="mt-4 text-[11px] leading-relaxed text-ink-subtle">
          Sample results are illustrative. The current engine reads embedded PDF text only and is not AI-verified.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-border-warm bg-cream-elevated p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">SECURE DOCUMENT INGESTION</p>
          <h3 className="mt-1 font-serif text-2xl text-ink">{comparison ? "Compare two PDF documents" : "Upload a PDF for audit"}</h3>
        </div>
        <Badge variant="default">Private · PDF only</Badge>
      </div>
      <label className="mt-5 flex cursor-pointer flex-col items-center rounded-xl border border-dashed border-border-strong bg-cream px-5 py-8 text-center hover:border-accent">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border-warm bg-cream-elevated text-accent"><UploadCloud className="h-5 w-5" /></span>
        <span className="mt-3 text-sm font-medium text-ink">Choose {comparison ? "two PDFs" : "a PDF document"}</span>
        <span className="mt-1 text-xs text-ink-muted">Maximum 20 MB per PDF · Direct upload to private storage</span>
        <input className="sr-only" type="file" accept="application/pdf,.pdf" multiple={comparison} onChange={(event) => choose(event.target.files)} />
      </label>
      {files.length > 0 && (
        <div className="mt-4 space-y-2">
          {files.map((file, index) => (
            <div key={file.name + index} className="flex items-center gap-3 rounded-lg border border-border-warm bg-cream p-3">
              <FileText className="h-4 w-4 shrink-0 text-accent" />
              <span className="min-w-0 flex-1 truncate font-mono text-xs text-ink">{file.name}</span>
              <span className="font-mono text-[10px] text-ink-subtle">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
            </div>
          ))}
        </div>
      )}
      <label className="mt-4 flex items-start gap-3 text-xs leading-relaxed text-ink-muted">
        <input type="checkbox" checked={aiConsent} onChange={(event) => setAiConsent(event.target.checked)} className="mt-0.5 accent-current" />
        <span><strong className="text-ink">Optional AI review:</strong> I agree that extracted document text and detected fields may be sent to Google Gemini for an evidence-based review. Do not enable this for documents you are not authorized to share with the provider. Leave unchecked for deterministic checks only.</span>
      </label>
      {error && <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">{error}</p>}
      {message && <p role="status" className="mt-4 rounded-lg border border-green-200 bg-green-50 p-3 text-xs text-green-800">{message}</p>}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-warm pt-4">
        <span className="font-mono text-xs text-ink-muted">{files.length} / {comparison ? 2 : 1} document(s) selected</span>
        <div className="flex gap-2">
          <Button type="button" size="sm" variant="outline" disabled={busy || files.length === 0} onClick={() => { setFiles([]); setError(null); setMessage(null); setDone(false); }}>
            <RotateCcw className="h-3.5 w-3.5" />Reset
          </Button>
          <Button type="button" size="sm" onClick={run} disabled={busy || files.length !== (comparison ? 2 : 1)} className="font-mono text-xs uppercase tracking-wider">
            {busy ? <><Loader2 className="h-3.5 w-3.5 animate-spin" />Uploading & processing…</> : done ? <><CheckCircle2 className="h-3.5 w-3.5" />Audit saved</> : <><Play className="h-3.5 w-3.5" />Run real audit</>}
          </Button>
        </div>
      </div>
      <p className="mt-4 text-[11px] leading-relaxed text-ink-subtle">
        Files upload directly to private Supabase Storage. Each PDF is limited to 20 MB. Scanned PDFs need OCR. AI review is optional and only runs when explicitly selected and configured; all findings require human verification.
      </p>
    </section>
  );
}
