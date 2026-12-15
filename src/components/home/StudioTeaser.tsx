import Link from "next/link";
import type { HomeContent } from "@/content/types";
import { LogoMark } from "@/components/Logo";
import Reveal from "@/components/Reveal";
import styles from "./StudioTeaser.module.css";

export default function StudioTeaser({
  studioTeaser,
}: {
  studioTeaser: HomeContent["studioTeaser"];
}) {
  const { body, linkLabel } = studioTeaser;

  // first sentence is the statement; the rest is supporting copy
  const m = body.match(/^(.+?[.!?])\s+([\s\S]+)$/);
  const statement = m ? m[1] : body;
  const rest = m ? m[2] : "";

  return (
    <section className={styles.section} aria-labelledby="studio-heading">
      <div className={`container ${styles.grid}`}>
        <Reveal className={styles.inner}>
          <span className={styles.eyebrow}>
            <span aria-hidden="true" />
            Who we are
          </span>
          <h2 id="studio-heading" className={styles.statement}>
            {statement}
          </h2>
          {rest && <p className={styles.rest}>{rest}</p>}
          <Link href="/about" className={styles.link}>
            {linkLabel} <span aria-hidden="true">→</span>
          </Link>
        </Reveal>

        <Reveal className={styles.imageWrap} delay={100}>
          <LogoMark className={styles.mark} />
        </Reveal>
      </div>
    </section>
  );
}
