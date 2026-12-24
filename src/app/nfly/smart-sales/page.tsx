import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import NflyNav from "../nav";
import NflyFooter from "../footer";
import Packages from "./packages";
import callList from "../../../../public/nfly/call-list.jpg";
import customerPage from "../../../../public/nfly/customer-page.jpg";
import styles from "./page.module.css";

const description =
  "One card for each sales agent. One list of who to call. Up to 6 months free.";

export const metadata: Metadata = {
  title: { absolute: "Smart Sales — NFLY" },
  description,
  openGraph: {
    title: "Smart Sales by NFLY",
    description,
    images: ["https://nfly.geegee.co.ke/nfly/demo-share.jpg"],
  },
};

const STEPS = [
  ["Tap", "The customer taps the card."],
  ["Number", "They leave their number."],
  ["Call", "You see who to call first."],
];

const INCLUDED = [
  "Your colour and logo",
  "Your own questions",
  "Agents confirmed by you",
  "Best leads first",
  "Follow-up reminders",
  "Results by agent",
];

const QUESTIONS = [
  ["Do customers need an app?", "No."],
  ["What if an agent leaves?", "Their card stops working. You keep the leads."],
  ["What if there is no internet?", "The code on the back still saves the contact."],
];

export default function SmartSalesPage() {
  return (
    <>
      <NflyNav />

      <section className={styles.hero}>
        <div className={styles.shapes} aria-hidden="true">
          <i className={styles.pale} />
          <i className={styles.navy} />
          <i className={styles.orange} />
        </div>
        <div className={styles.heroInner}>
          <div className={styles.words}>
            <span className={styles.when}>Available January 2027</span>
            <h1>
              Smart <span>Sales</span>
            </h1>
            <p>Every agent gets a card. You get a list of who to call.</p>
            <div className={styles.actions}>
              <a href="/demo" className={styles.primary}>
                Try the demo
              </a>
              <a href="#packages" className={styles.outline}>
                See packages
              </a>
            </div>
          </div>
          <div className={styles.cards} role="img" aria-label="A blue NFLY card with an agent's name and role">
            <svg className={styles.signal} viewBox="0 0 400 400">
              <circle cx="200" cy="200" r="95" />
              <circle cx="200" cy="200" r="130" />
              <circle cx="200" cy="200" r="165" />
              <circle cx="200" cy="200" r="198" />
            </svg>
            <div className={styles.cardBack} />
            <div className={styles.cardFront}>
              <b>NFLY.</b>
              <span>
                Neema Wanjiku
                <small>Senior Loan Officer</small>
              </span>
              <svg viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="7" />
                <circle cx="24" cy="24" r="14" />
                <circle cx="24" cy="24" r="21" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.steps}>
        <div className={styles.stepsInner}>
          <ol>
            {STEPS.map(([name, what]) => (
              <li key={name}>
                <h2>{name}</h2>
                <p>{what}</p>
              </li>
            ))}
          </ol>
          <div className={styles.phones}>
            <Image src={customerPage} alt="An agent's page on a phone, with a save contact button" sizes="280px" />
            <Image src={callList} alt="The manager's list of leads, each with a call button" sizes="280px" />
            <small>Sample data</small>
          </div>
        </div>
      </section>

      <Packages />

      <section className={styles.more}>
        <div className={styles.inner}>
          <div>
            <h2>Always included</h2>
            <ul>
              {INCLUDED.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Questions</h2>
            {QUESTIONS.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
            <Link href="/contact" className={styles.textLink}>
              Ask us
            </Link>
          </div>
        </div>
      </section>

      <NflyFooter />
    </>
  );
}
