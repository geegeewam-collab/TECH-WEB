import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjects, getProjectBySlug } from "@/lib/content";
import styles from "./case.module.css";

export const revalidate = 60;

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Case study" };
  return {
    title: project.name,
    description: project.outcome,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const statusLabel: Record<string, string> = {
    live: "Live",
    "in-development": "In development",
    "coming-soon": "Coming soon",
  };

  return (
    <main className={styles.page}>
      {/* hero */}
      <section className={`container ${styles.hero}`}>
        <span className="eyebrow">Case study</span>
        <h1 className={styles.headline}>{project.name}</h1>
        <p className={styles.outcome}>{project.outcome}</p>

        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Status</span>
            <span className={styles.metaValue}>
              {statusLabel[project.status]}
            </span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Stack</span>
            <span className={styles.metaValue}>
              {project.tags.join(" · ")}
            </span>
          </div>
          {project.liveUrl && (
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Live</span>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.liveLink}
              >
                Visit site ↗
              </a>
            </div>
          )}
        </div>
      </section>

      {/* gallery */}
      {project.screens && project.screens.length > 0 && (
        <section className={`container ${styles.gallery}`}>
          {project.screens.map((src, i) => (
            <div key={src} className={styles.screen}>
              <Image
                src={src}
                alt={`${project.name} — screen ${i + 1}`}
                fill
                sizes="(max-width: 760px) 100vw, 80vw"
                style={{ objectFit: "cover" }}
                priority={i === 0}
              />
            </div>
          ))}
        </section>
      )}

      {/* back link */}
      <section className={`container ${styles.backSection}`}>
        <Link href="/studio#work" className={styles.back}>
          ← All work
        </Link>
      </section>
    </main>
  );
}
