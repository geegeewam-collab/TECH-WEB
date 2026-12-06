import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getAllProjects, getVentures } from "@/lib/content";
import type { WorkStatus } from "@/content/types";
import styles from "./studio.module.css";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Inside Geegee Co — a Nairobi studio that builds digital products with an owner's mindset. Client work and our own ventures, all in one place.",
};

export const revalidate = 60;

const statusLabel: Record<WorkStatus, string> = {
  live: "Live",
  "in-development": "In development",
  "coming-soon": "Coming soon",
};

export default async function StudioPage() {
  const [allProjects, ventures] = await Promise.all([
    getAllProjects(),
    getVentures(),
  ]);

  return (
    <main className={styles.page}>
      <section className={`container ${styles.hero}`}>
        <span className="eyebrow">The studio</span>
        <h1 className={styles.headline}>Built Here. Built Different.</h1>
      </section>

      <section className={`container ${styles.body}`}>
        <div className={styles.block}>
          <p className={styles.lead}>
            Geegee Co is a small Nairobi studio with an owner&apos;s mindset.
          </p>
          <p className={styles.text}>
            We build digital products for clients across payments, tourism and
            the creative world — and we build and run a few of our own. We care
            about the result more than the deliverable, and it shows in the
            work.
          </p>
        </div>

        <div className={styles.pillars}>
          <div className={styles.pillar}>
            <span className={styles.pillarIndex}>01</span>
            <h2 className={styles.pillarName}>Make</h2>
            <p className={styles.pillarText}>
              Products, platforms, payments and systems — the engineering that
              actually solves the problem.
            </p>
          </div>
          <div className={styles.pillar}>
            <span className={styles.pillarIndex}>02</span>
            <h2 className={styles.pillarName}>Shape</h2>
            <p className={styles.pillarText}>
              Brand, identity, design and direction — so the solution gets
              understood, trusted and remembered.
            </p>
          </div>
        </div>
      </section>

      {/* ---- Selected work (formerly /work) ---- */}
      <section
        id="work"
        className={`container ${styles.section}`}
        aria-labelledby="work-heading"
      >
        <div className={styles.sectionHead}>
          <span className="eyebrow">Selected work</span>
          <h2 id="work-heading" className={styles.sectionTitle}>
            Proof, not promises.
          </h2>
          <p className={styles.sectionSub}>
            Every project here shipped, runs, and earns for someone. We build
            products, not portfolios.
          </p>
        </div>

        <div className={styles.workGrid}>
          {allProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className={styles.workCard}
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
                  <div className={styles.thumbGradient} aria-hidden="true" />
                )}
              </div>

              <div className={styles.workInfo}>
                <div className={styles.workTags}>
                  {project.tags.map((tag) => (
                    <span key={tag} className={styles.workTag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className={styles.workName}>{project.name}</h3>
                <p className={styles.workOutcome}>{project.outcome}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ---- Ventures (formerly /ventures) ---- */}
      <section
        id="ventures"
        className={`container ${styles.section}`}
        aria-labelledby="ventures-heading"
      >
        <div className={styles.sectionHead}>
          <span className="eyebrow">Ventures</span>
          <h2 id="ventures-heading" className={styles.sectionTitle}>
            Some things we keep.
          </h2>
          <p className={styles.sectionSub}>
            We don&apos;t only build for clients. A few ideas we back
            ourselves — and run.
          </p>
        </div>

        <div className={styles.ventureList}>
          {ventures.map((venture, i) => (
            <article key={venture.slug} className={styles.ventureCard}>
              <span className={styles.ventureIndex}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className={styles.ventureContent}>
                <div className={styles.ventureTop}>
                  <h3 className={styles.ventureName}>{venture.name}</h3>
                  <span className={styles.ventureStatus}>
                    {statusLabel[venture.status]}
                  </span>
                </div>
                <p className={styles.ventureWhat}>{venture.what}</p>
                {venture.url && (
                  <a
                    href={venture.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.ventureLink}
                  >
                    Visit ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={`container ${styles.cta}`}>
        <h2 className={styles.ctaLine}>Ready to build?</h2>
        <Link href="/contact" className={styles.ctaLink}>
          Let&apos;s talk <span>→</span>
        </Link>
      </section>
    </main>
  );
}
