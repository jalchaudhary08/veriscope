"use client";

import { createClient } from "@/lib/supabase/client";
import { AUDIT_MODES, type AuditModeId, type SampleDocument } from "@/data/sampleAudits";

export async function saveSampleAudit(
  userId: string,
  modeId: AuditModeId,
  documents: SampleDocument[]
) {
  const supabase = createClient();
  const mode = AUDIT_MODES[modeId];

  const result = {
    sample: true,
    mode: modeId,
    documents: documents.map((doc) => ({
      filename: doc.filename,
      pages: doc.pages,
      document_type: doc.docType,
    })),
    findings: mode.findings,
    checkpoints: mode.checkpoints,
  };

  const auditInsert = {
    user_id: userId,
    audit_type: modeId,
    title: `Sample ${mode.shortTitle} run`,
    source_filename: documents.map((doc) => doc.filename).join(", "),
    status: "completed",
    summary: {
      sample: true,
      total_documents: documents.length,
      verified_checks: mode.kpis.verifiedChecks,
      flagged_items: mode.kpis.flaggedItems,
      identified_variance: mode.kpis.identifiedVariance,
    },
    result,
    completed_at: new Date().toISOString(),
  };

  // The installed Supabase type package currently resolves these generated
  // table insert types to never. Keep the runtime payload explicit above and
  // narrow only at this SDK boundary; database constraints and RLS still apply.
  const { data: audit, error: auditError } = await supabase
    .from("audit_runs")
    .insert(auditInsert as never)
    .select("id")
    .single();

  if (auditError || !audit) {
    throw new Error("Your sample run could not be saved. Please try again.");
  }

  const findings = mode.findings.map((finding) => ({
    audit_id: audit.id,
    category: finding.category,
    severity:
      finding.status === "Discrepancy" ? "high" :
      finding.status === "Warning" ? "medium" : "info",
    title: finding.category,
    description: finding.summary,
    evidence: {
      sample: true,
      source_document: finding.document,
      page_reference: finding.pageRef,
      expected_value: finding.expectedValue,
      observed_value: finding.billedOrFoundValue,
      variance: finding.varianceAmount,
      status: finding.status,
    },
  }));

  if (findings.length) {
    const { error: findingsError } = await supabase
      .from("audit_findings")
      .insert(findings as never);

    if (findingsError) {
      await supabase.from("audit_runs").delete().eq("id", audit.id);
      throw new Error("The sample run was created, but its findings could not be saved. Please retry.");
    }
  }

  return audit.id as string;
}
