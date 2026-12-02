import Link from "next/link";
import { featuredProjects } from "@/content/work";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import styles from "./SelectedWork.module.css";

export default function SelectedWork() {
  return (
    <section className={styles.section} aria-labelledby="work-heading">
      <div className={`container tick ${styles.head}`}>
        <Reveal>
          <SectionLabel index="03">Selected work</SectionLabel>
          <h2 id="work-heading" className={styles.title}>
            Proof, not promises.
          </h2>
        </Reveal>
      </div>

      <div className="container">
        <ul className={styles.rows}>
          {featuredProjects.map((p, i) => (
            <Reveal as="li" key={p.slug} className={styles.row}>
              <Link href={`/work/${p.slug}`} className={styles.rowLink}>
                <div className={styles.text}>
                  <span className={styles.num}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.name}>{p.name}</h3>
                  <p className={styles.outcome}>{p.outcome}</p>
                  <ul className={styles.tags}>
                    {p.tags.map((t) => (
                      <li key={t} className={styles.tag}>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.shot} aria-hidden="true">
                  <div className={styles.shotInner}>
                    <span className={styles.shotName}>{p.name}</span>
                    {p.draft && (
                      <span className={styles.shotNote}>preview coming</span>
                    )}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>

        <Reveal className={styles.more}>
          <Link href="/work" className={styles.moreLink}>
            View all work <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
