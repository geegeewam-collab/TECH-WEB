import Link from "next/link";
import type { HomeContent, Venture, WorkStatus } from "@/content/types";
import Reveal from "@/components/Reveal";
import styles from "./VenturesTeaser.module.css";

const statusLabel: Record<WorkStatus, string> = {
  live: "Live",
  "in-development": "In development",
  "coming-soon": "Coming soon",
};

export default function VenturesTeaser({
  venturesTeaser,
  ventures,
}: {
  venturesTeaser: HomeContent["venturesTeaser"];
  ventures: Venture[];
}) {
  const { headline, supportingLine } = venturesTeaser;
  // last word of the headline gets the orange italic treatment
  const cut = headline.lastIndexOf(" ") + 1;
  const lead = headline.slice(0, cut);
  const accent = headline.slice(cut);

  return (
    <section className={styles.section} aria-labelledby="ventures-heading">
      <span className={styles.ring} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.head}>
          <span className={styles.eyebrow}>
            <span aria-hidden="true" />
            Products we are making
          </span>
          <h2 id="ventures-heading" className={styles.headline}>
            {lead}
            <em>{accent}</em>
          </h2>
          <p className={styles.support}>{supportingLine}</p>
        </Reveal>

        <ul className={styles.grid}>
          {ventures.map((v, i) => (
            <Reveal as="li" key={v.slug} delay={i * 90}>
              <Link href="/work#products" className={styles.card}>
                <span className={styles.top}>
                  <span className={styles.index}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.status}>
                    <span className={styles.dot} aria-hidden="true" />
                    {statusLabel[v.status]}
                  </span>
                </span>
                <h3 className={styles.name}>{v.name}</h3>
                <p className={styles.what}>{v.what}</p>
                <span className={styles.go} aria-hidden="true">
                  →
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>

        <div className={styles.more}>
          <Link href="/work#products" className={styles.moreLink}>
            Meet the products <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
