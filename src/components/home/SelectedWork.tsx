import Link from "next/link";
import type { Project } from "@/content/types";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import WorkShowcaseItem from "./WorkShowcaseItem";
import styles from "./SelectedWork.module.css";

/**
 * Signature moment #2 — cinematic pinned scroll.
 * Each featured project holds the screen while its product screens
 * glide through a device frame, then hands over to the next.
 */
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
          <SectionLabel>Selected work</SectionLabel>
          <h2 id="work-heading" className={styles.title}>
            Proof, not promises.
          </h2>
        </Reveal>
      </div>

      {featuredProjects.map((p, i) => (
        <WorkShowcaseItem key={p.slug} project={p} index={i} total={total} />
      ))}

      <div className={`container ${styles.more}`}>
        <Link href="/studio#work" className={styles.moreLink}>
          View all work <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
