"use client";

import { createBrowserClient } from "@supabase/ssr";
import { getSupabasePublicEnv } from "./env";

let client: ReturnType<typeof createBrowserClient> | undefined;

export function createClient() {
  if (!client) {
    const { url, key } = getSupabasePublicEnv();
    client = createBrowserClient(url, key);
  }
  return client;
}
