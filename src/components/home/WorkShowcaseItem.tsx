"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import type { Project } from "@/content/types";
import StandInScreen from "./StandInScreen";
import styles from "./SelectedWork.module.css";

type Props = {
  project: Project;
  index: number;
  total: number;
};

const STAND_IN_COUNT = 3;

export default function WorkShowcaseItem({ project, index, total }: Props) {
  const ref = useRef<HTMLElement>(null);
  const screens = project.screens?.filter(Boolean) ?? [];
  const count = screens.length || STAND_IN_COUNT;

  // scroll progress through this pinned block → CSS var --p (0..1)
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const host = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `${project.slug}`;

  return (
    <article
      ref={ref}
      className={styles.item}
      style={{ "--n": count } as CSSProperties}
      aria-labelledby={`work-${project.slug}`}
    >
      <div className={styles.sticky}>
        <div className={`container ${styles.grid}`}>
          <div className={styles.text}>
            <span className={styles.count}>
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <h3 id={`work-${project.slug}`} className={styles.name}>
              {project.name}
            </h3>
            <p className={styles.outcome}>{project.outcome}</p>
            <ul className={styles.tags}>
              {project.tags.map((t) => (
                <li key={t} className={styles.tag}>
                  {t}
                </li>
              ))}
            </ul>
            <Link href={`/work/${project.slug}`} className={styles.caseLink}>
              View the case <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className={styles.device} aria-hidden="true">
            <div className={styles.chrome}>
              <span className={styles.dots}>
                <i />
                <i />
                <i />
              </span>
              <span className={styles.url}>{host}</span>
            </div>
            <div className={styles.viewport}>
              <div className={styles.strip}>
                {screens.length > 0
                  ? screens.map((src, i) => (
                      <div key={src} className={styles.screen}>
                        <Image
                          src={src}
                          alt=""
                          fill
                          sizes="(max-width: 760px) 100vw, 60vw"
                          className={styles.screenImg}
                          priority={index === 0 && i === 0}
                        />
                      </div>
                    ))
                  : Array.from({ length: STAND_IN_COUNT }, (_, i) => (
                      <div key={i} className={styles.screen}>
                        <StandInScreen variant={i} />
                      </div>
                    ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
