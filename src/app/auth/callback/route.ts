import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabasePublicEnv } from "@/lib/supabase/env";
import type { Database } from "@/types/database";

function safeDestination(value: string | null) {
  if (!value) return "/workspace";
  if (value === "/reset-password" || value === "/workspace" || value.startsWith("/workspace/")) return value;
  return "/workspace";
}

function redirectTo(request: NextRequest, destination: string) {
  const response = NextResponse.redirect(new URL(destination, request.url), { status: 303 });
  response.headers.set("Cache-Control", "no-store, max-age=0");
  return response;
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const destination = safeDestination(request.nextUrl.searchParams.get("next"));
  const response = redirectTo(request, destination);
  const { url, key } = getSupabasePublicEnv();

  const supabase = createServerClient<Database>(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          request.cookies.set(name, value);
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return response;

    // Browsers can revisit an already-consumed callback URL. Treat that as
    // successful only when the existing cookie resolves to a real user.
    const { data: { user } } = await supabase.auth.getUser();
    if (user) return response;
  } else {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) return response;
  }

  response.headers.set("Location", new URL("/login?error=callback", request.url).toString());
  return response;
}
