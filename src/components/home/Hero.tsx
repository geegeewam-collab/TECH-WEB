import Image from "next/image";
import Link from "next/link";
import type { Hero as HeroContent } from "@/content/types";
import styles from "./Hero.module.css";

export default function Hero({ hero }: { hero: HeroContent }) {
  const { kicker, headlineLines, ctaLabel, ctaHref } = hero;
  const last = headlineLines.length - 1;

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <Image
        src="/home/hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className={styles.heroImage}
      />
      <div className={styles.heroOverlay} />
      <div className={`container ${styles.inner}`}>
        {kicker && <p className={styles.kicker}>{kicker}</p>}

        <h1 id="hero-heading" className={styles.headline}>
          {headlineLines.map((line, i) => (
            <span
              key={line}
              className={styles.line}
              style={{ animationDelay: `${0.15 + i * 0.12}s` }}
            >
              {i === last ? (
                <>
                  {line.slice(0, line.lastIndexOf(" ") + 1)}
                  <em className={styles.accent}>
                    {line.slice(line.lastIndexOf(" ") + 1)}
                  </em>
                </>
              ) : (
                line
              )}
            </span>
          ))}
        </h1>

        <div className={styles.actions} style={{ animationDelay: "0.6s" }}>
          <Link href={ctaHref} className={styles.cta}>
            {ctaLabel}
          </Link>
        </div>
      </div>

      <div className={styles.scrollCue} aria-hidden="true">
        <span className={styles.scrollText}>Scroll</span>
        <span className={styles.scrollLine} />
      </div>
    </section>
  );
}
