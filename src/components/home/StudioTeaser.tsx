import Link from "next/link";
import { home } from "@/content/home";
import Reveal from "@/components/Reveal";
import styles from "./StudioTeaser.module.css";

export default function StudioTeaser() {
  const { body, linkLabel } = home.studioTeaser;

  return (
    <section className={styles.section} aria-labelledby="studio-heading">
      <div className={`container ${styles.inner}`}>
        <Reveal>
          <p className="eyebrow">The studio</p>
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
