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
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function NflyHomePage() {
  return (
    <>
      <NflyNav />

      {/* ---- Hero ---- */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.heroEyebrow}>NFC Technologies &amp; Solutions</p>
          <h1 className={styles.heroTitle}>
            We make the physical&nbsp;world <em>programmable.</em>
          </h1>
          <p className={styles.heroSub}>
            Hardware, software and infrastructure — engineered so a
            single tap does exactly what your business needs it to.
          </p>
          <div className={styles.heroActions}>
            <Link href="/solutions" className={styles.btn}>
              See what we build <IconArrowRight size={16} />
            </Link>
            <Link href="/contact" className={styles.btnGhost}>
              Talk to us
            </Link>
          </div>
        </div>
      </section>

      {/* ---- Belief ---- */}
      <section className={styles.belief}>
        <div className={styles.beliefInner}>
          <div className={styles.beliefLeft}>
            <span className={styles.beliefMarker} />
            <p className={styles.beliefText}>
              Hardware is the handshake.<br />
              Software is the relationship.
            </p>
          </div>
          <p className={styles.beliefRight}>
            We don't sell chips. We design connected experiences —
            then build every layer needed to run them, from the
            antenna to the analytics.
          </p>
        </div>
      </section>

      {/* ---- Domains ---- */}
      <section className={styles.domains}>
        <div className={styles.domainsInner}>
          <div className={styles.domainsHeader}>
            <h2 className={styles.domainsTitle}>Where NFC goes to&nbsp;work.</h2>
          </div>

          <div className={styles.domainGrid}>
            <DomainCard
              number="01"
              title="Sales"
              description="NFC business cards that capture leads, share contacts and report back to a team dashboard."
            />
            <DomainCard
              number="02"
              title="Hospitality"
              description="Room keys, table menus, review prompts — tappable surfaces that replace friction with flow."
            />
            <DomainCard
              number="03"
              title="Access"
              description="Secure entry points for buildings, events and restricted areas. One credential, one tap."
            />
            <DomainCard
              number="04"
              title="Payments"
              description="Tap-to-pay infrastructure for retail, field teams and pop-up points of sale."
            />
            <DomainCard
              number="05"
              title="Identity"
              description="Digital ID badges, membership cards and authentication tokens — verifiable on contact."
            />
            <DomainCard
              number="06"
              title="Asset Tracking"
              description="Tag equipment, inventory and logistics checkpoints. Scan history, location, maintenance."
            />
          </div>

          <Link href="/solutions" className={styles.linkInline}>
            Full solutions overview <IconArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* ---- Smart Sales spotlight ---- */}
      <section className={styles.spotlight}>
        <div className={styles.spotlightInner}>
          <div className={styles.spotlightBadge}>First Product</div>

          <div className={styles.spotlightContent}>
            <div className={styles.spotlightText}>
              <h2 className={styles.spotlightTitle}>
                Smart Sales
              </h2>
              <p className={styles.spotlightLead}>
                NFC-enabled business cards for field teams. One tap to share
                your contact, capture a lead and measure what happens next.
              </p>
              <ul className={styles.spotlightPoints}>
                <li>No app needed — works on any modern phone</li>
                <li>Real-time team dashboard</li>
                <li>Launching January 2027</li>
              </ul>
              <Link href="/smart-sales" className={styles.btn}>
                Learn more <IconArrowRight size={16} />
              </Link>
            </div>

            <div className={styles.spotlightVisual}>
              <SmartSalesCard />
            </div>
          </div>
        </div>
      </section>

      {/* ---- CTA ---- */}
      <section className={styles.cta}>
        <div className={styles.ctaInner}>
          <div className={styles.ctaText}>
            <h2 className={styles.ctaTitle}>
              Have an NFC use case?
            </h2>
            <p className={styles.ctaSub}>
              We'll scope the hardware, design the experience and build
              the platform. Let's talk.
            </p>
          </div>
          <Link href="/contact" className={styles.btn}>
            Get in touch <IconArrowRight size={16} />
          </Link>
        </div>
      </section>

      <NflyFooter />
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Domain card                                                        */
/* ------------------------------------------------------------------ */

function DomainCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className={styles.domainCard}>
      <span className={styles.domainNumber}>{number}</span>
      <h3 className={styles.domainTitle}>{title}</h3>
      <p className={styles.domainDesc}>{description}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Single Smart Sales card SVG — clean, minimal                       */
/* ------------------------------------------------------------------ */

function SmartSalesCard() {
  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.cardSvg}
    >
      <defs>
        <linearGradient id="ssGrad" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#0878D5" />
          <stop offset="1" stopColor="#08D4E5" />
        </linearGradient>
      </defs>

      {/* Card body */}
      <rect x="10" y="10" width="300" height="180" rx="12" fill="url(#ssGrad)" />

      {/* Logo */}
      <text
        x="36"
        y="52"
        fontFamily="var(--nfly-font-display)"
        fontSize="22"
        fontWeight="700"
        fill="#fff"
      >
        NFLY<tspan fill="rgba(255,255,255,0.4)">.</tspan>
      </text>

      {/* Smart Sales label */}
      <rect x="36" y="64" width="78" height="20" rx="10" fill="rgba(255,255,255,0.15)" />
      <text
        x="75"
        y="78"
        fontFamily="var(--nfly-font-mono)"
        fontSize="7"
        fill="#fff"
        textAnchor="middle"
        letterSpacing="0.1em"
      >
        SMART SALES
      </text>

      {/* Name lines */}
      <rect x="36" y="108" width="120" height="4" rx="2" fill="#fff" opacity="0.5" />
      <rect x="36" y="120" width="80" height="3" rx="1.5" fill="#fff" opacity="0.25" />

      {/* NFC rings */}
      <circle cx="264" cy="148" r="10" stroke="#fff" strokeWidth="1" opacity="0.4" fill="none" />
      <circle cx="264" cy="148" r="18" stroke="#fff" strokeWidth="0.7" opacity="0.2" fill="none" />
      <circle cx="264" cy="148" r="26" stroke="#fff" strokeWidth="0.5" opacity="0.1" fill="none" />

      {/* Domain */}
      <text
        x="36"
        y="168"
        fontFamily="var(--nfly-font-mono)"
        fontSize="7"
        fill="#fff"
        opacity="0.35"
        letterSpacing="0.06em"
      >
        nfly.geegee.co.ke
      </text>
    </svg>
  );
}
