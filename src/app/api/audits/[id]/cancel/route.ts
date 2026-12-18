import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
const bucket = "veriscope-private-documents";

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const { id } = await params;
  const { data: audit, error } = await supabase
    .from("audit_runs")
    .select("id,status")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (error || !audit) {
    return NextResponse.json({ error: "Audit not found." }, { status: 404 });
  }
  const auditRecord = audit as unknown as { status: string };
  if (auditRecord.status !== "queued") {
    return NextResponse.json({ error: "Only an unprocessed upload can be cancelled." }, { status: 409 });
  }

  const { data: documents, error: documentsError } = await supabase
    .from("audit_documents")
    .select("storage_path")
    .eq("audit_id", id)
    .eq("user_id", user.id);

  if (documentsError) {
    return NextResponse.json({ error: "Could not load upload records." }, { status: 500 });
  }

  const paths = (documents ?? []).map((document) => document.storage_path).filter(Boolean);
  if (paths.length) {
    const { error: storageError } = await supabase.storage.from(bucket).remove(paths);
    if (storageError) {
      return NextResponse.json({ error: "Could not clean up the incomplete upload. Please retry." }, { status: 500 });
    }
  }

  const { data: deleted, error: deleteError } = await supabase
    .from("audit_runs")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id)
    .eq("status", "queued")
    .select("id")
    .maybeSingle();

  if (deleteError || !deleted) {
    return NextResponse.json({ error: "Upload changed state before cleanup; refresh the workspace." }, { status: 409 });
  }

  return NextResponse.json({ cancelled: true });
}
