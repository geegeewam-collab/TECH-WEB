import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { allProjects, projects } from "@/content/work";
import styles from "./CaseStudy.module.css";

const statusLabel: Record<string, string> = {
  live: "Live",
  "in-development": "In development",
  "coming-soon": "Coming soon",
};

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project ? project.name : "Case study" };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <main className={styles.page}>
        <section className={`container ${styles.missing}`}>
          <p className="label">Case study</p>
          <h1 className={styles.missingTitle}>Project not found.</h1>
          <Link href="/work" className={styles.backLink}>
            <span aria-hidden="true">←</span> Back to work
          </Link>
        </section>
      </main>
    );
  }

  const heroScreen = project.screens?.[0];
  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
  const prev = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="case-title">
        {heroScreen ? (
          <Image
            src={heroScreen}
            alt={`${project.name} hero`}
            fill
            priority
            sizes="100vw"
            className={styles.heroImg}
          />
        ) : (
          <div className={styles.heroFallback} aria-hidden="true" />
        )}
        <div className={styles.heroOverlay} aria-hidden="true" />
        <div className={`container ${styles.heroContent}`}>
          <Reveal>
            <p className={styles.heroKicker}>Case study</p>
            <h1 id="case-title" className={styles.heroTitle}>
              {project.name}
            </h1>
          </Reveal>
        </div>
      </section>

      <section className={`container ${styles.metaBar}`} aria-label="Project details">
        <div className={styles.metaLeft}>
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
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.liveLink}
          >
            Visit live site <span aria-hidden="true">→</span>
          </a>
        ) : null}
      </section>

      <section className={`container ${styles.outcomeSection}`}>
        <Reveal>
          <p className={styles.outcome}>{project.outcome}</p>
          <p className={styles.outcomeNote}>
            The full case study — strategy, process, and results — is on its way.
          </p>
        </Reveal>
      </section>

      {project.screens && project.screens.length > 0 ? (
        <section className={`container ${styles.gallery}`} aria-label="Project screens">
          {project.screens.map((screen, index) => (
            <Reveal key={screen} delay={index * 60}>
              <div className={styles.screen}>
                <Image
                  src={screen}
                  alt={`${project.name} screen ${index + 1}`}
                  width={1200}
                  height={750}
                  sizes="(max-width: 760px) 100vw, 1200px"
                  className={styles.screenImg}
                />
              </div>
            </Reveal>
          ))}
        </section>
      ) : null}

      <nav className={`container ${styles.projectNav}`} aria-label="Adjacent projects">
        <Link href={`/work/${prev.slug}`} className={styles.navLink}>
          <span className={styles.navDir}>← Previous</span>
          <span className={styles.navName}>{prev.name}</span>
        </Link>
        <Link href={`/work/${next.slug}`} className={`${styles.navLink} ${styles.navLinkNext}`}>
          <span className={styles.navDir}>Next →</span>
          <span className={styles.navName}>{next.name}</span>
        </Link>
      </nav>
    </main>
  );
}
