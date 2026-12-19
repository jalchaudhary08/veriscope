import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

function safeDestination(value: string | null) {
  if (!value) return "/workspace";
  if (value === "/reset-password" || value === "/workspace" || value.startsWith("/workspace/")) {
    return value;
  }
  return "/workspace";
}

function redirectTo(request: NextRequest, destination: string) {
  const response = NextResponse.redirect(new URL(destination, request.url), { status: 303 });
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const destination = safeDestination(request.nextUrl.searchParams.get("next"));
  const supabase = await createClient();

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return redirectTo(request, destination);

    // OAuth callbacks can be retried by browsers or revisited after a successful
    // exchange. A consumed code is not a failed login if the session cookie exists.
    const { data: { user } } = await supabase.auth.getUser();
    if (user) return redirectTo(request, destination);
  } else {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) return redirectTo(request, destination);
  }

  return redirectTo(request, "/login?error=callback");
}
