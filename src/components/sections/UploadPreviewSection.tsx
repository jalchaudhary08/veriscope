"use client";

import { useState } from "react";
import {
  FileText,
  Plus,
  Play,
  RotateCcw,
  CheckCircle2,
  Loader2,
  UploadCloud,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AUDIT_MODES,
  type AuditModeId,
  type SampleDocument,
} from "@/data/sampleAudits";
import { cn } from "@/lib/utils";
import { saveSampleAudit } from "@/lib/audits/save-sample-audit";

interface UploadPreviewSectionProps {
  selectedMode: AuditModeId;
  onAuditCompleted: () => void;
  userId?: string;
}

export function UploadPreviewSection({
  selectedMode,
  onAuditCompleted,
  userId,
}: UploadPreviewSectionProps) {
  const mode = AUDIT_MODES[selectedMode];
  const [extraDocs, setExtraDocs] = useState<Record<AuditModeId, SampleDocument[]>>({
    electricity: [],
    solar: [],
    comparison: [],
    custom: [],
  });
  const [excludedIds, setExcludedIds] = useState<Record<string, boolean>>({});
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const combinedDocs = [...mode.sampleDocuments, ...extraDocs[selectedMode]];
  const activeCount = combinedDocs.filter((d) => !excludedIds[d.id]).length;

  const toggleDoc = (id: string) => {
    setExcludedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    setScanComplete(false);
  };

  const handleAddSamplePdf = () => {
    const nextIdx = extraDocs[selectedMode].length + 1;
    const newDoc: SampleDocument = {
      id: `extra-${selectedMode}-${nextIdx}`,
      filename: `SAMPLE_ANNEX_${selectedMode.toUpperCase()}_0${nextIdx}.PDF`,
      pages: 3,
      sizeLabel: "780 KB",
      docType: "Supporting Schedule (Sample)",
      included: true,
    };
    setExtraDocs((prev) => ({
      ...prev,
      [selectedMode]: [...prev[selectedMode], newDoc],
    }));
    setScanComplete(false);
  };

  const handleReset = () => {
    setExtraDocs((prev) => ({ ...prev, [selectedMode]: [] }));
    setExcludedIds({});
    setScanComplete(false);
  };

  const handleRunSimulatedAudit = () => {
    if (activeCount === 0 || isScanning) return;
    setIsScanning(true);
    setScanComplete(false);
    setSaveError(null);
    const selectedDocuments = combinedDocs.filter((doc) => !excludedIds[doc.id]);
    window.setTimeout(async () => {
      try {
        if (userId) {
          await saveSampleAudit(userId, selectedMode, selectedDocuments);
        }
        setScanComplete(true);
        onAuditCompleted();
      } catch (error) {
        setSaveError(error instanceof Error ? error.message : "Could not save this sample run.");
      } finally {
        setIsScanning(false);
      }
    }, 650);
  };

  return (
    <div className="rounded-2xl border border-border-warm bg-cream-elevated p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
            MULTI-DOCUMENT UPLOAD PREVIEW
          </p>
          <h3 className="mt-1 font-serif text-2xl text-ink">
            Simulated PDF Batch Queue
          </h3>
        </div>
        <Badge variant="default">Sample Data Only</Badge>
      </div>

      {/* Simulated Dropzone */}
      <div className="mt-5 rounded-xl border border-dashed border-border-strong bg-cream px-5 py-6 text-center">
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-cream-elevated text-accent">
          <UploadCloud className="h-5 w-5" />
        </div>
        <p className="mt-3 text-sm font-medium text-ink">
          Multi-PDF Packet Preview — {mode.title}
        </p>
        <p className="mt-1 text-xs text-ink-muted">
          Phase 1 preview uses local sample PDFs. Click below to append an
          additional sample schedule or toggle files in the batch.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={handleAddSamplePdf}
            className="font-mono text-[11px]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Sample Annex PDF
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={handleReset}
            className="font-mono text-[11px]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Queue
          </Button>
        </div>
      </div>

      {/* Document Queue List */}
      <div className="mt-5 space-y-2.5">
        {combinedDocs.map((doc) => {
          const isIncluded = !excludedIds[doc.id];
          return (
            <button
              key={doc.id}
              type="button"
              onClick={() => toggleDoc(doc.id)}
              className={cn(
                "flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors cursor-pointer",
                isIncluded
                  ? "border-border-warm bg-cream hover:border-border-strong"
                  : "border-border-warm/60 bg-cream/40 opacity-55"
              )}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
                    isIncluded
                      ? "border-accent/25 bg-accent-soft text-accent"
                      : "border-border-warm bg-cream-muted text-ink-subtle"
                  )}
                >
                  <FileText className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-mono text-xs font-medium text-ink">
                    {doc.filename}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-ink-subtle">
                    {doc.docType} · {doc.pages} pages · {doc.sizeLabel}
                  </p>
                </div>
              </div>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider",
                  isIncluded
                    ? "bg-sage-soft text-sage"
                    : "bg-cream-muted text-ink-subtle"
                )}
              >
                {isIncluded ? "Included" : "Skipped"}
              </span>
            </button>
          );
        })}
      </div>

      {saveError && <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">{saveError}</p>}

      {/* Action Footer */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-warm pt-4">
        <span className="font-mono text-xs text-ink-muted">
          {activeCount} of {combinedDocs.length} sample PDFs selected
        </span>
        <Button
          type="button"
          onClick={handleRunSimulatedAudit}
          disabled={activeCount === 0 || isScanning}
          className="font-mono text-xs uppercase tracking-wider"
        >
          {isScanning ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Running Sample Check...
            </>
          ) : scanComplete ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5" />
              Sample Report Updated
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" />
              Run Simulated Audit
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
