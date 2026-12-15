"use client";

import { createBrowserClient } from "@supabase/ssr";
import { getSupabasePublicEnv } from "./env";
import type { Database } from "@/types/database";

let client: ReturnType<typeof createBrowserClient> | undefined;

export function createClient() {
  if (!client) {
    const { url, key } = getSupabasePublicEnv();
    client = createBrowserClient<Database>(url, key);
  }
  return client;
}
