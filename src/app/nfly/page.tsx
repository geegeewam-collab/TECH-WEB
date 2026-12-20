import Link from "next/link";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  // Page-level `absolute` stops the root layout's "%s — Geegee Co" template
  // from being appended to NFLY's own title.
  title: { absolute: "NFLY — Connecting possibilities" },
  description:
    "NFLY engineers connections between physical objects, people, businesses and digital services using NFC technology, connected hardware and intelligent software. A GeeGee Co company.",
};

const NAV = [
  { href: "#technology", label: "Technology" },
  { href: "#solutions", label: "Solutions" },
  { href: "#products", label: "Products" },
  { href: "#platform", label: "Platform" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const CAPABILITIES = [
  {
    n: "01",
    title: "Connected Hardware",
    lead: "Physical technology that starts a digital interaction.",
    items: ["NFC cards and business cards", "NFC tags and stickers", "Smart stands and plaques", "Custom connected devices"],
  },
  {
    n: "02",
    title: "Digital Experiences",
    lead: "What happens when someone interacts with a connected object.",
    items: ["Digital identities", "Product information", "Customer experiences", "Profiles and portals"],
  },
  {
    n: "03",
    title: "Connected Systems",
    lead: "Software that manages devices, interactions and workflows.",
    items: ["NFLY Core", "Device management", "Analytics and reporting", "Business automation"],
  },
  {
    n: "04",
    title: "Technology Integration",
    lead: "Bringing NFC into the environments businesses already run.",
    items: ["Custom integrations", "Hardware prototyping", "API development", "Connected infrastructure"],
  },
];

const SOLUTIONS = [
  {
    title: "Retail & Commerce",
    body: "A customer taps a product and sees product information, promotions, authenticity details or a way to buy.",
  },
  {
    title: "Hospitality & Tourism",
    body: "A guest taps a room plaque for room information, services, activities and a digital concierge.",
  },
  {
    title: "Business & Professional Services",
    body: "A prospect taps a representative's card to see their profile, save their contact and send an enquiry.",
  },
  {
    title: "Industry & Asset Management",
    body: "A technician taps an asset tag for equipment records, maintenance history and the next workflow step.",
  },
  {
    title: "Access & Identification",
    body: "Connected credentials for identification and access, using secure NFC hardware and trusted readers.",
  },
];

export default function NflyLandingPage() {
  return (
    <>
      <header className={styles.header}>
        <Link href="/" className={styles.wordmark}>
          NFLY<span>.</span>
        </Link>
        <nav className={styles.nav} aria-label="NFLY">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className={styles.navLink}>
              {n.label}
            </a>
          ))}
        </nav>
      </header>

      {/* Vision */}
      <section className={styles.hero}>
        <div className={styles.tapRings} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p className={styles.kicker}>NFC technology · Connected systems · Digital experiences</p>
        <h1 className={styles.heroTitle}>Connecting possibilities.</h1>
        <p className={styles.heroLine}>A tap is just the beginning.</p>
        <p className={styles.heroSub}>
          We engineer connections between physical objects, people, businesses
          and digital services. Through NFC technology, connected hardware and
          intelligent software, we turn everyday interactions into meaningful
          experiences.
        </p>
        <div className={styles.heroActions}>
          <a href="#solutions" className={styles.btnPrimary}>
            See what a tap can do
          </a>
          <Link href="/c/DEMO" className={styles.btnGhost}>
            Try a live tap →
          </Link>
        </div>
      </section>

      {/* Technology */}
      <section id="technology" className={styles.section}>
        <p className={styles.sectionLabel}>Technology</p>
        <h2 className={styles.sectionTitle}>
          We don&apos;t sell cards. We engineer what happens after the tap.
        </h2>
        <p className={styles.sectionLead}>
          NFC lets a phone and a physical object recognise each other in a
          touch — no app, no pairing. NFLY is built around four capabilities
          that turn that moment into something useful.
        </p>
        <div className={styles.grid4}>
          {CAPABILITIES.map((c) => (
            <div key={c.n} className={styles.card}>
              <span className={styles.stepNum}>{c.n}</span>
              <h3 className={styles.cardTitle}>{c.title}</h3>
              <p className={styles.cardBody}>{c.lead}</p>
              <ul className={styles.list}>
                {c.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" className={styles.section}>
        <p className={styles.sectionLabel}>Solutions</p>
        <h2 className={styles.sectionTitle}>
          One technology. Completely different businesses.
        </h2>
        <div className={styles.grid3}>
          {SOLUTIONS.map((s) => (
            <div key={s.title} className={styles.card}>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.cardBody}>{s.body}</p>
            </div>
          ))}
        </div>
        <p className={styles.footnote}>
          These are the situations NFLY is built for. Which of them are
          available today, in prototype, or custom-built is listed honestly
          under Products.
        </p>
      </section>

      {/* Products */}
      <section id="products" className={styles.section}>
        <p className={styles.sectionLabel}>Products</p>
        <h2 className={styles.sectionTitle}>What NFLY is actually building.</h2>
        <div className={styles.productRow}>
          <div className={styles.productMain}>
            <span className={`${styles.status} ${styles.statusBuilding}`}>
              In development · pilot from January 2027
            </span>
            <h3 className={styles.productName}>NFLY Smart Sales</h3>
            <p className={styles.cardBody}>
              One durable NFC card per salesperson. A prospect taps to save the
              contact, call, message on WhatsApp or leave their number — and
              sales managers see taps and leads per rep. Built for field teams
              that print and lose paper cards by the hundred.
            </p>
            <div className={styles.heroActions}>
              <Link href="/c/DEMO" className={styles.btnGhost}>
                Try the live demo card →
              </Link>
            </div>
          </div>
          <div className={styles.productList}>
            <div className={styles.productItem}>
              <span className={`${styles.status} ${styles.statusCustom}`}>Custom build</span>
              <strong>Connected experiences</strong>
              <span className={styles.cardBody}>
                Hospitality, retail and asset solutions designed with a partner
                on NFLY Core.
              </span>
            </div>
            <div className={styles.productItem}>
              <span className={`${styles.status} ${styles.statusExplore}`}>Exploring</span>
              <strong>Access &amp; payments</strong>
              <span className={styles.cardBody}>
                Needs secure NFC hardware and trusted readers. Not offered yet.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Platform */}
      <section id="platform" className={styles.section}>
        <p className={styles.sectionLabel}>Platform</p>
        <h2 className={styles.sectionTitle}>NFLY Core. Build the foundation once.</h2>
        <p className={styles.sectionLead}>
          Every NFLY card, tag and device is registered in one place. NFLY Core
          decides what each one does, connects it to the right experience, and
          measures every interaction.
        </p>
        <div className={styles.coreDiagram}>
          <div className={styles.coreCol}>
            <span className={styles.coreColLabel}>Physical</span>
            <span>Card</span>
            <span>Tag</span>
            <span>Device</span>
          </div>
          <div className={styles.coreMid}>
            <span className={styles.coreMidTitle}>NFLY CORE</span>
            <span className={styles.coreMidLine}>
              Connect · Identify · Route · Integrate · Measure
            </span>
          </div>
          <div className={styles.coreCol}>
            <span className={styles.coreColLabel}>Experiences</span>
            <span>Sales &amp; leads</span>
            <span>Customer experiences</span>
            <span>Asset management</span>
            <span>Digital identity</span>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className={styles.section}>
        <p className={styles.sectionLabel}>About</p>
        <h2 className={styles.sectionTitle}>An engineering company, not a card shop.</h2>
        <p className={styles.sectionLead}>
          NFLY is a GeeGee Co company, built in Nairobi. We start with a real
          problem, build the infrastructure once, and use it to power more than
          one product. NFC is where we begin; we&apos;ll add other proximity and
          connected-device technologies as they earn their place.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className={styles.ctaBand}>
        <p className={styles.ctaLine}>Bring us a challenge worth connecting.</p>
        <a
          href="mailto:griffins@geegee.co.ke?subject=NFLY%20enquiry"
          className={styles.btnPrimary}
        >
          Start a conversation
        </a>
      </section>

      <footer className={styles.footer}>
        <span>NFLY. Connecting possibilities. · A GeeGee Co company</span>
        <a href="https://geegee.co.ke">geegee.co.ke</a>
      </footer>
    </>
  );
}
