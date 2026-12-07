import Link from "next/link";
import type { HomeContent } from "@/content/types";
import Reveal from "@/components/Reveal";
import styles from "./ContactBand.module.css";

export default function ContactBand({
  contactBand,
}: {
  contactBand: HomeContent["contactBand"];
}) {
  const { line, ctaLabel, ctaHref } = contactBand;

  return (
    <section className={styles.section} aria-labelledby="contact-band-heading">
      <div className={`container ${styles.inner}`}>
        <Reveal>
          <span className={styles.eyebrow}>Let&apos;s build</span>
          <h2 id="contact-band-heading" className={styles.line}>
            {line}
          </h2>
          <Link href={ctaHref} className={styles.cta}>
            {ctaLabel} <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
