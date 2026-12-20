import Link from "next/link";
import type { Metadata } from "next";
import NflyNav from "./nav";
import NflyFooter from "./footer";
import { IconArrowRight } from "./icons";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "NFLY — Connecting possibilities" },
  description:
    "NFLY designs NFC-powered products and infrastructure — from intelligent business cards to connected commercial spaces. A GeeGee Co company, built in Nairobi.",
};

/* ------------------------------------------------------------------ */
/*  Hero visual: Phone showing tap profile + floating NFLY card        */
/* ------------------------------------------------------------------ */

function HeroVisual() {
  return (
    <svg
      viewBox="0 0 480 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.heroSvg}
    >
      <defs>
        <linearGradient id="hCardGrad" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#0878D5" />
          <stop offset="1" stopColor="#08D4E5" />
        </linearGradient>
        <filter id="hPhoneShadow" x="-15%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="12" stdDeviation="20" floodColor="#031525" floodOpacity="0.12" />
        </filter>
        <filter id="hCardShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="14" floodColor="#0878D5" floodOpacity="0.2" />
        </filter>
      </defs>

      {/* Concentric rings behind phone */}
      <circle cx="240" cy="250" r="160" stroke="#031525" strokeWidth="0.5" opacity="0.06" fill="none" />
      <circle cx="240" cy="250" r="220" stroke="#031525" strokeWidth="0.5" opacity="0.04" fill="none" />

      {/* Phone */}
      <g filter="url(#hPhoneShadow)">
        {/* Phone body */}
        <rect x="155" y="60" width="170" height="350" rx="28" fill="#fff" stroke="#031525" strokeWidth="1.5" />
        {/* Status bar notch */}
        <rect x="210" y="72" width="60" height="6" rx="3" fill="#031525" opacity="0.12" />
        {/* Screen area */}
        <rect x="167" y="100" width="146" height="280" rx="4" fill="#f4f8fb" />

        {/* Profile content on screen */}
        {/* Avatar */}
        <circle cx="240" cy="160" r="30" fill="#031525" opacity="0.06" />
        <circle cx="240" cy="160" r="30" stroke="#08D4E5" strokeWidth="1.5" fill="none" />
        {/* NFLY icon inside avatar */}
        <text x="240" y="167" fontFamily="var(--nfly-font-display)" fontSize="14" fontWeight="700" fill="#031525" textAnchor="middle" opacity="0.5">N</text>
        {/* Name */}
        <rect x="200" y="200" width="80" height="6" rx="3" fill="#031525" opacity="0.6" />
        {/* Title */}
        <rect x="210" y="214" width="60" height="4" rx="2" fill="#64748B" opacity="0.35" />
        {/* Call + Save buttons */}
        <rect x="182" y="240" width="52" height="28" rx="8" fill="#08D4E5" opacity="0.12" stroke="#08D4E5" strokeWidth="0.8" />
        <text x="208" y="258" fontFamily="var(--nfly-font-body)" fontSize="9" fill="#031525" textAnchor="middle" fontWeight="600">Call</text>
        <rect x="246" y="240" width="52" height="28" rx="8" fill="#0878D5" opacity="0.12" stroke="#0878D5" strokeWidth="0.8" />
        <text x="272" y="258" fontFamily="var(--nfly-font-body)" fontSize="9" fill="#031525" textAnchor="middle" fontWeight="600">Save</text>
        {/* WhatsApp button */}
        <rect x="182" y="278" width="116" height="28" rx="8" fill="#25D366" opacity="0.1" stroke="#25D366" strokeWidth="0.8" />
        <text x="240" y="296" fontFamily="var(--nfly-font-body)" fontSize="9" fill="#1a8d47" textAnchor="middle" fontWeight="600">WhatsApp</text>
        {/* Callback */}
        <rect x="182" y="316" width="116" height="28" rx="8" fill="#fff" stroke="#031525" strokeWidth="0.5" opacity="0.4" />
        <text x="240" y="334" fontFamily="var(--nfly-font-body)" fontSize="8" fill="#64748B" textAnchor="middle">Request a callback</text>
        {/* Home indicator */}
        <rect x="215" y="394" width="50" height="4" rx="2" fill="#031525" opacity="0.1" />
      </g>

      {/* Floating NFLY card — bottom right, tilted */}
      <g transform="translate(340,400) rotate(-12)" filter="url(#hCardShadow)">
        <rect x="-100" y="-62" width="200" height="124" rx="14" fill="url(#hCardGrad)" />
        {/* NFLY wordmark */}
        <text x="-72" y="-22" fontFamily="var(--nfly-font-display)" fontSize="20" fontWeight="700" fill="#fff">
          NFLY<tspan fill="rgba(255,255,255,0.5)">.</tspan>
        </text>
        {/* Contact lines */}
        <rect x="-72" y="-2" width="90" height="3.5" rx="1.75" fill="#fff" opacity="0.6" />
        <rect x="-72" y="8" width="60" height="3" rx="1.5" fill="#fff" opacity="0.3" />
        {/* Smart Sales badge */}
        <rect x="-72" y="24" width="68" height="18" rx="9" fill="rgba(255,255,255,0.18)" />
        <text x="-38" y="36" fontFamily="var(--nfly-font-mono)" fontSize="7" fill="#fff" textAnchor="middle" letterSpacing="0.1em">SMART SALES</text>
        {/* NFC waves */}
        <circle cx="70" cy="30" r="8" stroke="#fff" strokeWidth="1" opacity="0.4" fill="none" />
        <circle cx="70" cy="30" r="15" stroke="#fff" strokeWidth="0.7" opacity="0.2" fill="none" />
        <circle cx="70" cy="30" r="22" stroke="#fff" strokeWidth="0.5" opacity="0.1" fill="none" />
      </g>

      {/* Small floating white card — top left, tilted */}
      <g transform="translate(100,120) rotate(10)" filter="url(#hCardShadow)">
        <rect x="-60" y="-38" width="120" height="76" rx="10" fill="#fff" stroke="#031525" strokeWidth="0.5" opacity="0.9" />
        <text x="-38" y="-14" fontFamily="var(--nfly-font-display)" fontSize="12" fontWeight="700" fill="#031525">
          NFLY<tspan fill="#08D4E5">.</tspan>
        </text>
        <rect x="-38" y="-2" width="60" height="2.5" rx="1.25" fill="#031525" opacity="0.1" />
        <rect x="-38" y="6" width="40" height="2.5" rx="1.25" fill="#031525" opacity="0.06" />
        {/* NFC icon */}
        <circle cx="38" cy="16" r="6" stroke="#08D4E5" strokeWidth="0.8" opacity="0.4" fill="none" />
        <circle cx="38" cy="16" r="11" stroke="#08D4E5" strokeWidth="0.5" opacity="0.2" fill="none" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function NflyHomePage() {
  return (
    <>
      <NflyNav />

      {/* ---- Hero — Flash.co style ---- */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>
              Connecting<br />
              <em>possibilities.</em>
            </h1>
            <p className={styles.heroSub}>
              We design NFC-powered products and the infrastructure
              behind them — turning physical objects into connected
              experiences.
            </p>
            <div className={styles.heroActions}>
              <Link href="/solutions" className={styles.btnPill}>
                Explore solutions <IconArrowRight size={16} />
              </Link>
              <Link href="/smart-sales" className={styles.btnOutline}>
                Smart Sales
              </Link>
            </div>
          </div>

          <div className={styles.heroVisualWrap}>
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* ---- Manifesto strip ---- */}
      <section className={styles.manifesto}>
        <p className={styles.manifestoText}>
          Hardware is the handshake.<br />
          Software is <em>the relationship.</em>
        </p>
      </section>

      {/* ---- Quick capabilities ---- */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <p className={styles.label}>What we build</p>
          <h2 className={styles.sectionTitle}>
            NFC technologies &amp; solutions.
          </h2>
          <p className={styles.sectionLead}>
            Connected hardware, digital experiences and a unified
            platform that ties everything together — deployed across
            every industry that benefits from proximity technology.
          </p>
          <Link href="/solutions" className={styles.linkArrow}>
            See all solutions <IconArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* ---- Smart Sales teaser ---- */}
      <section className={styles.showcase}>
        <div className={styles.showcaseInner}>
          <div className={styles.showcaseText}>
            <p className={styles.label}>First Product</p>
            <h2 className={styles.showcaseTitle}>Smart Sales</h2>
            <span className={styles.showcaseStatus}>Launching January 2027</span>
            <p className={styles.showcaseLead}>
              NFC-enabled business cards for field sales teams. One tap to
              share contacts, capture leads and measure performance — no
              app required.
            </p>
            <Link href="/smart-sales" className={styles.btnPill}>
              Learn more <IconArrowRight size={16} />
            </Link>
          </div>
          <div className={styles.showcaseVisual}>
            <SmartSalesCards />
          </div>
        </div>
      </section>

      {/* ---- CTA ---- */}
      <section className={styles.ctaSection}>
        <div className={styles.sectionInner}>
          <h2 className={styles.ctaTitle}>
            Ready to build<br />something <em>connected?</em>
          </h2>
          <Link href="/contact" className={styles.btnPill}>
            Get in touch <IconArrowRight size={16} />
          </Link>
        </div>
      </section>

      <NflyFooter />
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Smart Sales cards SVG for showcase section                         */
/* ------------------------------------------------------------------ */

function SmartSalesCards() {
  return (
    <svg
      viewBox="0 0 360 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.showcaseSvg}
    >
      <defs>
        <linearGradient id="ssGrad" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#0878D5" />
          <stop offset="1" stopColor="#08D4E5" />
        </linearGradient>
        <filter id="ssShad" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#031525" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Back card — white, tilted right */}
      <g transform="translate(185,130) rotate(7)" filter="url(#ssShad)">
        <rect x="-130" y="-80" width="260" height="160" rx="14" fill="#fff" />
        <text x="-100" y="-38" fontFamily="var(--nfly-font-display)" fontSize="18" fontWeight="700" fill="#031525">NFLY<tspan fill="#08D4E5">.</tspan></text>
        <text x="-100" y="-18" fontFamily="var(--nfly-font-mono)" fontSize="7" fill="#64748B" letterSpacing="0.1em">SMART SALES</text>
        <rect x="-100" y="6" width="120" height="3.5" rx="1.75" fill="#031525" opacity="0.1" />
        <rect x="-100" y="16" width="80" height="3" rx="1.5" fill="#031525" opacity="0.06" />
        <circle cx="95" cy="45" r="8" stroke="#08D4E5" strokeWidth="1" opacity="0.4" fill="none" />
        <circle cx="95" cy="45" r="15" stroke="#08D4E5" strokeWidth="0.7" opacity="0.2" fill="none" />
        <text x="-100" y="55" fontFamily="var(--nfly-font-mono)" fontSize="7" fill="#64748B" opacity="0.5">nfly.geegee.co.ke</text>
      </g>

      {/* Front card — gradient, tilted left */}
      <g transform="translate(170,140) rotate(-5)" filter="url(#ssShad)">
        <rect x="-130" y="-80" width="260" height="160" rx="14" fill="url(#ssGrad)" />
        <text x="-100" y="-38" fontFamily="var(--nfly-font-display)" fontSize="20" fontWeight="700" fill="#fff">NFLY<tspan fill="rgba(255,255,255,0.5)">.</tspan></text>
        <rect x="-100" y="-14" width="110" height="4" rx="2" fill="#fff" opacity="0.6" />
        <rect x="-100" y="-2" width="70" height="3.5" rx="1.75" fill="#fff" opacity="0.3" />
        <rect x="-100" y="22" width="78" height="20" rx="10" fill="rgba(255,255,255,0.18)" />
        <text x="-61" y="36" fontFamily="var(--nfly-font-mono)" fontSize="7" fill="#fff" textAnchor="middle" letterSpacing="0.1em">SMART SALES</text>
        <circle cx="95" cy="40" r="8" stroke="#fff" strokeWidth="1" opacity="0.4" fill="none" />
        <circle cx="95" cy="40" r="15" stroke="#fff" strokeWidth="0.7" opacity="0.2" fill="none" />
        <circle cx="95" cy="40" r="22" stroke="#fff" strokeWidth="0.5" opacity="0.1" fill="none" />
        <text x="-100" y="60" fontFamily="var(--nfly-font-mono)" fontSize="7" fill="#fff" opacity="0.4" letterSpacing="0.08em">TAP TO CONNECT</text>
      </g>
    </svg>
  );
}
