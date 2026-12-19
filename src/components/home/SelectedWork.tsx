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
          <SectionLabel>Made with our partners</SectionLabel>
          <h2 id="work-heading" className={styles.title}>
            A few ideas we brought to life.
          </h2>
        </Reveal>
      </div>

      {featuredProjects.map((p, i) => (
        <WorkShowcaseItem key={p.slug} project={p} index={i} total={total} />
      ))}

      <div className={`container ${styles.more}`}>
        <Link href="/work#client-work" className={styles.moreLink}>
          See what we have made <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
