import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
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

function Phone({ screen, alt }: { screen: StaticImageData; alt: string }) {
  return (
    <figure className={styles.phone}>
      <div>
        <Image src={screen} alt={alt} sizes="340px" />
      </div>
      <figcaption>Sample data</figcaption>
    </figure>
  );
}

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
            <i className={styles.rule} />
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
        <ol className={styles.inner}>
          {STEPS.map(([name, what]) => (
            <li key={name}>
              <h2>{name}</h2>
              <p>{what}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.sees}>
        <svg className={styles.facets} viewBox="0 0 600 1000" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="facet" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#12c4ee" />
              <stop offset="1" stopColor="#0878d5" />
            </linearGradient>
          </defs>
          <path d="M0 60L420 330V720L0 440Z" fill="url(#facet)" />
          <path d="M0 440L420 720L0 760Z" fill="#07518f" />
          <path d="M0 760L300 520L290 850Z" fill="#031525" />
          <path d="M0 890L400 965L0 1000Z" fill="#ff7a00" />
        </svg>
        <div className={styles.seesInner}>
          <Phone screen={customerPage} alt="An agent's page: photo, name, role and a save contact button" />
          <div className={styles.seesWords}>
            <span className={styles.label}>What your customer sees</span>
            <h2>
              A profile that makes your team <span>easy to reach.</span>
            </h2>
            <i className={styles.rule} />
            <p>One tap opens your agent&apos;s page. The customer can save, call or WhatsApp.</p>
            <div className={styles.note}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 10a4 4 0 0 1 0 4M10 8a8 8 0 0 1 0 8M14 6a12 12 0 0 1 0 12M18 4a16 16 0 0 1 0 16" />
              </svg>
              <span>
                No lost business cards.
                <br />
                No typing numbers.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.sees} ${styles.manager}`}>
        <div className={styles.shapes} aria-hidden="true">
          <i className={styles.pale} />
          <i className={styles.blue} />
        </div>
        <div className={styles.seesInner}>
          <div className={styles.seesWords}>
            <span className={styles.label}>What you see</span>
            <h2>
              A list that tells you <span>who to call.</span>
            </h2>
            <i className={styles.rule} />
            <p>Best leads at the top. Call or WhatsApp in one tap.</p>
            <a href="/demo" className={styles.outline}>
              Try the demo
            </a>
          </div>
          <Phone screen={callList} alt="The manager's list of leads, each with a call button" />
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
