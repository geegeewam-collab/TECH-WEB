import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { allProjects } from "@/content/work";
import styles from "./Work.module.css";

const statusLabel: Record<string, string> = {
  live: "Live",
  "in-development": "In development",
  "coming-soon": "Coming soon",
};

export const metadata: Metadata = {
  title: "Work",
};

export default function WorkPage() {
  return (
    <main className={styles.page}>
      <section className={`container ${styles.hero}`}>
        <Reveal>
          <SectionLabel>Work</SectionLabel>
          <h1 className={styles.title}>Proof, not promises.</h1>
          <p className={styles.sub}>
            Every project here shipped. Every outcome here is real.
          </p>
        </Reveal>
      </section>

      <section className={`container ${styles.gridSection}`} aria-label="Projects">
        <div className={styles.grid}>
          {allProjects.map((project, index) => {
            const screen = project.screens?.[0];
            return (
              <Reveal key={project.slug} delay={index * 100}>
                <article className={styles.card}>
                  <Link href={`/work/${project.slug}`} className={styles.cardLink}>
                    <div className={styles.media}>
                      {screen ? (
                        <Image
                          src={screen}
                          alt={`${project.name} preview`}
                          fill
                          sizes="(max-width: 760px) 100vw, 50vw"
                          className={styles.img}
                        />
                      ) : (
                        <div className={styles.placeholder} aria-hidden="true">
                          <div className={styles.placeholderInner}>
                            <span className={styles.placeholderMark} />
                            <span className={styles.placeholderLine} />
                            <span className={styles.placeholderLineShort} />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className={styles.body}>
                      <div className={styles.meta}>
                        <span className={styles.status}>
                          <span className={styles.dot} aria-hidden="true" />
                          {statusLabel[project.status] ?? project.status}
                        </span>
                        <ul className={styles.tags} aria-label="Tags">
                          {project.tags.map((tag) => (
                            <li key={tag} className={styles.tag}>
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <h2 className={styles.name}>{project.name}</h2>
                      <p className={styles.outcome}>{project.outcome}</p>
                      <span className={styles.cta}>
                        View case <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className={`container ${styles.bottomCta}`}>
        <Reveal>
          <p className={styles.bottomLabel}>Have a problem worth solving?</p>
          <Link href="/contact" className={styles.bottomLink}>
            Let&apos;s talk <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
