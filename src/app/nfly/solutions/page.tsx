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
    "From chip to dashboard — NFLY designs, builds and manages the full NFC stack. Hardware, software and infrastructure for connected experiences.",
};

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const CAPABILITIES = [
  {
    Icon: IconNfc,
    title: "Connected Hardware",
    body: "Cards, tags, stickers and plaques — purpose-built hardware that initiates a digital interaction on contact.",
  },
  {
    Icon: IconExperience,
    title: "Digital Experiences",
    body: "Profiles, product pages and guest portals — the interfaces people see and interact with after every tap.",
  },
  {
    Icon: IconPlatform,
    title: "Connected Systems",
    body: "A unified platform that registers every device, routes every tap and surfaces real-time interaction data.",
  },
  {
    Icon: IconIntegration,
    title: "Technology Integration",
    body: "APIs, custom hardware and embedded NFC modules — deployed into the environments businesses already operate.",
  },
];

const INDUSTRIES = [
  {
    Icon: IconTap,
    name: "Retail & Commerce",
    brief: "Product information, promotions and authenticity verification at the point of sale.",
  },
  {
    Icon: IconWave,
    name: "Hospitality",
    brief: "Guest services, room controls and digital concierge — activated by a single tap.",
  },
  {
    Icon: IconDashboard,
    name: "Professional Services",
    brief: "Contact exchange, lead capture and rep analytics for field teams.",
  },
  {
    Icon: IconShield,
    name: "Asset Management",
    brief: "Equipment records, maintenance logs and workflow automation tied to physical items.",
  },
  {
    Icon: IconNfc,
    name: "Access & Identity",
    brief: "Connected credentials, secure entry and visitor management systems.",
  },
];

const CORE_FEATURES = [
  { label: "Device Registry", desc: "One inventory for every NFC-enabled object." },
  { label: "Tap Routing", desc: "Rules that determine what each tap does, in real time." },
  { label: "Analytics", desc: "Interactions measured across every product and location." },
  { label: "API Layer", desc: "Programmatic access for custom integrations." },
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
          Hardware, software<br />and everything between.
        </h1>
        <p className={styles.heroSub}>
          From the chip in the card to the dashboard on your screen —
          we design, build and manage the full stack.
        </p>
      </section>

      {/* ---- Capabilities ---- */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <p className={styles.label}>Technology</p>
          <h2 className={styles.sectionTitle}>What we build</h2>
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
          <p className={styles.label}>Where it works</p>
          <h2 className={styles.sectionTitle}>Built for how industries actually operate.</h2>
          <p className={styles.sectionLead}>
            Each deployment is configured around the workflows, compliance
            and customer journeys that define the space.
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
          <p className={styles.coreLabel}>Platform</p>
          <h2 className={styles.coreTitle}>NFLY Core</h2>
          <p className={styles.coreLead}>
            A single registry for every NFC device. One routing engine.
            One analytics layer. Every product runs on Core.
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
            Smart Sales
          </h2>
          <p className={styles.ctaLead}>
            NFC business cards built for field sales teams.
            Launching January 2027.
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
