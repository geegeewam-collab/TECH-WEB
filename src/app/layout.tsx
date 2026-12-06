import type { Metadata } from "next";
// Self-hosted fonts (Fontsource). Body is a Hanken Grotesk stand-in —
// TODO: swap to General Sans (Fontshare) woff2 when available.
import "@fontsource-variable/fraunces";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/geist-mono";
import { site } from "@/content/site";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import TawkChat from "@/components/TawkChat";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://geegee.co.ke"),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description:
    "A Nairobi product company. We solve problems and ship digital products — some for clients, some we own and operate ourselves.",
  openGraph: {
    type: "website",
    locale: "en_KE",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description:
      "A Nairobi product company. We solve problems and ship digital products — some for clients, some we own.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <TawkChat />
      </body>
    </html>
  );
}
