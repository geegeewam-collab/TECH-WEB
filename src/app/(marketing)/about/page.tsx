import type { Metadata } from "next";
import { getHomeContent } from "@/lib/content";
import ContactBand from "@/components/home/ContactBand";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "Company",
  description:
    "GeeGee Co. is an independent technology company building products, platforms and systems from Nairobi, Kenya.",
};

export const revalidate = 60;

export default async function AboutPage() {
  const home = await getHomeContent();

  return (
    <main className={styles.page}>
      <section className={`container ${styles.hero}`}>
        <span className="eyebrow">The company</span>
        <h1 className={styles.headline}>
          <span>We build</span>
          <span>what&apos;s <em>next.</em></span>
        </h1>
      </section>

      <section className={`container ${styles.body}`}>
        <p className={styles.text}>
          GeeGee Co. is an independent technology company based in Nairobi,
          Kenya. We engineer products, platforms and connected systems that
          make businesses work better. We explore emerging technology, turn
          useful ideas into real products, and build the infrastructure
          businesses need to move forward.
        </p>
        <p className={styles.text}>
          Our own ventures are where we test our thinking. Selected client
          work is where we demonstrate that the same engineering discipline
          holds up in the real world.
        </p>
      </section>

      <ContactBand contactBand={home.contactBand} />
    </main>
  );
}
