import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/types";
import StandInScreen from "./StandInScreen";
import styles from "./SelectedWork.module.css";

type Props = {
  project: Project;
  index: number;
  total: number;
};

export default function WorkShowcaseItem({ project, index, total }: Props) {
  const screens = project.screens?.filter(Boolean) ?? [];

  const host = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `${project.slug}`;

  return (
    <article
      className={styles.item}
      aria-labelledby={`work-${project.slug}`}
    >
      <div className={`container ${styles.grid}`}>
          <div className={styles.text}>
            <span className={styles.count}>
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <h3 id={`work-${project.slug}`} className={styles.name}>
              {project.name}
            </h3>
            <p className={styles.outcome}>{project.outcome}</p>
            <ul className={styles.tags}>
              {project.tags.map((t) => (
                <li key={t} className={styles.tag}>
                  {t}
                </li>
              ))}
            </ul>
            <Link href={`/work/${project.slug}`} className={styles.caseLink}>
              View the case <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className={styles.device} aria-hidden="true">
            <div className={styles.chrome}>
              <span className={styles.dots}>
                <i />
                <i />
                <i />
              </span>
              <span className={styles.url}>{host}</span>
            </div>
            <div className={styles.viewport}>
              {screens.length > 0 ? (
                <Image
                  src={screens[0]}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 100vw, 60vw"
                  className={styles.screenImg}
                  priority={index === 0}
                />
              ) : (
                <StandInScreen variant={0} />
              )}
            </div>
          </div>
        </div>
    </article>
  );
}
