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
  const sent = state.application;
  const whatsapp = sent
    ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(summary(sent))}`
    : "";

  function choose(n: number) {
    setTyped(String(n));
    document.getElementById("apply")?.scrollIntoView({ block: "start" });
  }

  return (
    <>
      <section className={styles.packs} id="packages">
        <div className={styles.inner}>
          <h2>Packages</h2>
          <p className={styles.lead}>
            {ksh(CARD_PRICE)} per card. Then {ksh(QUARTER_PRICE)} per agent,
            every 3 months.
          </p>
          <div className={styles.packGrid}>
            {PACKAGES.map((p, i) => (
              <article key={p.name} className={styles.pack}>
                {/* The package is drawn as the product: a stack of cards that grows. */}
                <div className={`${styles.stack} ${styles[`stack${i + 1}`]}`}>
                  <div className={styles.face}>
                    <h3>{p.name}</h3>
                    <svg viewBox="0 0 40 40" aria-hidden="true">
                      <path d="M12 14a10 10 0 0 1 0 12M18 10a17 17 0 0 1 0 20M24 6a24 24 0 0 1 0 28" />
                    </svg>
                    <p className={styles.free}>
                      <b>{p.freeMonths}</b>
                      {p.freeMonths === 1 ? "month" : "months"} free
                    </p>
                    <p className={styles.size}>{p.size}</p>
                  </div>
                </div>
                <ul>
                  {p.extras.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                  {p.note && <li className={styles.note}>{p.note}</li>}
                </ul>
                <button
                  type="button"
                  className={styles.outline}
                  onClick={() => choose(p.from)}
                  aria-label={`Choose ${p.name}`}
                >
                  Choose
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.apply} id="apply">
        <div className={styles.sheet}>
          <div className={styles.price}>
            <h2>How many cards?</h2>
            <div className={styles.stepper}>
              <button
                type="button"
                aria-label="Fewer cards"
                disabled={cards <= MIN_CARDS}
                onClick={() => setTyped(String(clampCards(cards - 1)))}
              >
                −
              </button>
              <input
                type="number"
                inputMode="numeric"
                aria-label="Number of cards"
                min={MIN_CARDS}
                max={MAX_CARDS}
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                onBlur={() => setTyped(String(cards))}
              />
              <button
                type="button"
                aria-label="More cards"
                disabled={cards >= MAX_CARDS}
                onClick={() => setTyped(String(clampCards(cards + 1)))}
              >
                +
              </button>
            </div>
            <dl aria-live="polite">
              <div>
                <dt>{q.cards} cards, {q.pack.name}</dt>
                <dd>{ksh(q.cardTotal)}</dd>
              </div>
              <div>
                <dt>Deposit, half</dt>
                <dd>{ksh(q.deposit)}</dd>
              </div>
              <div>
                <dt>First {months(q.pack.freeMonths)}</dt>
                <dd>Free</dd>
              </div>
              <div>
                <dt>Then every 3 months</dt>
                <dd>{ksh(q.quarterly)}</dd>
              </div>
            </dl>
          </div>

          <div className={styles.form}>
            {sent && state.status === "saved" ? (
              <div role="status">
                <h2>Application sent</h2>
                <p>We will call {sent.phone} within one working day.</p>
                <a className={styles.primary} href={whatsapp} target="_blank" rel="noopener noreferrer">
                  Copy to WhatsApp
                </a>
              </div>
            ) : sent && state.status === "send" ? (
              <div role="status">
                <h2>One more step</h2>
                <p>Send us your application to finish.</p>
                <a className={styles.primary} href={whatsapp} target="_blank" rel="noopener noreferrer">
                  Send on WhatsApp
                </a>
                <a
                  className={styles.outline}
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Smart Sales application, ${sent.company}`)}&body=${encodeURIComponent(summary(sent))}`}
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
                <h2>Apply</h2>
                <input type="hidden" name="cards" value={q.cards} />
                <label>
                  Company
                  <input name="company" required maxLength={120} autoComplete="organization" />
                </label>
                <label>
                  Name
                  <input name="person" required maxLength={100} autoComplete="name" />
                </label>
                <label>
                  Phone
                  <input name="phone" type="tel" required maxLength={30} autoComplete="tel" />
                </label>
                <label>
                  Email
                  <input name="email" type="email" required maxLength={160} autoComplete="email" />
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
                  {busy ? "Sending" : "Apply"}
                </button>
                <p className={styles.fine}>
                  No payment now. We call you first.
                  <br />
                  12-month agreement.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
