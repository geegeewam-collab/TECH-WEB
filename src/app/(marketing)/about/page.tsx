import type { Metadata } from "next";
import { getHomeContent } from "@/lib/content";
import ContactBand from "@/components/home/ContactBand";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Geegee Co is a Nairobi company that builds products, for clients and for the world.",
};

export const revalidate = 60;

export default async function AboutPage() {
  const home = await getHomeContent();

  return (
    <main className={styles.page}>
      <section className={`container ${styles.hero}`}>
        <span className="eyebrow">About</span>
        <h1 className={styles.headline}>
          <span>A Nairobi company</span>
          <span>that builds for clients,</span>
          <span>
            and for <em>the world.</em>
          </span>
        </h1>
      </section>

      <section className={`container ${styles.body}`}>
        <p className={styles.text}>
          We design and build digital products for clients across payments,
          tourism and the creative world. We also launch and run products of
          our own, so we know what it takes to make one work long after it
          ships.
        </p>
      </section>

      <ContactBand contactBand={home.contactBand} />
    </main>
  );
}
