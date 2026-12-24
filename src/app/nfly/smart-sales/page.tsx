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
  "One card for each sales agent. Customers tap it to save the contact or leave their number, and your manager sees who to call first. From 10 agents, with up to 6 months free.";

export const metadata: Metadata = {
  title: { absolute: "Smart Sales — NFLY" },
  description,
  openGraph: {
    title: "Smart Sales by NFLY",
    description,
    images: ["https://nfly.geegee.co.ke/nfly/demo-share.jpg"],
  },
};

const INCLUDED = [
  ["A page for every agent", "Photo, services, call, WhatsApp and save contact, in your company's colour and logo."],
  ["Your own questions", "Ask what matters before the call, such as the loan amount or the type of business."],
  ["Proof that they work for you", "Once we have checked your company, each page shows that you confirm the agent. It ends when you mark them as left."],
  ["Who to call first", "Leads are put in order by interest, deal size and how long they have waited."],
  ["Follow-up reminders", "A lead stays on the list until someone marks it sold or lost."],
  ["Results by agent", "See who meets customers, who brings in numbers and what turns into sales."],
  ["Works without internet", "The code on the back saves the contact offline. Agents can also save a lead offline and send it later."],
  ["Lost card, switched off", "Turn a card off in seconds. The customer list stays with your company."],
];

const NEXT = [
  ["We call you", "Within one working day, to learn how your team sells."],
  ["We check your company", "Customers will trust your agents because of this check, so we do it for everyone."],
  ["You pay the deposit", "Half the price of the cards. We send the bill after the call."],
  ["You approve the design", "Then we print, write and test every card."],
  ["Your cards go live", "You pay the balance, and your free months start that day."],
];

const QUESTIONS = [
  ["Do customers need an app?", "No. They hold the card to their phone and the page opens. If a phone cannot read the card, they scan the code on the back."],
  ["What happens when an agent leaves?", "Mark them as left and the card stops working. Their leads stay with you. A new agent needs a new card, because the name is printed on it."],
  ["What happens after the free months?", "You get one bill every 3 months for all your agents. We remind you before the first one."],
  ["Can we add agents later?", "Yes. Order more cards at the same price."],
  ["Who owns the leads?", "You do. We never sell them or share them with other companies."],
];

export default function SmartSalesPage() {
  return (
    <>
      <NflyNav />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div>
            <h1>Your agents meet customers every day. Keep the leads.</h1>
            <p>
              Give each agent one card. Customers tap it to save the contact or
              leave their number, and your manager sees who to call first.
            </p>
            <div className={styles.actions}>
              <a href="#packages" className={styles.primary}>
                See packages
              </a>
              <a href="/demo" className={styles.onDark}>
                Try the demo
              </a>
            </div>
            <p className={styles.start}>First companies start in January 2027.</p>
          </div>
          <div className={styles.phones}>
            <Image src={customerPage} alt="An agent's page on a phone: photo, name, a save contact button and a note that the company confirms she works there" priority sizes="280px" />
            <Image src={callList} alt="The manager's list of leads, best first, each with the amount and a call button" priority sizes="280px" />
          </div>
        </div>
        <p className={styles.heroNote}>Real screens with made-up people.</p>
      </section>

      <section className={styles.steps}>
        <div className={styles.inner}>
          <h2>From a meeting to a phone call</h2>
          <ol>
            <li>
              <h3>The customer taps</h3>
              <p>The agent&apos;s page opens on their phone. No app, and no location pop-up.</p>
            </li>
            <li>
              <h3>They leave a number</h3>
              <p>They ask for a call back, answer your questions and say how much they need.</p>
            </li>
            <li>
              <h3>Your team calls</h3>
              <p>The lead is on your dashboard, with the reason to call and a button to do it.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className={styles.included}>
        <div className={styles.inner}>
          <h2>In every package</h2>
          <dl>
            {INCLUDED.map(([name, what]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Packages />

      <section className={styles.next}>
        <div className={styles.inner}>
          <h2>What happens after you apply</h2>
          <ol>
            {NEXT.map(([name, what], i) => (
              <li key={name}>
                <b>{i + 1}</b>
                <div>
                  <h3>{name}</h3>
                  <p>{what}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.questions}>
        <div className={styles.inner}>
          <h2>Questions</h2>
          <div>
            {QUESTIONS.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
            <p className={styles.small}>
              Something else? <Link href="/contact">Talk to us</Link>.
            </p>
          </div>
        </div>
      </section>

      <NflyFooter />
    </>
  );
}
