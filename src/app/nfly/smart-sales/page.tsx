import Link from "next/link";
import type { Metadata } from "next";
import NflyNav from "../nav";
import NflyFooter from "../footer";
import { IconArrowRight } from "../icons";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "Smart Sales — NFLY" },
  description:
    "NFC-enabled business cards for field sales teams. One tap to share contacts, capture leads and measure performance.",
};

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const STEPS = [
  {
    num: "01",
    title: "Tap",
    desc: "A prospect taps the rep's NFC card with their phone. No app required.",
  },
  {
    num: "02",
    title: "Connect",
    desc: "The rep's profile opens instantly — contact details, social links, company info.",
  },
  {
    num: "03",
    title: "Capture",
    desc: "The prospect saves the contact, calls, WhatsApps or submits their number for a callback.",
  },
  {
    num: "04",
    title: "Measure",
    desc: "Every interaction is logged. Managers see taps, leads and conversion rates in real time.",
  },
];

const FEATURES = [
  {
    title: "One card per rep",
    desc: "Physical NFC-enabled cards branded to your company. No printing new cards when details change — the profile updates live.",
  },
  {
    title: "Lead capture",
    desc: "Prospects submit their number directly from the tap profile. Leads flow to the manager dashboard and your CRM.",
  },
  {
    title: "Team dashboard",
    desc: "Taps, leads and conversion rates per rep, per team. Identify top performers and optimise field strategy.",
  },
  {
    title: "Works everywhere",
    desc: "No app to download. Compatible with every modern smartphone — iPhone and Android — using built-in NFC.",
  },
];

/* ------------------------------------------------------------------ */
/*  Inline SVG visuals                                                 */
/* ------------------------------------------------------------------ */

function CardVisual() {
  return (
    <svg
      viewBox="0 0 400 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.cardSvg}
    >
      <defs>
        <linearGradient id="ssCardGrad1" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#0878D5" />
          <stop offset="1" stopColor="#08D4E5" />
        </linearGradient>
        <filter id="ssCardShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#031525" floodOpacity="0.15" />
        </filter>
      </defs>

      {/* Back card — tilted right */}
      <g transform="translate(200,160) rotate(8)" filter="url(#ssCardShadow)">
        <rect x="-145" y="-90" width="290" height="180" rx="16" fill="#fff" />
        {/* NFLY wordmark */}
        <text x="-110" y="-40" fontFamily="var(--nfly-font-display)" fontSize="22" fontWeight="700" fill="#031525">
          NFLY<tspan fill="#08D4E5">.</tspan>
        </text>
        {/* Subtitle */}
        <text x="-110" y="-18" fontFamily="var(--nfly-font-mono)" fontSize="8" fill="#64748B" letterSpacing="0.12em">
          SMART SALES
        </text>
        {/* Contact placeholder lines */}
        <rect x="-110" y="10" width="140" height="4" rx="2" fill="#031525" opacity="0.12" />
        <rect x="-110" y="22" width="100" height="4" rx="2" fill="#031525" opacity="0.08" />
        <rect x="-110" y="34" width="120" height="4" rx="2" fill="#031525" opacity="0.06" />
        {/* NFC wave icon — bottom right */}
        <circle cx="105" cy="55" r="10" stroke="#08D4E5" strokeWidth="1.5" opacity="0.5" fill="none" />
        <circle cx="105" cy="55" r="18" stroke="#08D4E5" strokeWidth="1" opacity="0.25" fill="none" />
        <circle cx="105" cy="55" r="26" stroke="#08D4E5" strokeWidth="0.7" opacity="0.12" fill="none" />
        {/* nfly.geegee.co.ke */}
        <text x="-110" y="68" fontFamily="var(--nfly-font-mono)" fontSize="8" fill="#64748B" opacity="0.6">
          nfly.geegee.co.ke
        </text>
      </g>

      {/* Front card — tilted left */}
      <g transform="translate(185,170) rotate(-6)" filter="url(#ssCardShadow)">
        <rect x="-145" y="-90" width="290" height="180" rx="16" fill="url(#ssCardGrad1)" />
        {/* NFLY wordmark — white */}
        <text x="-110" y="-40" fontFamily="var(--nfly-font-display)" fontSize="26" fontWeight="700" fill="#fff">
          NFLY<tspan fill="rgba(255,255,255,0.6)">.</tspan>
        </text>
        {/* Contact name placeholder */}
        <rect x="-110" y="-14" width="130" height="5" rx="2.5" fill="#fff" opacity="0.7" />
        <rect x="-110" y="0" width="90" height="4" rx="2" fill="#fff" opacity="0.4" />
        {/* Smart Sales badge */}
        <rect x="-110" y="30" width="90" height="24" rx="12" fill="rgba(255,255,255,0.18)" />
        <text x="-65" y="46" fontFamily="var(--nfly-font-mono)" fontSize="8" fill="#fff" textAnchor="middle" letterSpacing="0.12em">
          SMART SALES
        </text>
        {/* NFC wave icon — bottom right */}
        <circle cx="105" cy="50" r="10" stroke="#fff" strokeWidth="1.5" opacity="0.5" fill="none" />
        <circle cx="105" cy="50" r="18" stroke="#fff" strokeWidth="1" opacity="0.3" fill="none" />
        <circle cx="105" cy="50" r="26" stroke="#fff" strokeWidth="0.7" opacity="0.15" fill="none" />
        {/* Tap to connect */}
        <text x="-110" y="72" fontFamily="var(--nfly-font-mono)" fontSize="8" fill="#fff" opacity="0.5" letterSpacing="0.08em">
          TAP TO CONNECT
        </text>
      </g>
    </svg>
  );
}

function PhoneVisual() {
  return (
    <svg
      viewBox="0 0 200 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.phoneSvg}
    >
      {/* Phone body */}
      <rect x="10" y="10" width="180" height="340" rx="24" stroke="var(--nfly-navy)" strokeWidth="2" fill="#fff" />
      {/* Screen */}
      <rect x="20" y="50" width="160" height="260" rx="4" fill="var(--nfly-bg-alt)" />
      {/* Status bar */}
      <rect x="70" y="20" width="60" height="6" rx="3" fill="var(--nfly-navy)" opacity="0.15" />
      {/* Profile avatar circle */}
      <circle cx="100" cy="110" r="28" fill="var(--nfly-navy)" opacity="0.1" />
      <circle cx="100" cy="110" r="28" stroke="var(--nfly-cyan)" strokeWidth="1.5" />
      {/* Name line */}
      <rect x="60" y="150" width="80" height="6" rx="3" fill="var(--nfly-navy)" opacity="0.7" />
      {/* Title line */}
      <rect x="70" y="164" width="60" height="4" rx="2" fill="var(--nfly-text-muted)" opacity="0.4" />
      {/* Action buttons */}
      <rect x="34" y="190" width="56" height="30" rx="8" fill="var(--nfly-cyan)" opacity="0.15" stroke="var(--nfly-cyan)" strokeWidth="1" />
      <text x="62" y="210" fontFamily="var(--nfly-font-body)" fontSize="9" fill="var(--nfly-navy)" textAnchor="middle" fontWeight="600">Call</text>
      <rect x="110" y="190" width="56" height="30" rx="8" fill="var(--nfly-blue)" opacity="0.15" stroke="var(--nfly-blue)" strokeWidth="1" />
      <text x="138" y="210" fontFamily="var(--nfly-font-body)" fontSize="9" fill="var(--nfly-navy)" textAnchor="middle" fontWeight="600">Save</text>
      {/* WhatsApp row */}
      <rect x="34" y="232" width="132" height="30" rx="8" fill="#25D366" opacity="0.12" stroke="#25D366" strokeWidth="1" />
      <text x="100" y="252" fontFamily="var(--nfly-font-body)" fontSize="9" fill="#1a8d47" textAnchor="middle" fontWeight="600">WhatsApp</text>
      {/* Lead form row */}
      <rect x="34" y="274" width="132" height="30" rx="8" fill="var(--nfly-bg)" stroke="var(--nfly-card-border)" strokeWidth="1" />
      <text x="100" y="293" fontFamily="var(--nfly-font-body)" fontSize="8" fill="var(--nfly-text-muted)" textAnchor="middle">Request a callback</text>
      {/* Home indicator */}
      <rect x="75" y="324" width="50" height="4" rx="2" fill="var(--nfly-navy)" opacity="0.15" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function SmartSalesPage() {
  return (
    <>
      <NflyNav />

      {/* ---- Hero ---- */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <span className={styles.badge}>Launching January 2027</span>
            <h1 className={styles.heroTitle}>Smart Sales</h1>
            <p className={styles.heroSub}>
              NFC-enabled business cards for field sales teams. One tap
              to share contacts, capture leads and measure performance
              — no app required.
            </p>
            <div className={styles.heroActions}>
              <Link href="/c/DEMO" className={styles.btnPill}>
                Try the demo card <IconArrowRight size={16} />
              </Link>
              <Link href="/contact" className={styles.btnOutline}>
                Get in touch
              </Link>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <CardVisual />
          </div>
        </div>
      </section>

      {/* ---- How it works ---- */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <p className={styles.label}>How it works</p>
          <h2 className={styles.sectionTitle}>
            Four steps. Zero friction.
          </h2>
          <div className={styles.stepsGrid}>
            {STEPS.map((s) => (
              <div key={s.num} className={styles.step}>
                <span className={styles.stepNum}>{s.num}</span>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Tap experience visual ---- */}
      <section className={`${styles.section} ${styles.altBg}`}>
        <div className={styles.sectionInner}>
          <div className={styles.experienceGrid}>
            <div className={styles.experienceVisual}>
              <PhoneVisual />
            </div>
            <div className={styles.experienceText}>
              <p className={styles.label}>The tap experience</p>
              <h2 className={styles.sectionTitle}>
                Instant. Professional. Measurable.
              </h2>
              <p className={styles.sectionLead}>
                When a prospect taps a Smart Sales card, they see the
                rep&apos;s full profile — photo, role, company, contact
                details and action buttons — in under a second.
              </p>
              <p className={styles.sectionLead}>
                Every tap is logged. Every lead is captured. Every
                interaction feeds back into your team&apos;s dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Features ---- */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <p className={styles.label}>Features</p>
          <h2 className={styles.sectionTitle}>Built for teams.</h2>
          <div className={styles.featureGrid}>
            {FEATURES.map((f) => (
              <div key={f.title} className={styles.featureCard}>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- CTA ---- */}
      <section className={styles.ctaSection}>
        <div className={styles.sectionInner}>
          <h2 className={styles.ctaTitle}>
            Equip your sales team.
          </h2>
          <p className={styles.ctaLead}>
            Smart Sales launches in January 2027. Contact us to
            discuss pilot programs for your team.
          </p>
          <Link href="/contact" className={styles.btnPill}>
            Talk to us <IconArrowRight size={16} />
          </Link>
        </div>
      </section>

      <NflyFooter />
    </>
  );
}
