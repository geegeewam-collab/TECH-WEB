import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Setup required",
  robots: { index: false, follow: false },
};

export default function NotConfiguredPage() {
  return (
    <main style={{ minHeight: "60vh", display: "flex", alignItems: "center" }}>
      <div className="container" style={{ maxWidth: 560 }}>
        <span className="eyebrow">Setup required</span>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", margin: "1rem 0" }}>
          Supabase isn&apos;t connected yet
        </h1>
        <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>
          This area needs <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
          <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> set in your environment
          variables (locally in <code>.env.local</code>, and in Vercel under
          Project → Settings → Environment Variables). Once those are set and
          the app is redeployed, this page will take you where you meant to
          go.
        </p>
      </div>
    </main>
  );
}
