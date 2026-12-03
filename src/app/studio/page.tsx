import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { home } from "@/content/home";
import { site } from "@/content/site";
import styles from "./Studio.module.css";

export const metadata: Metadata = {
  title: "Studio",
};

export default function StudioPage() {
  const { pillars } = home.whatWeDo;

  return (
    <main className={styles.page}>
      <section className={`container ${styles.hero}`}>
        <Reveal>
          <SectionLabel>The studio</SectionLabel>
          <h1 className={styles.title}>
            A small Nairobi studio with an owner&apos;s mindset.
          </h1>
          <p className={styles.tagline}>{site.tagline}</p>
        </Reveal>
      </section>

      <section className={`container ${styles.philosophy}`}>
        <Reveal>
          <p className={styles.philosophyText}>
            We build digital products for clients across payments, tourism and
            the creative world — and we build and run a few of our own.
          </p>
        </Reveal>
        <Reveal delay={80}>
          <p className={styles.philosophyText}>
            We care about the result more than the deliverable, and it shows in
            the work.
          </p>
        </Reveal>
      </section>

      <section className={`container ${styles.pillarsSection}`}>
        <Reveal>
          <SectionLabel>What we do</SectionLabel>
          <h2 className={styles.pillarsHeading}>Make + Shape</h2>
        </Reveal>
        <div className={styles.pillarsGrid}>
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.name} delay={index * 100}>
              <article className={styles.pillar}>
                <h3 className={styles.pillarName}>{pillar.name}</h3>
                <p className={styles.pillarOutcome}>{pillar.outcome}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`container ${styles.processSection}`}>
        <Reveal>
          <SectionLabel>How we work</SectionLabel>
        </Reveal>
        <div className={styles.processGrid}>
          <Reveal delay={0}>
            <article className={styles.step}>
              <span className={styles.stepNumber}>01 — Listen</span>
              <h3 className={styles.stepTitle}>Listen</h3>
              <p className={styles.stepText}>
                Every project starts with understanding — the problem, the people,
                the market.
              </p>
            </article>
          </Reveal>
          <Reveal delay={100}>
            <article className={styles.step}>
              <span className={styles.stepNumber}>02 — Build</span>
              <h3 className={styles.stepTitle}>Build</h3>
              <p className={styles.stepText}>
                We design, engineer and ship. Fast iterations, real feedback,
                working product.
              </p>
            </article>
          </Reveal>
          <Reveal delay={200}>
            <article className={styles.step}>
              <span className={styles.stepNumber}>03 — Own</span>
              <h3 className={styles.stepTitle}>Own</h3>
              <p className={styles.stepText}>
                We stay close after launch. If it breaks, it&apos;s on us. If it
                grows, we grow it.
              </p>
            </article>
          </Reveal>
        </div>
      </section>

      <section className={`container ${styles.bottomBand}`}>
        <Reveal>
          <p className={styles.bottomLabel}>We&apos;re always working on something.</p>
          <Link href="/work" className={styles.bottomLink}>
            See the work <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
