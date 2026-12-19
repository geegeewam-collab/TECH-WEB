import Link from "next/link";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  // Page-level `absolute` — the most specific metadata wins, so this is
  // the one place that reliably stops the root layout's "%s — Geegee Co"
  // template from being appended to NFLY's own title.
  title: { absolute: "NFLY — NFC technologies and solutions" },
};

export default function NflyLandingPage() {
  return (
    <>
      <header className={styles.header}>
        <Link href="/" className={styles.wordmark}>
          NFLY<span>.</span>
        </Link>
        <a
          href="https://geegee.co.ke"
          className={styles.badge}
          target="_blank"
          rel="noreferrer"
        >
          A GeeGee Co product ↗
        </a>
      </header>

      <section className={styles.hero}>
        <p className={styles.kicker}>NFC technologies and solutions</p>
        <h1 className={styles.heroTitle}>Tap to connect.</h1>
        <p className={styles.heroSub}>
          NFLY builds connected-technology products on NFC. Our first
          product, Smart Sales, replaces paper business cards with one
          durable card per salesperson — instant contact sharing and tap
          analytics, from the first tap.
        </p>
        <div className={styles.heroActions}>
          <a href="mailto:griffins@geegee.co.ke?subject=NFLY%20Smart%20Sales" className={styles.btnPrimary}>
            Get your team on NFLY
          </a>
          <Link href="/c/DEMO" className={styles.btnGhost}>
            See it in action →
          </Link>
        </div>
      </section>

      <section className={styles.section}>
        <p className={styles.sectionLabel}>The problem</p>
        <h2 className={styles.sectionTitle}>
          Paper cards weren&apos;t built for how sales actually happens.
        </h2>
        <div className={styles.grid2}>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Printed, rationed, gone</h3>
            <p className={styles.cardBody}>
              Teams print hundreds of cards a week. Reps get a stack of 40
              and run out mid-month — right when a lead is standing in
              front of them.
            </p>
          </div>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Not built to last</h3>
            <p className={styles.cardBody}>
              Paper doesn&apos;t survive rain, a wallet, or a few weeks in
              the field. Every reprint is cost, and every reprint is a
              delay.
            </p>
          </div>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>No way to measure it</h3>
            <p className={styles.cardBody}>
              A sales manager has no idea how many cards actually turned
              into a conversation — let alone a lead.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <p className={styles.sectionLabel}>Smart Sales</p>
        <h2 className={styles.sectionTitle}>One tap. One card. Every rep.</h2>
        <div className={styles.steps}>
          <div className={styles.step}>
            <span className={styles.stepNum}>01</span>
            <h3 className={styles.stepTitle}>Rep taps their card</h3>
            <p className={styles.stepBody}>
              One NFC card per salesperson. No app needed on the other
              side — any modern smartphone opens it instantly.
            </p>
          </div>
          <div className={styles.step}>
            <span className={styles.stepNum}>02</span>
            <h3 className={styles.stepTitle}>Prospect sees their profile</h3>
            <p className={styles.stepBody}>
              Name, role, company, and a one-tap way to save the contact,
              call, or message on WhatsApp.
            </p>
          </div>
          <div className={styles.step}>
            <span className={styles.stepNum}>03</span>
            <h3 className={styles.stepTitle}>Or leaves their own number</h3>
            <p className={styles.stepBody}>
              If they&apos;d rather be called back, they leave their
              details right there — no number exchange needed at all.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <p className={styles.sectionLabel}>Built for</p>
        <h2 className={styles.sectionTitle}>
          Any team whose job happens face to face.
        </h2>
        <div className={styles.tagRow}>
          <span className={styles.tag}>Microfinance</span>
          <span className={styles.tag}>SACCOs</span>
          <span className={styles.tag}>Insurance</span>
          <span className={styles.tag}>Real estate</span>
          <span className={styles.tag}>Field sales teams</span>
          <span className={styles.tag}>Founders &amp; individuals</span>
        </div>
      </section>

      <section className={styles.section}>
        <p className={styles.sectionLabel}>What&apos;s underneath</p>
        <div className={styles.coreNote}>
          <span className={styles.coreMark}>NFLY CORE</span>
          <p className={styles.cardBody}>
            Smart Sales is the first product built on NFLY Core — the
            shared infrastructure that registers devices, resolves a tap
            to the right service, and reports on every interaction. The
            same foundation is built to carry what comes next:
            reviews, guest experiences, access, and asset tracking — all
            on the same tap.
          </p>
        </div>
      </section>

      <section className={styles.ctaBand}>
        <p className={styles.ctaLine}>
          Ready to put your team on NFLY cards?
        </p>
        <a href="mailto:griffins@geegee.co.ke?subject=NFLY%20Smart%20Sales" className={styles.btnPrimary}>
          Talk to us
        </a>
      </section>

      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} NFLY — a GeeGee Co product</span>
        <a href="https://geegee.co.ke">geegee.co.ke</a>
      </footer>
    </>
  );
}
