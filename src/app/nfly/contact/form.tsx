"use client";

import { useState, type FormEvent } from "react";
import parts from "../parts.module.css";
import styles from "./page.module.css";

const EMAIL = "griffins@geegee.co.ke";
const WHATSAPP = "254187133944";

/**
 * The message opens in WhatsApp or the visitor's email app, ready to send.
 * Nothing is stored here.
 */
export default function ContactForm() {
  const [opened, setOpened] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const company = get("company");
    const text = `Hi NFLY, I'm ${get("name")}${company ? ` from ${company}` : ""}.\n\n${get("message")}`;
    const button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;

    if (button?.value === "email") {
      setOpened(`Your email app should open. If it doesn't, write to ${EMAIL}.`);
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("NFLY enquiry")}&body=${encodeURIComponent(text)}`;
    } else {
      setOpened("WhatsApp should open with your message. Press send there.");
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <label>
        Name
        <input name="name" autoComplete="name" maxLength={80} required />
      </label>
      <label>
        Company
        <input name="company" autoComplete="organization" maxLength={80} />
      </label>
      <label className={styles.message}>
        Message
        <textarea name="message" rows={5} maxLength={800} placeholder="We have 15 agents in Nairobi and Mombasa" required />
      </label>
      <div className={styles.send}>
        <button className={parts.primary} value="whatsapp">
          Send on WhatsApp
        </button>
        <button className={parts.outline} value="email">
          Send by email
        </button>
      </div>
      <p role="status">{opened}</p>
    </form>
  );
}
