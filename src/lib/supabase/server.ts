import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Server-side Supabase client — use this in Server Components, Server
 * Actions and Route Handlers. Reads/writes auth cookies via Next's
 * cookies() store so sessions persist across requests.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Called from a Server Component — middleware handles the
            // actual session refresh, so this can be safely ignored.
          }
        },
      },
    },
  );
}

/**
 * Server-side client that reads public tables WITHOUT requiring a
 * logged-in session — use this for the marketing site's data fetches
 * (site_settings, projects, ventures, home_content) where RLS allows
 * anon SELECT. No cookie handling needed since there's no user session
 * to persist.
 */
export function createPublicClient() {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return [];
        },
        setAll() {
          // No-op — public reads don't need a session.
        },
      },
    },
  );
}
