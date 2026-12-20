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
/*  Hero visual: NFC tap point radiating into multiple use cases       */
/* ------------------------------------------------------------------ */

function HeroVisual() {
  return (
    <svg
      viewBox="0 0 480 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.heroSvg}
    >
      <defs>
        <linearGradient id="hGrad" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#0878D5" />
          <stop offset="1" stopColor="#08D4E5" />
        </linearGradient>
        <filter id="hGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <filter id="hShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor="#031525" floodOpacity="0.1" />
        </filter>
      </defs>

      {/* Concentric pulse rings from centre */}
      <circle cx="240" cy="240" r="60" stroke="#08D4E5" strokeWidth="1" opacity="0.15" fill="none" />
      <circle cx="240" cy="240" r="110" stroke="#08D4E5" strokeWidth="0.7" opacity="0.1" fill="none" />
      <circle cx="240" cy="240" r="165" stroke="#0878D5" strokeWidth="0.5" opacity="0.07" fill="none" />
      <circle cx="240" cy="240" r="220" stroke="#0878D5" strokeWidth="0.4" opacity="0.04" fill="none" />

      {/* Centre glow */}
      <circle cx="240" cy="240" r="38" fill="url(#hGrad)" opacity="0.12" filter="url(#hGlow)" />

      {/* Centre NFC tap circle */}
      <circle cx="240" cy="240" r="38" fill="#fff" stroke="url(#hGrad)" strokeWidth="2" />
      {/* NFC wave icon */}
      <path d="M232 248 a12 12 0 0 1 0 -16" stroke="#0878D5" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M228 252 a20 20 0 0 1 0 -24" stroke="#08D4E5" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M224 256 a28 28 0 0 1 0 -32" stroke="#08D4E5" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.6" />
      <circle cx="240" cy="240" r="4" fill="url(#hGrad)" />
      <text x="240" y="234" fontFamily="var(--nfly-font-mono)" fontSize="6" fill="#64748B" textAnchor="middle" letterSpacing="0.12em">TAP</text>

      {/* ---- Floating use-case nodes ---- */}

      {/* Top-left: Business card */}
      <g transform="translate(100,100)" filter="url(#hShadow)">
        <rect x="-44" y="-28" width="88" height="56" rx="10" fill="#fff" />
        <text x="-28" y="-8" fontFamily="var(--nfly-font-display)" fontSize="9" fontWeight="700" fill="#031525">NFLY<tspan fill="#08D4E5">.</tspan></text>
        <rect x="-28" y="2" width="44" height="2.5" rx="1.25" fill="#031525" opacity="0.12" />
        <rect x="-28" y="10" width="30" height="2" rx="1" fill="#031525" opacity="0.06" />
        <circle cx="28" cy="12" r="5" stroke="#08D4E5" strokeWidth="0.7" fill="none" opacity="0.4" />
      </g>
      {/* Connector line */}
      <line x1="144" y1="128" x2="210" y2="210" stroke="#08D4E5" strokeWidth="0.6" opacity="0.2" strokeDasharray="3 3" />

      {/* Top-right: Dashboard screen */}
      <g transform="translate(380,105)" filter="url(#hShadow)">
        <rect x="-42" y="-30" width="84" height="60" rx="8" fill="#fff" />
        <rect x="-34" y="-22" width="68" height="4" rx="2" fill="#031525" opacity="0.06" />
        {/* Mini bar chart */}
        <rect x="-28" y="6" width="8" height="18" rx="2" fill="#08D4E5" opacity="0.3" />
        <rect x="-16" y="-2" width="8" height="26" rx="2" fill="#0878D5" opacity="0.4" />
        <rect x="-4" y="2" width="8" height="22" rx="2" fill="#08D4E5" opacity="0.5" />
        <rect x="8" y="-6" width="8" height="30" rx="2" fill="url(#hGrad)" opacity="0.6" />
        <rect x="20" y="0" width="8" height="24" rx="2" fill="#08D4E5" opacity="0.35" />
      </g>
      <line x1="338" y1="135" x2="275" y2="215" stroke="#0878D5" strokeWidth="0.6" opacity="0.2" strokeDasharray="3 3" />

      {/* Bottom-left: Access / door */}
      <g transform="translate(90,370)" filter="url(#hShadow)">
        <rect x="-32" y="-32" width="64" height="64" rx="14" fill="#fff" />
        {/* Lock icon */}
        <rect x="-10" y="-2" width="20" height="16" rx="3" fill="#031525" opacity="0.08" stroke="#0878D5" strokeWidth="1" />
        <path d="M-4 -2 v-6 a8 8 0 0 1 8 -8 v0 a8 8 0 0 1 8 8 v6" stroke="#0878D5" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <circle cx="0" cy="8" r="2" fill="#0878D5" />
      </g>
      <line x1="122" y1="348" x2="210" y2="270" stroke="#08D4E5" strokeWidth="0.6" opacity="0.2" strokeDasharray="3 3" />

      {/* Bottom-right: Payment / POS */}
      <g transform="translate(385,365)" filter="url(#hShadow)">
        <rect x="-32" y="-32" width="64" height="64" rx="14" fill="#fff" />
        {/* Payment symbol */}
        <text x="0" y="6" fontFamily="var(--nfly-font-display)" fontSize="22" fontWeight="600" fill="#031525" textAnchor="middle" opacity="0.12">$</text>
        <circle cx="0" cy="0" r="18" stroke="url(#hGrad)" strokeWidth="1.2" fill="none" opacity="0.5" />
        <path d="M-6 10 l4 4 l10 -12" stroke="#08D4E5" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <line x1="353" y1="345" x2="270" y2="268" stroke="#0878D5" strokeWidth="0.6" opacity="0.2" strokeDasharray="3 3" />

      {/* Right: Connected space / building */}
      <g transform="translate(420,240)" filter="url(#hShadow)">
        <rect x="-28" y="-28" width="56" height="56" rx="12" fill="#fff" />
        {/* Simple building icon */}
        <rect x="-12" y="-10" width="24" height="26" rx="2" fill="#031525" opacity="0.06" stroke="#0878D5" strokeWidth="0.8" />
        <rect x="-6" y="-4" width="6" height="6" rx="1" fill="#08D4E5" opacity="0.4" />
        <rect x="2" y="-4" width="6" height="6" rx="1" fill="#08D4E5" opacity="0.3" />
        <rect x="-6" y="6" width="6" height="6" rx="1" fill="#08D4E5" opacity="0.3" />
        <rect x="2" y="6" width="6" height="10" rx="1" fill="#0878D5" opacity="0.3" />
      </g>
      <line x1="392" y1="240" x2="278" y2="240" stroke="#08D4E5" strokeWidth="0.6" opacity="0.2" strokeDasharray="3 3" />

      {/* Left: Identity / badge */}
      <g transform="translate(60,235)" filter="url(#hShadow)">
        <rect x="-28" y="-28" width="56" height="56" rx="12" fill="#fff" />
        {/* Badge icon */}
        <circle cx="0" cy="-8" r="8" fill="#031525" opacity="0.05" stroke="#08D4E5" strokeWidth="0.8" />
        <text x="0" y="-5" fontFamily="var(--nfly-font-display)" fontSize="7" fontWeight="700" fill="#031525" textAnchor="middle" opacity="0.4">ID</text>
        <rect x="-10" y="6" width="20" height="2.5" rx="1.25" fill="#031525" opacity="0.1" />
        <rect x="-7" y="12" width="14" height="2" rx="1" fill="#031525" opacity="0.06" />
      </g>
      <line x1="88" y1="237" x2="202" y2="239" stroke="#0878D5" strokeWidth="0.6" opacity="0.2" strokeDasharray="3 3" />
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

      {/* ---- Hero ---- */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>
              Connecting<br />
              <em>possibilities.</em>
            </h1>
            <p className={styles.heroTagline}>
              Make the physical world do&nbsp;more.
            </p>
            <div className={styles.heroAccent}>
              <span className={styles.heroAccentBar} />
              <p className={styles.heroAccentText}>
                NFC technology. Connected solutions.<br />
                Real-world impact.
              </p>
            </div>
            <div className={styles.heroActions}>
              <Link href="/solutions" className={styles.btnPill}>
                Explore Solutions <IconArrowRight size={16} />
              </Link>
              <Link href="/smart-sales" className={styles.btnOutline}>
                Discover Smart Sales
              </Link>
            </div>
          </div>

          <div className={styles.heroVisualWrap}>
            <HeroVisual />
          </div>
        </div>

        {/* Capability strip */}
        <div className={styles.capStrip}>
          <div className={styles.capStripInner}>
            <CapItem icon="nfc" label="NFC" sublabel="Technology" />
            <span className={styles.capDivider} />
            <CapItem icon="hardware" label="Connected" sublabel="Hardware" />
            <span className={styles.capDivider} />
            <CapItem icon="solutions" label="Digital" sublabel="Solutions" />
            <span className={styles.capDivider} />
            <CapItem icon="impact" label="Business" sublabel="Impact" />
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
          <p className={styles.label}>What we do</p>
          <h2 className={styles.sectionTitle}>
            From chip to dashboard.
          </h2>
          <p className={styles.sectionLead}>
            We design the hardware, build the software and run the
            infrastructure — so a single tap does exactly what your
            business needs it to.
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
/*  Capability strip item                                              */
/* ------------------------------------------------------------------ */

function CapItem({ icon, label, sublabel }: { icon: string; label: string; sublabel: string }) {
  const icons: Record<string, React.ReactNode> = {
    nfc: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M8 16a8 8 0 0 1 0-8" />
        <path d="M5 19a13 13 0 0 1 0-14" opacity="0.5" />
      </svg>
    ),
    hardware: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="8" y="8" width="8" height="8" rx="1" opacity="0.5" />
        <line x1="12" y1="2" x2="12" y2="4" />
        <line x1="12" y1="20" x2="12" y2="22" />
        <line x1="2" y1="12" x2="4" y2="12" />
        <line x1="20" y1="12" x2="22" y2="12" />
      </svg>
    ),
    solutions: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" opacity="0.5" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    impact: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="12" width="4" height="9" rx="1" opacity="0.4" />
        <rect x="10" y="7" width="4" height="14" rx="1" opacity="0.6" />
        <rect x="17" y="3" width="4" height="18" rx="1" />
      </svg>
    ),
  };

  return (
    <div className={styles.capItem}>
      <span className={styles.capIcon}>{icons[icon]}</span>
      <span className={styles.capLabel}>{label}</span>
      <span className={styles.capSublabel}>{sublabel}</span>
    </div>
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
