import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getAllProjects } from "@/lib/content";
import styles from "./work.module.css";

export const metadata: Metadata = {
  title: "Work",
  description: "Client projects built by Geegee Co — proof, not promises.",
};

export const revalidate = 60;

export default async function WorkPage() {
  const allProjects = await getAllProjects();

  return (
    <main className={styles.page}>
      <section className={`container ${styles.hero}`}>
        <span className="eyebrow">Work</span>
        <h1 className={styles.headline}>Proof, not promises.</h1>
        <p className={styles.sub}>
          Every project here shipped, runs, and earns for someone. We build
          products, not portfolios.
        </p>
      </section>

      <section className={`container ${styles.grid}`}>
        {allProjects.map((project) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            className={styles.card}
          >
            <div className={styles.thumb}>
              {project.screens?.[0] ? (
                <Image
                  src={project.screens[0]}
                  alt={`${project.name} — product screen`}
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
              ) : (
                <div className={styles.gradient} aria-hidden="true" />
              )}
            </div>

            <div className={styles.info}>
              <div className={styles.tags}>
                {project.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className={styles.name}>{project.name}</h2>
              <p className={styles.outcome}>{project.outcome}</p>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
