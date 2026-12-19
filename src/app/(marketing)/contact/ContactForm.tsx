"use client";

import { useActionState } from "react";
import { submitLead, type LeadState } from "./actions";
import styles from "./contact.module.css";

const NEEDS = ["Website", "Web app / SaaS", "Mobile / PWA", "Payments (M-Pesa)", "Something else"];
const BUDGETS = ["Under KES 50k", "KES 50k – 150k", "KES 150k – 500k", "KES 500k+", "Not sure yet"];

export default function ContactForm() {
  const [state, action, pending] = useActionState<LeadState, FormData>(
    submitLead,
    { ok: false },
  );

  if (state.ok) {
    return (
      <div className={styles.formDone} role="status">
        <h2 className={styles.formDoneTitle}>Message received.</h2>
        <p className={styles.sub}>
          Thanks — we&apos;ll reply within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className={styles.form}>
      <div className={styles.formRow}>
        <label className={styles.formField}>
          <span className={styles.channelLabel}>Name</span>
          <input name="name" required maxLength={120} autoComplete="name" className={styles.input} />
        </label>
        <label className={styles.formField}>
          <span className={styles.channelLabel}>Email</span>
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={styles.input} />
        </label>
      </div>

      <div className={styles.formRow}>
        <label className={styles.formField}>
          <span className={styles.channelLabel}>Phone / WhatsApp (optional)</span>
          <input name="phone" maxLength={40} autoComplete="tel" className={styles.input} />
        </label>
        <label className={styles.formField}>
          <span className={styles.channelLabel}>I need</span>
          <select name="need" defaultValue="" className={styles.input}>
            <option value="">Select…</option>
            {NEEDS.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
      </div>

      <label className={styles.formField}>
        <span className={styles.channelLabel}>Budget</span>
        <select name="budget" defaultValue="" className={styles.input}>
          <option value="">Select…</option>
          {BUDGETS.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </label>

      <label className={styles.formField}>
        <span className={styles.channelLabel}>Tell us about it</span>
        <textarea name="message" required maxLength={4000} rows={5} className={styles.input} />
      </label>

      {/* honeypot */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className={styles.hp}
      />

      {state.error && (
        <p className={styles.formError} role="alert">
          {state.error}
        </p>
      )}

      <button type="submit" disabled={pending} className={styles.submit}>
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
