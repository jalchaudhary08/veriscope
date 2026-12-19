import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabasePublicEnv } from "@/lib/supabase/env";
import type { Database } from "@/types/database";

function safeDestination(value: string | null) {
  if (!value) return "/workspace";
  if (value === "/reset-password" || value === "/workspace" || value.startsWith("/workspace/")) {
    return value;
  }
  return "/workspace";
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const destination = safeDestination(request.nextUrl.searchParams.get("next"));
  const response = NextResponse.redirect(new URL(destination, request.url), { status: 303 });
  response.headers.set("Cache-Control", "no-store, max-age=0");

  const { url, key } = getSupabasePublicEnv();
  const supabase = createServerClient<Database>(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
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
    if (error) {
      // A repeated callback may contain an already-consumed code. Accept it only
      // when a valid authenticated user session can be read from the cookies.
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        const failed = NextResponse.redirect(new URL("/login?error=callback", request.url), { status: 303 });
        response.cookies.getAll().forEach((cookie) => failed.cookies.set(cookie));
        failed.headers.set("Cache-Control", "no-store, max-age=0");
        return failed;
      }
    }
    return response;
  }

  const { data: { user } } = await supabase.auth.getUser();
  if (user) return response;

  const failed = NextResponse.redirect(new URL("/login?error=callback", request.url), { status: 303 });
  response.cookies.getAll().forEach((cookie) => failed.cookies.set(cookie));
  failed.headers.set("Cache-Control", "no-store, max-age=0");
  return failed;
}
