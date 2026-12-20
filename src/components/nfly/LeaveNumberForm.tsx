"use client";

import { useState } from "react";
import { submitNflyLead } from "@/app/nfly/c/[code]/actions";
import styles from "@/app/nfly/c/[code]/profile.module.css";

/**
 * "Leave your number for follow-up" — the no-app-needed alternative to
 * saving contact details directly. Saves the lead into NFLY Core and also
 * opens a pre-filled WhatsApp message to the rep, so follow-up starts at once.
 */
export default function LeaveNumberForm({
  code,
  repWhatsapp,
  repName,
}: {
  code: string;
  repWhatsapp: string;
  repName: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const message = `Hi ${repName}, this is ${name.trim()}. Please follow up with me on ${phone.trim()}.`;
    const url = `https://wa.me/${repWhatsapp}?text=${encodeURIComponent(message)}`;

    setSent(true);
    // Store the lead in NFLY Core (no await — keeps window.open inside
    // the tap so popup blockers allow it), and ping the rep on WhatsApp.
    void submitNflyLead(code, name.trim(), phone.trim());
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        className={styles.input}
        type="tel"
        placeholder="Your phone number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
      />
      <button type="submit" className={styles.submitBtn}>
        Leave my number for follow-up
      </button>
      {sent && (
        <p className={styles.sentNote}>
          Opening WhatsApp to send this to {repName.split(" ")[0]} — tap
          send to confirm.
        </p>
      )}
    </form>
  );
}
