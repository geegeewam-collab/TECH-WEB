import Link from "next/link";
import { home } from "@/content/home";
import { orderedVentures } from "@/content/ventures";
import type { WorkStatus } from "@/content/types";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import styles from "./VenturesTeaser.module.css";

const statusLabel: Record<WorkStatus, string> = {
  live: "Live",
  "in-development": "In development",
  "coming-soon": "Coming soon",
};

export default function VenturesTeaser() {
  const { headline, supportingLine } = home.venturesTeaser;

  return (
    <section className={styles.section} aria-labelledby="ventures-heading">
      <div className="container tick">
        <Reveal className={styles.head}>
          <SectionLabel index="04">Ventures</SectionLabel>
          <h2 id="ventures-heading" className={styles.headline}>
            {headline}
          </h2>
          <p className={styles.support}>{supportingLine}</p>
        </Reveal>

        <ul className={styles.grid}>
          {orderedVentures.map((v, i) => (
            <Reveal as="li" key={v.slug} delay={i * 90}>
              <Link href="/ventures" className={styles.card}>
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
