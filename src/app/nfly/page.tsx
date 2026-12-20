import Link from "next/link";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "NFLY — Connecting possibilities" },
  description:
    "NFLY designs NFC-powered products and infrastructure — from intelligent business cards to connected commercial spaces. A GeeGee Co company, built in Nairobi.",
};

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const CAPABILITIES = [
  {
    icon: "◈",
    title: "Connected Hardware",
    body: "Cards, tags, stickers and plaques — purpose-built hardware that initiates a digital interaction on contact.",
  },
  {
    icon: "◉",
    title: "Digital Experiences",
    body: "Profiles, product pages and guest portals — the interfaces people see and interact with after every tap.",
  },
  {
    icon: "⬡",
    title: "Connected Systems",
    body: "A unified platform that registers every device, routes every tap and surfaces real-time interaction data.",
  },
  {
    icon: "△",
    title: "Technology Integration",
    body: "APIs, custom hardware and embedded NFC modules — deployed into the environments businesses already operate.",
  },
];

const INDUSTRIES = [
  { name: "Retail & Commerce", brief: "Product information, promotions and authenticity verification." },
  { name: "Hospitality", brief: "Guest services, room controls and digital concierge." },
  { name: "Professional Services", brief: "Contact exchange, lead capture and rep analytics." },
  { name: "Asset Management", brief: "Equipment records, maintenance logs and workflow automation." },
  { name: "Access & Identity", brief: "Connected credentials, secure entry and visitor management." },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function NflyLandingPage() {
  return (
    <>
      {/* ---- Header ---- */}
      <header className={styles.header}>
        <Link href="/" className={styles.wordmark}>
          NFLY<span className={styles.dot}>.</span>
        </Link>
        <span className={styles.parentLink}>
          A <a href="https://geegee.co.ke">GeeGee Co</a> company
        </span>
      </header>

      {/* ---- Hero — full viewport ---- */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroRings} aria-hidden="true">
          <span /><span /><span />
        </div>

        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>NFC Technologies & Solutions</p>
          <h1 className={styles.heroTitle}>
            Connecting<br />
            <em>possibilities.</em>
          </h1>
          <p className={styles.heroSub}>
            We design NFC-powered products and the infrastructure behind
            them — turning physical objects into connected experiences
            through intelligent software and one unified platform.
          </p>
          <div className={styles.heroActions}>
            <a href="#what-we-build" className={styles.btnPill}>
              What we build <span aria-hidden="true">→</span>
            </a>
            <Link href="/c/DEMO" className={styles.btnOutline}>
              Try a live tap
            </Link>
          </div>
        </div>

        <div className={styles.scrollCue} aria-hidden="true">
          <span className={styles.scrollText}>Scroll</span>
          <span className={styles.scrollLine} />
        </div>
      </section>

      {/* ---- Manifesto strip ---- */}
      <section className={styles.manifesto}>
        <p className={styles.manifestoText}>
          Hardware is the handshake.<br />
          Software is <em>the relationship.</em>
        </p>
      </section>

      {/* ---- Capabilities ---- */}
      <section id="what-we-build" className={styles.section}>
        <div className={styles.sectionInner}>
          <p className={styles.label}>Technology</p>
          <h2 className={styles.sectionTitle}>
            Four layers, one platform.
          </h2>
          <p className={styles.sectionLead}>
            Every product shares the same underlying architecture.
            What we ship next runs on the infrastructure we&apos;ve already built.
          </p>
          <div className={styles.capGrid}>
            {CAPABILITIES.map((c) => (
              <div key={c.title} className={styles.capCard}>
                <span className={styles.capIcon}>{c.icon}</span>
                <h3 className={styles.capTitle}>{c.title}</h3>
                <p className={styles.capBody}>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Smart Sales showcase ---- */}
      <section className={styles.showcase}>
        <div className={styles.showcaseInner}>
          <div className={styles.showcaseText}>
            <p className={styles.label}>First Product</p>
            <h2 className={styles.showcaseTitle}>
              Smart Sales
            </h2>
            <p className={styles.showcaseStatus}>
              Launching January 2027
            </p>
            <p className={styles.showcaseLead}>
              A single NFC-enabled card per sales representative. Prospects
              tap to view the rep&apos;s profile, save contact details, call
              or WhatsApp directly — or submit their number for a callback.
            </p>
            <p className={styles.showcaseLead}>
              Managers get a real-time dashboard: taps, leads and
              conversion rates per rep, per team.
            </p>
            <Link href="/c/DEMO" className={styles.btnPill}>
              Try the demo card <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className={styles.showcaseVisual}>
            <div className={styles.tapDemo}>
              <div className={styles.tapPhone}>
                <span className={styles.tapPhoneScreen}>
                  <span className={styles.tapLabel}>Tap.</span>
                  <span className={styles.tapSublabel}>Save. Call. Connect.</span>
                </span>
              </div>
              <div className={styles.tapCard}>
                <span>NFLY</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Industries ---- */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <p className={styles.label}>Solutions</p>
          <h2 className={styles.sectionTitle}>
            One platform. Every industry.
          </h2>
          <div className={styles.industryGrid}>
            {INDUSTRIES.map((ind) => (
              <div key={ind.name} className={styles.industryItem}>
                <h3 className={styles.industryName}>{ind.name}</h3>
                <p className={styles.industryBrief}>{ind.brief}</p>
              </div>
            ))}
          </div>
          <p className={styles.industryNote}>
            Smart Sales is our first product. Additional solutions are
            available as custom deployments on NFLY Core.
          </p>
        </div>
      </section>

      {/* ---- NFLY Core ---- */}
      <section className={styles.coreSection}>
        <div className={styles.sectionInner}>
          <p className={styles.label}>Platform</p>
          <h2 className={styles.sectionTitle}>
            NFLY Core
          </h2>
          <p className={styles.sectionLead}>
            A single registry for every NFC device. One routing engine that
            determines what each tap does. One analytics layer that measures
            every interaction across every product.
          </p>
          <div className={styles.coreDiagram}>
            <div className={styles.coreBlock}>
              <span className={styles.coreBlockLabel}>Physical</span>
              <span>Cards</span>
              <span>Tags</span>
              <span>Devices</span>
            </div>
            <div className={styles.coreCenter}>
              <span className={styles.coreCenterTitle}>NFLY CORE</span>
              <span className={styles.coreCenterSub}>
                Register · Route · Connect · Measure
              </span>
            </div>
            <div className={styles.coreBlock}>
              <span className={styles.coreBlockLabel}>Experiences</span>
              <span>Sales & leads</span>
              <span>Guest services</span>
              <span>Asset tracking</span>
              <span>Digital identity</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---- About ---- */}
      <section className={styles.aboutSection}>
        <div className={styles.sectionInner}>
          <h2 className={styles.aboutTitle}>
            Built in Nairobi.<br />Engineered for scale.
          </h2>
          <p className={styles.aboutBody}>
            NFLY is a GeeGee Co company. We build infrastructure first,
            then ship products on top of it — each one strengthening the
            platform beneath. NFC is our foundation. Additional proximity
            technologies will follow as the market demands them.
          </p>
        </div>
      </section>

      {/* ---- Contact CTA ---- */}
      <section className={styles.ctaSection}>
        <div className={styles.sectionInner}>
          <h2 className={styles.ctaTitle}>
            Ready to build<br />something <em>connected?</em>
          </h2>
          <a
            href="mailto:griffins@geegee.co.ke?subject=NFLY%20enquiry"
            className={styles.btnPill}
          >
            Get in touch <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* ---- Footer ---- */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span className={styles.footerBrand}>
            NFLY<span className={styles.dot}>.</span> Connecting possibilities.
          </span>
          <span className={styles.footerLinks}>
            <a href="https://geegee.co.ke">A GeeGee Co company</a>
            <span className={styles.footerSep}>·</span>
            <span>© {new Date().getFullYear()}</span>
          </span>
        </div>
      </footer>
    </>
  );
}
