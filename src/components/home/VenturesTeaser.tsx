import Link from "next/link";
import { home } from "@/content/home";
import { orderedVentures } from "@/content/ventures";
import Reveal from "@/components/Reveal";
import styles from "./VenturesTeaser.module.css";

export default function VenturesTeaser() {
  const { headline, supportingLine } = home.venturesTeaser;

  return (
    <section className={styles.section} aria-labelledby="ventures-heading">
      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.head}>
          <p className="eyebrow">Ventures</p>
          <h2 id="ventures-heading" className={styles.headline}>
            {headline}
          </h2>
          <p className={styles.support}>{supportingLine}</p>
        </Reveal>

        <ul className={styles.list}>
          {orderedVentures.map((v, i) => (
            <Reveal as="li" key={v.slug} delay={i * 90} className={styles.item}>
              <Link href="/ventures" className={styles.itemLink}>
                <span className={styles.name}>{v.name}</span>
                <span className={styles.what}>{v.what}</span>
                <span className={styles.go} aria-hidden="true">
                  →
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
