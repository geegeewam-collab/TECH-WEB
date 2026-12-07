import Link from "next/link";
import type { HomeContent, Venture, WorkStatus } from "@/content/types";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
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

  return (
    <section className={styles.section} aria-labelledby="ventures-heading">
      <div className="container">
        <Reveal className={styles.head}>
          <SectionLabel>Ventures</SectionLabel>
          <h2 id="ventures-heading" className={styles.headline}>
            {headline}
          </h2>
          <p className={styles.support}>{supportingLine}</p>
        </Reveal>

        <ul className={styles.grid}>
          {ventures.map((v, i) => (
            <Reveal as="li" key={v.slug} delay={i * 90}>
              <Link href="/studio#ventures" className={styles.card}>
                <span className={styles.status}>
                  <span className={styles.dot} aria-hidden="true" />
                  {statusLabel[v.status]}
                </span>
                <h3 className={styles.name}>{v.name}</h3>
                <p className={styles.what}>{v.what}</p>
                <span className={styles.go}>
                  Explore <span aria-hidden="true">→</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
