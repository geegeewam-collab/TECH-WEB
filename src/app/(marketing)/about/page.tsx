import type { Metadata } from "next";
import Link from "next/link";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Geegee Co is a Nairobi company that builds products, for clients and for the world. Client work, and products we launch and run ourselves.",
};

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <section className={`container ${styles.hero}`}>
        <span className="eyebrow">The company</span>
        <h1 className={styles.headline}>
          <span>Built here.</span>
          <span>
            Built <em>different.</em>
          </span>
        </h1>
      </section>

      <section className={`container ${styles.body}`}>
        <div className={styles.block}>
          <p className={styles.lead}>
            Geegee Co is a Nairobi company that builds products, for clients and for the world.
          </p>
          <p className={styles.text}>
            We design and build digital products for clients across payments,
            tourism and the creative world. We also launch and run products of
            our own, open to anyone, so we know what it takes to make one work
            long after it ships.
          </p>
        </div>

        <div className={styles.pillars}>
          <div className={`${styles.pillar} ${styles.pillarBlack}`}>
            <span className={styles.pillarIndex}>01</span>
            <h2 className={styles.pillarName}>Make</h2>
            <p className={styles.pillarText}>
              Products, platforms, payments and systems — the engineering that
              actually solves the problem.
            </p>
          </div>
          <div className={`${styles.pillar} ${styles.pillarOrange}`}>
            <span className={styles.pillarIndex}>02</span>
            <h2 className={styles.pillarName}>Shape</h2>
            <p className={styles.pillarText}>
              Brand, identity, design and direction — so the solution gets
              understood, trusted and remembered.
            </p>
          </div>
        </div>
      </section>

      <section className={`container ${styles.cta}`}>
        <h2 className={styles.ctaLine}>Ready to build?</h2>
        <Link href="/contact" className={styles.ctaLink}>
          Let&apos;s talk <span>→</span>
        </Link>
      </section>
    </main>
  );
}
