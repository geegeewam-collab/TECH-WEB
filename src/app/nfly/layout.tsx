import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./nfly.css";

export const metadata: Metadata = {
  title: {
    // `absolute` stops the root layout's "%s — Geegee Co" template from
    // being applied on top of this — NFLY is its own brand, not a page
    // of the main site.
    absolute: "NFLY — NFC technologies and solutions",
    template: "%s — NFLY",
  },
  description:
    "NFLY builds connected-technology products on NFC — starting with Smart Sales, the NFC business card for field sales teams. A GeeGee Co product.",
  openGraph: {
    type: "website",
    locale: "en_KE",
    siteName: "NFLY",
    title: "NFLY — NFC technologies and solutions",
    description:
      "Tap to connect. NFLY Smart Sales replaces paper business cards with one durable NFC card per salesperson — instant contact sharing and tap analytics.",
  },
  robots: { index: true, follow: true },
};

// NFLY gets its own layout, fonts and design system — it's a distinct
// product/brand under GeeGee Co, not a page of the main site. Served at
// nfly.geegee.co.ke via the hostname rewrite in proxy.ts.
export default function NflyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="nflyTheme">{children}</div>;
}
