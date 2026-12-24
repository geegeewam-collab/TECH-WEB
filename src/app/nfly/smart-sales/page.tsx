import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import NflyNav from "../nav";
import NflyFooter from "../footer";
import { Card, Phone, Row } from "../parts";
import Packages from "./packages";
import customerPage from "../../../../public/nfly/customer-page.jpg";
import parts from "../parts.module.css";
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

const LEADS = [
  ["Ann Wairimu", "Came back", "KSh 300,000"],
  ["Francis Gitau", "Qualified", "KSh 80,000"],
  ["Rose Atieno", "Saved the contact", "KSh 50,000"],
];
const FEATURES = [
  { icon: "card", title: "One card, always current", text: "Change a number or role once. The next tap shows it.", href: "/demo#team" },
  { icon: "chart", title: "Leads that don't get lost", text: "Every number joins your list, with a reminder to call.", href: "/demo#leads" },
  { icon: "team", title: "See how your team performs", text: "Taps, leads and sales for each agent.", href: "/demo#performance" },
  { icon: "tap", title: "Tap or scan", text: "Most phones tap. The rest scan the code on the back.", href: "/demo#card" },
] as const;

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
            <i className={parts.rule} />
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
          <div className={styles.cards}>
            <Card signal />
          </div>
        </div>
      </section>

      <section className={styles.sees}>
        <svg className={styles.facets} viewBox="0 0 600 1000" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 60L420 330V720L0 440Z" fill="#0878d5" />
          <path d="M0 440L420 720L0 760Z" fill="#07518f" />
          <path d="M0 760L300 520L290 850Z" fill="#031525" />
          <path d="M0 890L400 965L0 1000Z" fill="#ff7a00" />
        </svg>
        <div className={styles.seesInner}>
          <Phone screen={customerPage} alt="An agent's page: photo, name, role and a save contact button" />
          <div className={styles.seesWords}>
            <h2>A profile that makes your team easy to reach.</h2>
            <p>One tap opens your agent&apos;s page. The customer can save, call or WhatsApp.</p>
          </div>
        </div>
      </section>

      <section className={styles.list}>
        <div className={styles.listInner}>
          <div>
            <h2>A list that tells you who to call.</h2>
            <a href="/demo" className={styles.outline}>
              Try the demo
            </a>
          </div>
          <figure>
            <p>
              17 people are waiting. They asked for
              <b>KSh 1,040,000</b>
            </p>
            <ol>
              {LEADS.map(([name, why, amount]) => (
                <li key={name}>
                  <div>
                    <b>{name}</b>
                    <span>{why}</span>
                  </div>
                  <strong>{amount}</strong>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 3h4l2 5-2.500 2a12 12 0 0 0 5.500 5.500L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />
                  </svg>
                </li>
              ))}
            </ol>
            <figcaption>Sample data</figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.features}>
        <div className={styles.featuresInner}>
          <h2 className={parts.title}>Built for how sales teams actually work.</h2>
          <ul className={parts.rows}>
            {FEATURES.map((f) => (
              <Row key={f.title} {...f} />
            ))}
          </ul>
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
