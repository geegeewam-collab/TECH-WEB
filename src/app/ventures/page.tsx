import type { Metadata } from "next";
import { getVentures } from "@/lib/content";
import styles from "./ventures.module.css";

export const metadata: Metadata = {
  title: "Ventures",
  description:
    "Products we build and run ourselves — the ideas Geegee Co backs.",
};

export const revalidate = 60;

export default async function VenturesPage() {
  const orderedVentures = await getVentures();

  const statusLabel: Record<string, string> = {
    live: "Live",
    "in-development": "In development",
    "coming-soon": "Coming soon",
  };

  return (
    <main className={styles.page}>
      <section className={`container ${styles.hero}`}>
        <span className="eyebrow">Ventures</span>
        <h1 className={styles.headline}>Some things we keep.</h1>
        <p className={styles.sub}>
          We don&apos;t only build for clients. A few ideas we back ourselves
          — and run.
        </p>
      </section>

      <section className={`container ${styles.list}`}>
        {orderedVentures.map((venture, i) => (
          <article key={venture.slug} className={styles.card}>
            <span className={styles.index}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className={styles.content}>
              <div className={styles.top}>
                <h2 className={styles.name}>{venture.name}</h2>
                <span className={styles.status}>
                  {statusLabel[venture.status]}
                </span>
              </div>
              <p className={styles.what}>{venture.what}</p>
              {venture.url && (
                <a
                  href={venture.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  Visit ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
