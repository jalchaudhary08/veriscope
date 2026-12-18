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

  // Atomically reserve cancellation so processing cannot start while files are removed.
  const { data: claimed, error: claimError } = await supabase
    .from("audit_runs")
    .update({ status: "processing" } as never)
    .eq("id", id)
    .eq("user_id", user.id)
    .eq("status", "queued")
    .select("id")
    .maybeSingle();

  if (claimError || !claimed) {
    return NextResponse.json(
      { error: "Upload is not cancellable; it may already be processing or complete." },
      { status: 409 },
    );
  }

  const { data: documents, error: documentsError } = await supabase
    .from("audit_documents")
    .select("storage_path")
    .eq("audit_id", id)
    .eq("user_id", user.id);

  if (documentsError) {
    await supabase.from("audit_runs").update({ status: "queued" } as never).eq("id", id).eq("user_id", user.id);
    return NextResponse.json({ error: "Could not load upload records." }, { status: 500 });
  }

  const documentRows = (documents ?? []) as unknown as Array<{ storage_path: string }>;
  const paths = documentRows.map((document) => document.storage_path).filter(Boolean);
  if (paths.length) {
    const { error: storageError } = await supabase.storage.from(bucket).remove(paths);
    if (storageError) {
      await supabase.from("audit_runs").update({ status: "queued" } as never).eq("id", id).eq("user_id", user.id);
      return NextResponse.json({ error: "Could not clean up the incomplete upload. Please retry." }, { status: 500 });
    }
  }

  const { data: deleted, error: deleteError } = await supabase
    .from("audit_runs")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id)
    .eq("status", "processing")
    .select("id")
    .maybeSingle();

  if (deleteError || !deleted) {
    return NextResponse.json({ error: "Cleanup could not be finalized; refresh the workspace." }, { status: 500 });
  }

  return NextResponse.json({ cancelled: true });
}
