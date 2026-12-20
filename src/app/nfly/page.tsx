import Link from "next/link";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "NFLY — Connecting possibilities" },
  description:
    "NFLY builds connected-technology products on NFC. From smart business cards to connected spaces — we engineer what happens after the tap. A GeeGee Co company.",
};

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const CAPABILITIES = [
  {
    icon: "◈",
    title: "Connected Hardware",
    body: "Cards, tags, stickers, plaques — physical objects that start a digital interaction the moment they're touched.",
  },
  {
    icon: "◉",
    title: "Digital Experiences",
    body: "Profiles, product pages, guest portals — what people actually see and do after the tap.",
  },
  {
    icon: "⬡",
    title: "Connected Systems",
    body: "One core platform that registers every device, routes every tap, and reports every interaction.",
  },
  {
    icon: "△",
    title: "Technology Integration",
    body: "APIs, custom hardware, embedded NFC — we bring connected tech into the environments businesses already run.",
  },
];

const INDUSTRIES = [
  { name: "Retail & Commerce", brief: "Tap for product info, promotions, authenticity." },
  { name: "Hospitality", brief: "Room info, services, digital concierge." },
  { name: "Professional Services", brief: "Instant profiles, contact exchange, lead capture." },
  { name: "Asset Management", brief: "Equipment records, maintenance, workflow." },
  { name: "Access & Identity", brief: "Connected credentials and secure readers." },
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
            A tap is just the beginning. We engineer what happens after it —
            turning physical objects into connected experiences through NFC
            technology, intelligent software and one unified platform.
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
          We don&apos;t sell cards.<br />
          We engineer what happens <em>after the tap.</em>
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
            Every NFLY product is built from the same set of capabilities.
            That means anything we build tomorrow runs on what we built today.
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
              In development · Pilot from January 2027
            </p>
            <p className={styles.showcaseLead}>
              One durable NFC card per salesperson. A prospect taps it to
              see the rep&apos;s profile, save the contact, call, WhatsApp —
              or leave their own number to be called back.
            </p>
            <p className={styles.showcaseLead}>
              Sales managers see taps, leads and conversions per rep.
              No more printing hundreds of paper cards that run out
              mid-month.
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
            One technology. Completely different businesses.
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
            Smart Sales is what we&apos;re building first. The rest are designed
            for — available as custom builds on NFLY Core.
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
            One registry for every NFC device. One engine that decides what
            each tap does. One dashboard that measures every interaction.
            Build the foundation once — power everything from it.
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
            An engineering company,<br />not a card shop.
          </h2>
          <p className={styles.aboutBody}>
            NFLY is a GeeGee Co company, built in Nairobi. We start with
            real problems, build infrastructure that solves more than one of
            them, and ship products on top. NFC is where we begin —
            we&apos;ll add other proximity technologies as they earn their place.
          </p>
        </div>
      </section>

      {/* ---- Contact CTA ---- */}
      <section className={styles.ctaSection}>
        <div className={styles.sectionInner}>
          <h2 className={styles.ctaTitle}>
            Bring us a challenge<br />worth <em>connecting.</em>
          </h2>
          <a
            href="mailto:griffins@geegee.co.ke?subject=NFLY%20enquiry"
            className={styles.btnPill}
          >
            Start a conversation <span aria-hidden="true">→</span>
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
