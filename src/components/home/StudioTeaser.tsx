import Image from "next/image";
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
      <div className={`container ${styles.grid}`}>
        <Reveal className={styles.inner}>
          <h2 id="studio-heading" className={styles.body}>
            {body}
          </h2>
          <Link href="/studio" className={styles.link}>
            {linkLabel} <span aria-hidden="true">→</span>
          </Link>
        </Reveal>

        <Reveal className={styles.imageWrap} delay={100}>
          <Image
            src="/home/workspace.jpg"
            alt="Geegee Co's desk setup — dual monitors and a quiet corner to build in"
            fill
            sizes="(max-width: 900px) 0px, 50vw"
            className={styles.image}
          />
        </Reveal>
      </div>
    </section>
  );
}
