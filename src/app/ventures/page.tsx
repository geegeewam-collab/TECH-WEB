import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { orderedVentures } from "@/content/ventures";
import styles from "./Ventures.module.css";

const statusLabel: Record<string, string> = {
  live: "Live",
  "in-development": "In development",
  "coming-soon": "Coming soon",
};

export const metadata: Metadata = {
  title: "Ventures",
};

export default function VenturesPage() {
  return (
    <main className={styles.page}>
      <section className={`container ${styles.hero}`}>
        <Reveal>
          <SectionLabel>Ventures</SectionLabel>
          <h1 className={styles.title}>Some things we keep.</h1>
          <p className={styles.sub}>
            We don&apos;t only build for clients. A few ideas we back ourselves
            — and run.
          </p>
        </Reveal>
      </section>

      <div className={styles.sections}>
        {orderedVentures.map((venture, index) => (
          <Reveal key={venture.slug} delay={index * 80}>
            <section
              className={styles.venture}
              aria-labelledby={`venture-${venture.slug}`}
            >
              <div className="container">
                <div className={styles.statusBar}>
                  <span className={styles.statusDot} aria-hidden="true" />
                  <span className={styles.statusText}>
                    {statusLabel[venture.status] ?? venture.status}
                  </span>
                </div>

                <h2 id={`venture-${venture.slug}`} className={styles.name}>
                  {venture.name}
                </h2>
                <p className={styles.description}>{venture.what}</p>

                <div className={styles.placeholder}>
                  <p className={styles.placeholderText}>More details coming soon.</p>
                </div>

                {venture.url ? (
                  <a
                    href={venture.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.visitLink}
                  >
                    Visit <span aria-hidden="true">→</span>
                  </a>
                ) : null}
              </div>
            </section>
          </Reveal>
        ))}
      </div>

      <section className={`container ${styles.bottomCta}`}>
        <Reveal>
          <p className={styles.bottomLabel}>Have an idea? So do we.</p>
          <Link href="/contact" className={styles.bottomLink}>
            Let&apos;s talk <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
