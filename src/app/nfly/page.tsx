import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import NflyNav from "./nav";
import NflyFooter from "./footer";
import { Card, Phone, Row } from "./parts";
import { CARD_PRICE, QUARTER_PRICE, ksh } from "@/lib/nfly/pricing";
import customerPage from "../../../public/nfly/customer-page.jpg";
import parts from "./parts.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "NFLY — Connecting possibilities" },
  description:
    "NFLY makes cards and tags that open the right page with one tap. First product: Smart Sales, for field sales teams in Kenya.",
};

const USES = [
  { icon: "card", title: "Sales", text: "Each agent's card brings you leads to call.", href: "/smart-sales" },
  { icon: "bell", title: "Hospitality", text: "Menus, orders and reviews from the table.", note: "Coming later" },
  { icon: "door", title: "Access", text: "One tap at the door, in place of keycards.", note: "Coming later" },
  { icon: "pay", title: "Payments", text: "Customers tap to pay, wherever you sell.", note: "Coming later" },
] as const;

const PRICES = [
  [ksh(CARD_PRICE), "for each card"],
  [ksh(QUARTER_PRICE), "for each agent, every 3 months"],
  ["Up to 6 months", "free at the start"],
];

export default function NflyHomePage() {
  return (
    <>
      <NflyNav />

      <section className={styles.hero}>
        <Image src="/nfly/hero.png" alt="" fill priority className={styles.heroBg} sizes="100vw" />
        <div className={styles.heroOverlay} />
        <div className={styles.heroInner}>
          <h1 className={styles.heroTitle}>Connecting possibilities.</h1>
          <p className={styles.heroSub}>One tap opens the right page. No app.</p>
          <div className={styles.heroActions}>
            <Link href="/smart-sales" className={parts.primary}>
              See Smart Sales
            </Link>
            <Link href="/contact" className={parts.outline}>
              Contact us
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.reason}>
        <svg className={styles.sweep} viewBox="0 0 600 1000" preserveAspectRatio="none" aria-hidden="true">
          <path d="M600 0H250C130 260 180 560 600 760Z" fill="#0878d5" />
          <path d="M600 120C380 300 300 640 600 1000Z" fill="#031525" />
          <path d="M600 690C500 780 470 880 500 1000H600Z" fill="#ff7a00" />
        </svg>
        <div className={styles.reasonInner}>
          <div>
            <h2 className={parts.title}>
              Your customers are already reaching for their phones. <span>Give them a reason to tap.</span>
            </h2>
            <p className={parts.text}>We make cards and tags that open the right page with one tap.</p>
          </div>
          <div className={styles.tapped}>
            <Phone right screen={customerPage} alt="An agent's page, opened by tapping a card" />
            <div className={styles.tapCard}>
              <Card />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.uses}>
        <div className={styles.usesInner}>
          <h2 className={parts.title}>
            One tap. <span>Infinite applications.</span>
          </h2>
          <ul className={parts.rows}>
            {USES.map((u) => (
              <Row key={u.title} {...u} />
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.spotlight}>
        <div className={styles.spotlightInner}>
          <div>
            <h2>Smart Sales</h2>
            <p>A card for every agent, in your colour with your logo. From January 2027.</p>
            <dl>
              {PRICES.map(([price, what]) => (
                <div key={what}>
                  <dt>{price}</dt>
                  <dd>{what}</dd>
                </div>
              ))}
            </dl>
            <Link href="/smart-sales#packages" className={parts.outline}>
              See packages
            </Link>
          </div>
          <div className={styles.spotlightCard}>
            <Card />
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.ctaInner}>
          <h2>Another idea for a tap?</h2>
          <Link href="/contact" className={parts.outline}>
            Tell us
          </Link>
        </div>
      </section>

      <NflyFooter />
    </>
  );
}
