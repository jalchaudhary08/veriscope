import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import WorkspaceClient from "./WorkspaceClient";

export const dynamic = "force-dynamic";

export default async function WorkspacePage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;

  if (error || !userId) redirect("/login");

  const [{ data: profile }, { data: history }] = await Promise.all([
    supabase.from("profiles").select("full_name").eq("id", userId).maybeSingle(),
    supabase
      .from("audit_runs")
      .select("id,title,audit_type,status,summary,created_at")
      .order("created_at", { ascending: false })
      .limit(10),
  ]);

  return (
    <WorkspaceClient
      email={typeof data.claims.email === "string" ? data.claims.email : ""}
      fullName={profile?.full_name ?? null}
      userId={userId}
      initialHistory={history ?? []}
    />
  );
}
