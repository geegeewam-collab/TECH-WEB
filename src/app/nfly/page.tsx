import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import NflyNav from "./nav";
import NflyFooter from "./footer";
import { IconArrowRight } from "./icons";
import { CARD_PRICE, ksh } from "@/lib/nfly/pricing";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "NFLY — Connecting possibilities" },
  description:
    "Turn any physical surface into a business tool. NFLY builds NFC technology that helps sales teams capture leads, hotels serve guests and retailers move faster — all from a single tap.",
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
        <Image
          src="/nfly/hero.png"
          alt=""
          fill
          priority
          className={styles.heroBg}
          sizes="100vw"
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroInner}>
          <h1 className={styles.heroTitle}>
            Connecting possibilities.
          </h1>
          <p className={styles.heroSub}>
            Your hotel lobby. Your sales team's business cards. Your
            retail display. One tap connects each one to the right
            digital experience — no apps, no waiting.
          </p>
          <div className={styles.heroActions}>
            <Link href="/solutions" className={styles.btn}>
              See what's possible <IconArrowRight size={16} />
            </Link>
            <Link href="/contact" className={styles.btnGhost}>
              Start a conversation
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
              Your customers are already reaching for their phones.<br />
              Give them a reason to tap.
            </p>
          </div>
          <p className={styles.beliefRight}>
            We build NFC technology that turns physical objects into
            interactive business tools — from lead capture to guest
            services to secure access — so every interaction works
            harder for your bottom line.
          </p>
        </div>
      </section>

      {/* ---- Domains ---- */}
      <section className={styles.domains}>
        <div className={styles.domainsInner}>
          <div className={styles.domainsHeader}>
            <h2 className={styles.domainsTitle}>One tap. Infinite&nbsp;applications.</h2>
          </div>

          <div className={styles.domainGrid}>
            <DomainCard
              number="01"
              title="Sales"
              description="Hand someone your card and walk away with their contact details, automatically synced to your team dashboard."
            />
            <DomainCard
              number="02"
              title="Hospitality"
              description="Let guests order from their table, check in at the front desk or leave a review — all without downloading anything."
            />
            <DomainCard
              number="03"
              title="Access"
              description="Replace keycards, lanyards and sign-in sheets with a single secure tap at the door."
            />
            <DomainCard
              number="04"
              title="Payments"
              description="Accept payments anywhere your team operates — pop-ups, field visits, market stalls — with no extra hardware."
            />
            <DomainCard
              number="05"
              title="Identity"
              description="Issue tamper-proof digital credentials your staff and members carry in their pocket, verifiable on contact."
            />
            <DomainCard
              number="06"
              title="Asset Tracking"
              description="Know where your equipment is, when it was last serviced and who signed for it — tap the tag, get the history."
            />
          </div>

          <Link href="/solutions" className={styles.linkInline}>
            Explore all solutions <IconArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* ---- Smart Sales spotlight ---- */}
      <section className={styles.spotlight}>
        <div className={styles.spotlightInner}>
          <div className={styles.spotlightBadge}>Available January 2027</div>

          <div className={styles.spotlightContent}>
            <div className={styles.spotlightText}>
              <h2 className={styles.spotlightTitle}>
                Smart Sales
              </h2>
              <p className={styles.spotlightLead}>
                Your sales team meets hundreds of people. Smart Sales
                makes sure none of them slip through the cracks — tap a
                card, capture the lead, track the follow-up.
              </p>
              <ul className={styles.spotlightPoints}>
                <li>{ksh(CARD_PRICE)} per card, with up to 6 months free</li>
                <li>Customers need no app</li>
                <li>Every lead lands in a shared team dashboard</li>
                <li>See which reps are connecting and who needs support</li>
              </ul>
              <Link href="/smart-sales" className={styles.btn}>
                See packages <IconArrowRight size={16} />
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
              Ready to put NFC to work?
            </h2>
            <p className={styles.ctaSub}>
              Tell us what you're trying to solve. We'll design the
              experience, build the technology and get it into your
              team's hands.
            </p>
          </div>
          <Link href="/contact" className={styles.btn}>
            Start a project <IconArrowRight size={16} />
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
