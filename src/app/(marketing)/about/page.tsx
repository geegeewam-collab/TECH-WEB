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
        <span className="eyebrow">A little about us</span>
        <h1 className={styles.headline}>
          <span>We build</span>
          <span>what&apos;s <em>next.</em></span>
        </h1>
      </section>

      <section className={`container ${styles.body}`}>
        <p className={styles.text}>
          We are GeeGee Co., an independent technology company based in Nairobi, Kenya. We make our own products, build useful digital tools and help businesses turn good ideas into working technology.
        </p>
        <p className={styles.text}>
          Some of our work starts with our own ideas. Some starts with a challenge from a partner. Either way, we care about making something useful, making it well and making it work in the real world.
        </p>
      </section>

      <ContactBand contactBand={home.contactBand} />
    </main>
  );
}
