import Link from "next/link";
import type { HomeContent } from "@/content/types";
import Reveal from "@/components/Reveal";
import styles from "./StudioTeaser.module.css";

export default function StudioTeaser({
  studioTeaser,
}: {
  studioTeaser: HomeContent["studioTeaser"];
}) {
  const { body, linkLabel } = studioTeaser;

  return (
    <section className={styles.section} aria-labelledby="studio-heading">
      <div className="container">
        <Reveal className={styles.inner}>
          <h2 id="studio-heading" className={styles.body}>
            {body}
          </h2>
          <Link href="/studio" className={styles.link}>
            {linkLabel} <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
