import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  getAllProjects,
  getVentures,
  getHomeContent,
} from "@/lib/content";
import type { Project, Venture, WorkStatus } from "@/content/types";
import Reveal from "@/components/Reveal";
import ContactBand from "@/components/home/ContactBand";
import WorkStrip, { type StripItem } from "./WorkStrip";
import styles from "./work.module.css";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Products Geegee Co has built for clients, and products we launch and run ourselves — from Nairobi, for the world.",
};

export const revalidate = 60;

const statusLabel: Record<WorkStatus, string> = {
  live: "Live",
  "in-development": "In development",
  "coming-soon": "Coming soon",
};

const pad = (n: number) => String(n).padStart(2, "0");

// panel colourways — black, orange, cream
const panels = ["panelBlack", "panelOrange", "panelCream"] as const;

function Case({ project, index }: { project: Project; index: number }) {
  const [main, second] = project.screens ?? [];
  const palette = panels[index % panels.length];

  return (
    <Reveal as="article" className={styles.case}>
      <Link
        href={`/work/${project.slug}`}
        className={`${styles.panel} ${styles[palette]}`}
        aria-label={`${project.name} — view case study`}
      >
        <div className={styles.panelInfo}>
          <div className={styles.panelTop}>
            <span className={styles.index}>{pad(index + 1)}</span>
            <span className={styles.chip}>
              <span className={styles.dot} aria-hidden="true" />
              {statusLabel[project.status]}
            </span>
          </div>

          <h2 className={styles.name}>{project.name}</h2>
          <p className={styles.outcome}>{project.outcome}</p>

          <ul className={styles.tags}>
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <span className={styles.pill}>
            View case study
            <span aria-hidden="true">→</span>
          </span>
        </div>

        <div className={styles.stage} aria-hidden="true">
          {main && (
            <div className={styles.screenMain}>
              <Image
                src={main}
                alt=""
                fill
                sizes="(max-width: 900px) 90vw, 44vw"
                style={{ objectFit: "cover" }}
              />
            </div>
          )}
          {second && (
            <div className={styles.screenSecond}>
              <Image
                src={second}
                alt=""
                fill
                sizes="(max-width: 900px) 50vw, 24vw"
                style={{ objectFit: "cover" }}
              />
            </div>
          )}
        </div>
      </Link>
    </Reveal>
  );
}

function ProductRow({ venture, index }: { venture: Venture; index: number }) {
  const body = (
    <>
      <span className={styles.rowIndex}>{pad(index + 1)}</span>
      <h3 className={styles.rowName}>{venture.name}</h3>
      <p className={styles.rowWhat}>{venture.what}</p>
      <span className={styles.rowMeta}>
        <span className={styles.rowStatus}>
          <span className={styles.rowDot} aria-hidden="true" />
          {statusLabel[venture.status]}
        </span>
        {venture.url && (
          <span className={styles.rowArrow} aria-hidden="true">
            ↗
          </span>
        )}
      </span>
    </>
  );

  return (
    <li>
      <Reveal delay={index * 70}>
        {venture.url ? (
          <a
            href={venture.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.row} ${styles.rowLink}`}
            aria-label={`${venture.name} — opens in a new tab`}
          >
            {body}
          </a>
        ) : (
          <div className={styles.row}>{body}</div>
        )}
      </Reveal>
    </li>
  );
}

const marqueeWords = ["Built here", "Built different"];

export default async function WorkPage() {
  const [projects, ventures, home] = await Promise.all([
    getAllProjects(),
    getVentures(),
    getHomeContent(),
  ]);

  // interleave screens across projects: A1, B1, A2, B2 …
  const stripItems: StripItem[] = [];
  const maxScreens = Math.max(0, ...projects.map((p) => p.screens?.length ?? 0));
  for (let s = 0; s < maxScreens; s++) {
    for (const p of projects) {
      const src = p.screens?.[s];
      if (src) {
        stripItems.push({
          href: `/work/${p.slug}`,
          src,
          name: p.name,
          tag: p.tags[0] ?? "",
        });
      }
    }
  }

  return (
    <main className={styles.page}>
      {/* --- Hero: one giant word --- */}
      <section className={styles.hero}>
        <div className={styles.heroWord}>
          <h1 className={styles.giant} aria-label="Work">
            {"Work".split("").map((ch, i) => (
              <span
                key={i}
                className={styles.letter}
                style={{ animationDelay: `${0.05 + i * 0.09}s` }}
                aria-hidden="true"
              >
                {ch}
              </span>
            ))}
          </h1>

          <div className={styles.badge} aria-hidden="true">
            <svg viewBox="0 0 120 120" className={styles.badgeRing}>
              <defs>
                <path
                  id="badge-circle"
                  d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
                />
              </defs>
              <text>
                <textPath href="#badge-circle" textLength="270" lengthAdjust="spacing">
                  Scroll to explore ✦ Scroll to explore ✦{" "}
                </textPath>
              </text>
            </svg>
            <span className={styles.badgeArrow}>↓</span>
          </div>
        </div>

        <p className={styles.lede}>
          Proof, not promises — products we&apos;ve built for clients, and
          products we run ourselves.
        </p>
      </section>

      {/* --- Gallery strip --- */}
      {stripItems.length > 0 && <WorkStrip items={stripItems} />}

      {/* --- Marquee --- */}
      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {[0, 1, 2, 3].map((k) => (
            <span key={k} className={styles.marqueeGroup}>
              {marqueeWords.map((w) => (
                <span key={w}>
                  {w} <i>✦</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* --- 01 · Client work --- */}
      <section id="client-work" className={styles.work}>
        <div className={`container ${styles.sectionLabel}`}>
          <span>01</span>
          <span>Built for clients</span>
          <i aria-hidden="true" />
          <span className={styles.count}>{pad(projects.length)}</span>
        </div>
        <div className={`container ${styles.cases}`}>
          {projects.map((project, i) => (
            <Case key={project.slug} project={project} index={i} />
          ))}
        </div>
      </section>

      {/* --- 02 · Products we run --- */}
      {ventures.length > 0 && (
        <section id="products" className={styles.band}>
          <span className={styles.ring} aria-hidden="true" />
          <div className={`container ${styles.bandInner}`}>
            <div className={styles.bandLabel}>
              <span>02</span>
              <span>Built by us</span>
              <i aria-hidden="true" />
              <span className={styles.count}>{pad(ventures.length)}</span>
            </div>
            <Reveal>
              <h2 className={styles.bandHeadline}>
                Built for the <em>world.</em>
              </h2>
              <p className={styles.bandSub}>
                Products of our own — launched, run and backed by us, open to
                anyone.
              </p>
            </Reveal>

            <ul className={styles.rows}>
              {ventures.map((venture, i) => (
                <ProductRow key={venture.slug} venture={venture} index={i} />
              ))}
            </ul>
          </div>
        </section>
      )}

      <ContactBand contactBand={home.contactBand} />
    </main>
  );
}
