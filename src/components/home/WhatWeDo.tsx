import type { HomeContent } from "@/content/types";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import styles from "./WhatWeDo.module.css";

export default function WhatWeDo({
  whatWeDo,
}: {
  whatWeDo: HomeContent["whatWeDo"];
}) {
  const { sectionLine, pillars } = whatWeDo;

  return (
    <section className={styles.section} aria-labelledby="what-heading">
      <div className={`container ${styles.inner}`}>
        <Reveal>
          <SectionLabel>What we do</SectionLabel>
          <h2 id="what-heading" className={styles.line}>
            {sectionLine}
          </h2>
        </Reveal>

        <ul className={styles.pillars}>
          {pillars.map((pillar, i) => (
            <Reveal as="li" key={pillar.name} delay={i * 90} className={styles.pillar}>
              <span className={styles.index}>
                {String(i + 1).padStart(2, "0")}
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
