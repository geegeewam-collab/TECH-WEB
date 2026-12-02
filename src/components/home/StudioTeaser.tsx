import Link from "next/link";
import { home } from "@/content/home";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import styles from "./StudioTeaser.module.css";

export default function StudioTeaser() {
  const { body, linkLabel } = home.studioTeaser;

  return (
    <section className={styles.section} aria-labelledby="studio-heading">
      <div className="container tick">
        <Reveal className={styles.inner}>
          <SectionLabel index="05">The studio</SectionLabel>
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
