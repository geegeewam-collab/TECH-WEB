"use client";

import { createBrowserClient } from "@supabase/ssr";

/**
 * Browser-side Supabase client — use this in client components
 * (forms, auth flows, anything running after hydration).
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
