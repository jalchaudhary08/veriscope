import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import WorkspaceClient from "./WorkspaceClient";

export const dynamic = "force-dynamic";

type ProfileRow = { full_name: string | null };
type HistoryRow = {
  id: string;
  title: string;
  audit_type: string;
  status: string;
  summary: Record<string, unknown> | null;
  created_at: string;
};

export default async function WorkspacePage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;

  if (error || !userId) redirect("/login");

  const [{ data: profileData }, { data: historyData }] = await Promise.all([
    supabase.from("profiles").select("full_name").eq("id", userId).maybeSingle(),
    supabase
      .from("audit_runs")
      .select("id,title,audit_type,status,summary,created_at")
      .order("created_at", { ascending: false })
      .limit(10),
  ]);

  // Supabase's generated schema type currently narrows this select to never
  // with the pinned client version. Keep the runtime row shape explicit here.
  const profile = profileData as unknown as ProfileRow | null;
  const history = (historyData ?? []) as unknown as HistoryRow[];

  return (
    <WorkspaceClient
      email={typeof data.claims.email === "string" ? data.claims.email : ""}
      fullName={profile?.full_name ?? null}
      userId={userId}
      initialHistory={history}
    />
  );
}
