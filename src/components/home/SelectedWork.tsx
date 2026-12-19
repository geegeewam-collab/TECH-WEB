import Link from "next/link";
import type { Project } from "@/content/types";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import WorkShowcaseItem from "./WorkShowcaseItem";
import styles from "./SelectedWork.module.css";

export default function SelectedWork({
  featuredProjects,
}: {
  featuredProjects: Project[];
}) {
  const total = featuredProjects.length;

  return (
    <section className={styles.section} aria-labelledby="work-heading">
      <div className={`container ${styles.head}`}>
        <Reveal>
          <SectionLabel>Selected client work</SectionLabel>
          <h2 id="work-heading" className={styles.title}>
            Built in the real world.
          </h2>
        </Reveal>
      </div>

      {featuredProjects.map((p, i) => (
        <WorkShowcaseItem key={p.slug} project={p} index={i} total={total} />
      ))}

      <div className={`container ${styles.more}`}>
        <Link href="/work#client-work" className={styles.moreLink}>
          View selected work <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
