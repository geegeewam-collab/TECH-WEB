"use client";

import { startTransition, useActionState, useState } from "react";
import {
  CARD_PRICE,
  clampCards,
  ksh,
  MAX_CARDS,
  MIN_CARDS,
  PACKAGES,
  quote,
  QUARTER_PRICE,
} from "@/lib/nfly/pricing";
import { applyForCards, type Application, type ApplyState } from "./actions";
import styles from "./page.module.css";

const WHATSAPP = "254187133944";
const EMAIL = "griffins@geegee.co.ke";
const months = (n: number) => (n === 1 ? "1 month" : `${n} months`);

function summary(a: Application) {
  const q = quote(a.cards);
  return [
    "Smart Sales application",
    `Company: ${a.company}`,
    `Name: ${a.person}`,
    `Phone: ${a.phone}`,
    `Email: ${a.email}`,
    ...(a.sells ? [`We sell: ${a.sells}`] : []),
    `Package: ${q.pack.name}, ${q.cards} cards`,
    `Deposit: ${ksh(q.deposit)} of ${ksh(q.cardTotal)}`,
    `After ${months(q.pack.freeMonths)} free: ${ksh(q.quarterly)} every 3 months`,
  ].join("\n");
}

export default function Packages() {
  const [typed, setTyped] = useState("20");
  const cards = clampCards(Number(typed));
  const q = quote(cards);
  const [state, action, busy] = useActionState<ApplyState, FormData>(
    applyForCards,
    { status: "idle" },
  );

  function choose(n: number) {
    setTyped(String(n));
    document.getElementById("plan")?.scrollIntoView({ block: "start" });
  }

  return (
    <>
      <section className={styles.packs} id="packages">
        <div className={styles.inner}>
          <h2>More agents, more months free</h2>
          <p className={styles.lead}>
            Every package has everything Smart Sales does. Cards are{" "}
            {ksh(CARD_PRICE)} each. After your free months, it is{" "}
            {ksh(QUARTER_PRICE)} per agent every 3 months. That is less than{" "}
            {ksh(300)} a month.
          </p>
          <div className={styles.packGrid}>
            {PACKAGES.map((p) => (
              <article
                key={p.name}
                className={p.name === "Scale" ? styles.packBold : styles.pack}
              >
                <h3>{p.name}</h3>
                <p>{p.size}</p>
                <p className={styles.free}>
                  <b>{p.freeMonths}</b>
                  <span>{p.freeMonths === 1 ? "month" : "months"} free</span>
                </p>
                <ul>
                  {p.extras.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                {p.note && <p className={styles.packNote}>{p.note}</p>}
                <button type="button" onClick={() => choose(p.from)}>
                  Choose {p.name}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.plan} id="plan">
        <div className={styles.inner}>
          <h2>Your price, worked out</h2>
          <div className={styles.planGrid}>
            <div>
              <label className={styles.count}>
                <span>How many agents need a card?</span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={MIN_CARDS}
                  max={MAX_CARDS}
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  onBlur={() => setTyped(String(cards))}
                />
              </label>
              <input
                type="range"
                aria-label="Number of cards"
                min={MIN_CARDS}
                max={100}
                value={Math.min(cards, 100)}
                onChange={(e) => setTyped(e.target.value)}
                className={styles.range}
              />
              <p className={styles.small}>
                From {MIN_CARDS} to {MAX_CARDS.toLocaleString("en-KE")} cards.
                Need fewer, or one for yourself? <a href="/contact">Ask us</a>.
              </p>

              <dl className={styles.sums} aria-live="polite">
                <div className={styles.sumBig}>
                  <dt>Your package</dt>
                  <dd>{q.pack.name}</dd>
                </div>
                <div>
                  <dt>
                    {q.cards} cards at {ksh(CARD_PRICE)}
                  </dt>
                  <dd>{ksh(q.cardTotal)}</dd>
                </div>
                <div>
                  <dt>Deposit, after we call you</dt>
                  <dd>{ksh(q.deposit)}</dd>
                </div>
                <div>
                  <dt>Balance, before your cards go live</dt>
                  <dd>{ksh(q.balance)}</dd>
                </div>
                <div>
                  <dt>Then, every 3 months</dt>
                  <dd>{ksh(q.quarterly)}</dd>
                </div>
              </dl>

              <h3 className={styles.yearTitle}>Your first 12 months</h3>
              <div
                className={styles.year}
                role="img"
                aria-label={`${months(q.pack.freeMonths)} free, then ${ksh(q.quarterly)} at the start of month ${q.billMonths.join(", ")}`}
              >
                <span
                  className={styles.yearFree}
                  style={{ gridColumn: `span ${q.pack.freeMonths}` }}
                >
                  Free
                </span>
                {q.billMonths.map((m) => (
                  <span
                    key={m}
                    style={{ gridColumn: `span ${Math.min(3, 13 - m)}` }}
                  >
                    {q.quarterly.toLocaleString("en-KE")}
                  </span>
                ))}
                {Array.from({ length: 12 }, (_, i) => (
                  <i key={i}>{i + 1}</i>
                ))}
              </div>
              <p className={styles.small}>
                Total for year one, cards included:{" "}
                <strong>{ksh(q.firstYear)}</strong>. The agreement is for 12
                months. Amounts are in Kenyan shillings.
              </p>
            </div>

            <div className={styles.apply} id="apply">
              {state.status === "saved" && state.application ? (
                <div role="status">
                  <h3>Application sent</h3>
                  <p>
                    Thank you, {state.application.person.split(" ")[0]}. We will
                    call {state.application.phone} within one working day.
                  </p>
                  <a
                    className={styles.primary}
                    href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(summary(state.application))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Send a copy on WhatsApp
                  </a>
                </div>
              ) : state.status === "send" && state.application ? (
                <div role="status">
                  <h3>One more step</h3>
                  <p>
                    Your application is ready but has not reached us yet. Send
                    it on WhatsApp or by email, and we will call you within one
                    working day.
                  </p>
                  <a
                    className={styles.primary}
                    href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(summary(state.application))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Send on WhatsApp
                  </a>
                  <a
                    className={styles.secondary}
                    href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Smart Sales application, ${state.application.company}`)}&body=${encodeURIComponent(summary(state.application))}`}
                  >
                    Send by email
                  </a>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    // Submitted by hand so that a mistake never clears what was typed.
                    e.preventDefault();
                    const data = new FormData(e.currentTarget);
                    startTransition(() => action(data));
                  }}
                >
                  <h3>Apply for {q.cards} cards</h3>
                  <p>You pay nothing now. We call you first.</p>
                  <input type="hidden" name="cards" value={q.cards} />
                  <label>
                    Company
                    <input name="company" required maxLength={120} autoComplete="organization" />
                  </label>
                  <label>
                    Your name
                    <input name="person" required maxLength={100} autoComplete="name" />
                  </label>
                  <label>
                    Phone number
                    <input name="phone" type="tel" required maxLength={30} autoComplete="tel" />
                  </label>
                  <label>
                    Work email
                    <input name="email" type="email" required maxLength={160} autoComplete="email" />
                  </label>
                  <label>
                    What does your team sell? (optional)
                    <input name="sells" maxLength={300} />
                  </label>
                  <label className={styles.trap} aria-hidden="true">
                    Website
                    <input name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                  {state.status === "error" && (
                    <p role="alert" className={styles.error}>
                      {state.message}
                    </p>
                  )}
                  <button className={styles.primary} disabled={busy}>
                    {busy ? "Sending" : "Send my application"}
                  </button>
                  <p className={styles.small}>
                    We use these details only to talk to you about NFLY.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
