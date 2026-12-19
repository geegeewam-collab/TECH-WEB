import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import TawkChat from "@/components/TawkChat";
import { Analytics } from "@vercel/analytics/next";
import { getSiteSettings } from "@/lib/content";

export default async function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const site = await getSiteSettings();

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav nav={site.nav} siteName={site.name} />
      <main id="main">{children}</main>
      <Footer site={site} />
      <TawkChat />
      <Analytics />
    </>
  );
}
