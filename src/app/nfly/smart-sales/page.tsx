import Link from "next/link";
import type { Metadata } from "next";
import NflyNav from "../nav";
import NflyFooter from "../footer";
import { IconArrowRight } from "../icons";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "Smart Sales — NFLY" },
  description:
    "Stop losing leads at events and meetings. Smart Sales NFC cards let your reps share contacts and capture prospects in one tap — then track every follow-up from a team dashboard.",
};

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const STEPS = [
  {
    num: "01",
    title: "Tap",
    desc: "Your rep holds out their card. The prospect taps it with their phone — no app to install, nothing to download.",
  },
  {
    num: "02",
    title: "Connect",
    desc: "The prospect sees the rep's full profile instantly — name, role, company, direct contact details.",
  },
  {
    num: "03",
    title: "Capture",
    desc: "They save the contact, start a WhatsApp thread or request a callback. Either way, you've got their details.",
  },
  {
    num: "04",
    title: "Follow up",
    desc: "The lead appears on your team dashboard in real time. No business cards to decipher later — just a clean list to work.",
  },
];

const FEATURES = [
  {
    title: "One card, always current",
    desc: "When a rep changes roles or numbers, update the profile once — no reprinting, no lost contacts, no outdated information in the field.",
  },
  {
    title: "Leads that don't get lost",
    desc: "Every prospect who interacts with the card is captured automatically. No manual data entry, no forgotten follow-ups.",
  },
  {
    title: "See how your team performs",
    desc: "Track taps, leads and conversions per rep. Spot who's connecting and who needs coaching — before the quarter ends.",
  },
  {
    title: "Works on every phone",
    desc: "iPhone, Android — if the phone was made in the last five years, it works. Your prospects don't need to do anything special.",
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
            <span className={styles.badge}>Available January 2027</span>
            <h1 className={styles.heroTitle}>Smart Sales</h1>
            <p className={styles.heroSub}>
              Your reps meet hundreds of prospects a month. How many
              of those contacts actually make it into your pipeline?
              Smart Sales makes sure none of them get lost.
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
            From handshake to pipeline in seconds.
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
              <p className={styles.label}>What your prospect sees</p>
              <h2 className={styles.sectionTitle}>
                A profile that makes you easy to reach.
              </h2>
              <p className={styles.sectionLead}>
                One tap and the prospect has everything they need —
                your rep&apos;s name, role, direct number and a one-touch
                button to call, save or message.
              </p>
              <p className={styles.sectionLead}>
                No searching for a lost business card. No misspelled
                email addresses. The connection is made before the
                conversation is over.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Features ---- */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <p className={styles.label}>Features</p>
          <h2 className={styles.sectionTitle}>Built for how sales teams actually work.</h2>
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
            Put your team ahead.
          </h2>
          <p className={styles.ctaLead}>
            Smart Sales is available from January 2027. Tell us about
            your sales team and we'll scope a pilot.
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
