import Link from "next/link";
import type { HomeContent } from "@/content/types";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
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
        <Reveal className={styles.revealInner}>
          <SectionLabel>Get in touch</SectionLabel>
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
