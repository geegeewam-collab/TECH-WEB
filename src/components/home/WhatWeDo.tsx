import { home } from "@/content/home";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import styles from "./WhatWeDo.module.css";

export default function WhatWeDo() {
  const { sectionLine, pillars } = home.whatWeDo;

  return (
    <section className={styles.section} aria-labelledby="what-heading">
      <div className={`container tick ${styles.inner}`}>
        <Reveal>
          <SectionLabel index="02">What we do</SectionLabel>
          <h2 id="what-heading" className={styles.line}>
            {sectionLine}
          </h2>
        </Reveal>

        <ul className={styles.pillars}>
          {pillars.map((pillar, i) => (
            <Reveal as="li" key={pillar.name} delay={i * 90} className={styles.pillar}>
              <span className={styles.index}>
                {String(i + 1).padStart(2, "0")} / {pillar.name.toUpperCase()}
              </span>
              <h3 className={styles.name}>{pillar.name}</h3>
              <p className={styles.outcome}>{pillar.outcome}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
