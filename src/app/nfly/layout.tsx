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
    absolute: "NFLY — Connecting possibilities",
    template: "%s — NFLY",
  },
  description:
    "NFLY engineers connections between physical objects, people, businesses and digital services using NFC technology, connected hardware and intelligent software. A GeeGee Co company.",
  openGraph: {
    type: "website",
    locale: "en_KE",
    siteName: "NFLY",
    title: "NFLY — Connecting possibilities",
    description:
      "A tap is just the beginning. NFC technology, connected hardware and intelligent software.",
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
