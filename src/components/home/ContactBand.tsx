import Link from "next/link";
import { home } from "@/content/home";
import Reveal from "@/components/Reveal";
import styles from "./ContactBand.module.css";

export default function ContactBand() {
  const { line, ctaLabel, ctaHref } = home.contactBand;

  return (
    <section className={styles.section} aria-labelledby="contact-band-heading">
      <div className={`container tick ${styles.inner}`}>
        <Reveal>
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
