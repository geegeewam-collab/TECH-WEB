import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./studio.module.css";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Inside Geegee Co — a Nairobi studio that builds digital products with an owner's mindset.",
};

export default function StudioPage() {
  return (
    <main className={styles.page}>
      <section className={styles.heroFull}>
        <Image
          src="/studio/hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={`container ${styles.heroContent}`}>
          <span className={styles.heroEyebrow}>The studio</span>
          <h1 className={styles.headline}>Built Here. Built Different.</h1>
        </div>
      </section>

      <section className={`container ${styles.body}`}>
        <div className={styles.block}>
          <p className={styles.lead}>
            Geegee Co is a small Nairobi studio with an owner&apos;s mindset.
          </p>
          <p className={styles.text}>
            We build digital products for clients across payments, tourism and
            the creative world — and we build and run a few of our own. We care
            about the result more than the deliverable, and it shows in the
            work.
          </p>
        </div>

        <figure className={styles.workspace}>
          <div className={styles.workspaceImageWrap}>
            <Image
              src="/studio/workspace.jpg"
              alt="Geegee Co's desk setup — dual monitors and a quiet corner to build in"
              fill
              sizes="(max-width: 760px) 100vw, 900px"
              className={styles.workspaceImage}
            />
          </div>
          <figcaption className={styles.workspaceCaption}>
            Where the work happens — Nairobi
          </figcaption>
        </figure>

        <div className={styles.pillars}>
          <div className={styles.pillar}>
            <span className={styles.pillarIndex}>01</span>
            <h2 className={styles.pillarName}>Make</h2>
            <p className={styles.pillarText}>
              Products, platforms, payments and systems — the engineering that
              actually solves the problem.
            </p>
          </div>
          <div className={styles.pillar}>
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
