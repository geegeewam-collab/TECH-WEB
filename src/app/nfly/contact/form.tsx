"use client";

import { useState, type FormEvent } from "react";
import styles from "./page.module.css";

const TO = "griffins@geegee.co.ke";

/**
 * Enquiry form. No backend yet, so submitting opens the visitor's email
 * app with everything pre-filled and addressed to us.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `NFLY enquiry${company ? ` — ${company}` : ""}`;
    const body = [
      message,
      "",
      "—",
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : "",
    ]
      .filter((l, i, a) => l !== "" || a[i - 1] !== "")
      .join("\n");

    setSent(true);
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.fieldGroup}>
        <label htmlFor="name" className={styles.fieldLabel}>
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          className={styles.input}
          placeholder="Your name"
          required
        />
      </div>
      <div className={styles.fieldGroup}>
        <label htmlFor="email" className={styles.fieldLabel}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          className={styles.input}
          placeholder="you@company.com"
          required
        />
      </div>
      <div className={styles.fieldGroup}>
        <label htmlFor="company" className={styles.fieldLabel}>
          Company
        </label>
        <input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          className={styles.input}
          placeholder="Your company"
        />
      </div>
      <div className={styles.fieldGroup}>
        <label htmlFor="message" className={styles.fieldLabel}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          className={styles.textarea}
          rows={4}
          placeholder="What problem are you trying to solve? What does your business do?"
          required
        />
      </div>
      <button type="submit" className={styles.submitBtn}>
        Send message
      </button>
      <p className={styles.formNote} role="status">
        {sent
          ? `Opening your email app with your message. If nothing opens, write to ${TO} or message us on WhatsApp.`
          : "Sending opens your email app with your message ready to go."}
      </p>
    </form>
  );
}
