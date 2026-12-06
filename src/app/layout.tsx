import type { Metadata } from "next";
// Self-hosted fonts (Fontsource). Body is a Hanken Grotesk stand-in —
// TODO: swap to General Sans (Fontshare) woff2 when available.
import "@fontsource-variable/fraunces";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/geist-mono";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import TawkChat from "@/components/TawkChat";
import { getSiteSettings } from "@/lib/content";
import "./globals.css";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  return {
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
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const site = await getSiteSettings();

  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Nav nav={site.nav} siteName={site.name} />
        <main id="main">{children}</main>
        <Footer site={site} />
        <TawkChat />
      </body>
    </html>
  );
}
