import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

// Hosts that should be served from the /nfly route segment instead of
// the main marketing site. NFLY is a distinct product/brand living in
// the same codebase and Vercel project — this is the only thing that
// tells requests apart. Add the production host once DNS/the Vercel
// domain is set up; the *.vercel.app previews are included so the
// product can be previewed before the domain is live.
const NFLY_HOSTS = [
  "nfly.geegee.co.ke",
  "nfly.gg.co.ke", // kept in case this short domain gets used instead
];

function isNflyHost(host: string) {
  const bare = host.split(":")[0];
  return (
    NFLY_HOSTS.includes(bare) || bare.startsWith("nfly-") /* preview deploys */
  );
}

export async function proxy(request: NextRequest) {
  const host = request.headers.get("host") ?? "";

  if (isNflyHost(host) && !request.nextUrl.pathname.startsWith("/nfly")) {
    const url = request.nextUrl.clone();
    url.pathname = `/nfly${request.nextUrl.pathname === "/" ? "" : request.nextUrl.pathname}`;
    return NextResponse.rewrite(url);
  }

  return await updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Run on everything except static assets, so the auth session
     * cookie stays fresh across the whole app — but only /admin and
     * /portal are actually redirected when signed out (see
     * lib/supabase/middleware.ts).
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
