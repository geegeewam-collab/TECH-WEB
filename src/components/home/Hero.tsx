import Link from "next/link";
import { home } from "@/content/home";
import styles from "./Hero.module.css";

export default function Hero() {
  const { kicker, headlineLines, ctaLabel, ctaHref } = home.hero;
  const last = headlineLines.length - 1;

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={`container tick ${styles.inner}`}>
        <p className={styles.kicker}>{kicker}</p>

        <h1 id="hero-heading" className={styles.headline}>
          {headlineLines.map((line, i) => (
            <span
              key={line}
              className={`${styles.line} ${i === last ? styles.accentLine : ""}`}
              style={{ animationDelay: `${0.15 + i * 0.12}s` }}
            >
              {line}
            </span>
          ))}
        </h1>

        <div className={styles.actions} style={{ animationDelay: "0.6s" }}>
          <Link href={ctaHref} className={styles.cta}>
            {ctaLabel}
          </Link>
        </div>
      </div>

      <div className={`container ${styles.meta}`} aria-hidden="true">
        <span>Nairobi · 1.2921° S, 36.8219° E</span>
        <span>Product studio · Est. Nairobi</span>
      </div>

      <div className={styles.scrollCue} aria-hidden="true">
        <span className={styles.scrollText}>Scroll</span>
        <span className={styles.scrollLine} />
      </div>
    </section>
  );
}
