import Link from "next/link";
import type { Metadata } from "next";
import NflyNav from "../nav";
import NflyFooter from "../footer";
import {
  IconNfc,
  IconExperience,
  IconPlatform,
  IconIntegration,
  IconTap,
  IconDashboard,
  IconShield,
  IconWave,
  IconArrowRight,
} from "../icons";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "Solutions — NFLY" },
  description:
    "Capture more leads, serve guests faster, control access securely — NFLY builds NFC technology that works across your entire operation.",
};

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const CAPABILITIES = [
  {
    Icon: IconNfc,
    title: "Instant Customer Connections",
    body: "Put your brand in someone's hand and let them tap to connect — share contacts, open menus, trigger payments or verify identity, all without an app.",
  },
  {
    Icon: IconExperience,
    title: "Branded Digital Experiences",
    body: "Every tap opens a page designed around your business — a sales rep's profile, a hotel's room service menu, a product's story. Your brand, your content.",
  },
  {
    Icon: IconPlatform,
    title: "Real-Time Visibility",
    body: "See every interaction as it happens. Know which locations, products and team members are driving engagement — and where the gaps are.",
  },
  {
    Icon: IconIntegration,
    title: "Works With What You Have",
    body: "Plug NFC into your existing tools and environments. No rip-and-replace — we fit around your workflows, your POS, your access systems.",
  },
];

const INDUSTRIES = [
  {
    Icon: IconTap,
    name: "Retail & Commerce",
    brief: "Let shoppers tap a product for detailed information, verify authenticity or unlock a promotion — turning browsing into buying.",
  },
  {
    Icon: IconWave,
    name: "Hospitality",
    brief: "Guests tap to order room service, check local recommendations or leave a review — fewer front-desk queues, better guest scores.",
  },
  {
    Icon: IconDashboard,
    name: "Sales Teams",
    brief: "Every business card becomes a lead-capture tool. Reps share their details and collect the prospect's — automatically, in one tap.",
  },
  {
    Icon: IconShield,
    name: "Operations & Assets",
    brief: "Tag equipment and inventory so anyone can tap for the full service history, ownership record or maintenance schedule.",
  },
  {
    Icon: IconNfc,
    name: "Security & Access",
    brief: "Replace keycards and sign-in sheets with tap-to-enter credentials — faster throughput, cleaner audit trails, fewer lost badges.",
  },
];

const CORE_FEATURES = [
  { label: "Every device in one place", desc: "Manage cards, tags and plaques across locations from a single dashboard." },
  { label: "Tap goes where it should", desc: "Each tap routes to the right experience — by location, product, time or team member." },
  { label: "Measure what matters", desc: "Interaction data across every touchpoint, so you can see what's working and what's not." },
  { label: "Connect your tools", desc: "Open APIs let you wire NFC data into CRMs, analytics and the systems you already run." },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function SolutionsPage() {
  return (
    <>
      <NflyNav />

      {/* ---- Hero ---- */}
      <section className={styles.hero}>
        <p className={styles.eyebrow}>Solutions</p>
        <h1 className={styles.heroTitle}>
          What can a single tap<br />do for your business?
        </h1>
        <p className={styles.heroSub}>
          Capture leads. Serve guests. Control access. Move inventory.
          Accept payments. The technology behind it all is the same —
          how you use it is up to you.
        </p>
      </section>

      {/* ---- Capabilities ---- */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <p className={styles.label}>Capabilities</p>
          <h2 className={styles.sectionTitle}>Everything from tap to&nbsp;result.</h2>
          <div className={styles.capGrid}>
            {CAPABILITIES.map((c) => (
              <div key={c.title} className={styles.capCard}>
                <div className={styles.capIconWrap}>
                  <c.Icon size={36} />
                </div>
                <h3 className={styles.capTitle}>{c.title}</h3>
                <p className={styles.capBody}>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Industries ---- */}
      <section className={`${styles.section} ${styles.altBg}`}>
        <div className={styles.sectionInner}>
          <p className={styles.label}>Industries</p>
          <h2 className={styles.sectionTitle}>Built around how you actually work.</h2>
          <p className={styles.sectionLead}>
            Same technology, different outcomes. Each solution is shaped by
            the workflows and expectations of your industry — not ours.
          </p>
          <div className={styles.industryGrid}>
            {INDUSTRIES.map((ind) => (
              <div key={ind.name} className={styles.industryCard}>
                <div className={styles.industryIcon}>
                  <ind.Icon size={32} />
                </div>
                <h3 className={styles.industryName}>{ind.name}</h3>
                <p className={styles.industryBrief}>{ind.brief}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- NFLY Core band ---- */}
      <section className={styles.coreSection}>
        <div className={styles.sectionInner}>
          <p className={styles.coreLabel}>NFLY Core</p>
          <h2 className={styles.coreTitle}>One platform behind every experience.</h2>
          <p className={styles.coreLead}>
            Whether you run ten NFC cards or ten thousand connected
            touchpoints, the same system manages them all. Set it up
            once — scale as you grow.
          </p>
          <div className={styles.coreGrid}>
            {CORE_FEATURES.map((f) => (
              <div key={f.label} className={styles.coreFeature}>
                <span className={styles.coreFeatureLabel}>{f.label}</span>
                <span className={styles.coreFeatureDesc}>{f.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- CTA ---- */}
      <section className={styles.ctaSection}>
        <div className={styles.sectionInner}>
          <h2 className={styles.ctaTitle}>
            See it in action
          </h2>
          <p className={styles.ctaLead}>
            Smart Sales — NFC business cards that capture leads for your
            sales team. Available January 2027.
          </p>
          <Link href="/smart-sales" className={styles.btnPill}>
            Explore Smart Sales <IconArrowRight size={16} />
          </Link>
        </div>
      </section>

      <NflyFooter />
    </>
  );
}
