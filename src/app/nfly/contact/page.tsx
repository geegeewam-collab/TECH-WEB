import type { Metadata } from "next";
import NflyNav from "../nav";
import NflyFooter from "../footer";
import { CompanyCards } from "../parts";
import ContactForm from "./form";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "Contact — NFLY" },
  description: "Message, call or email NFLY in Nairobi.",
};

export default function ContactPage() {
  return (
    <>
      <NflyNav />

      <section className={styles.hero}>
        <div className={styles.bands} aria-hidden="true">
          <i />
          <i />
        </div>
        <div className={styles.inner}>
          <div className={styles.top}>
            <div>
              <h1>Tell us what you&apos;re trying to solve.</h1>
              <p>Cards for your team, or any other idea.</p>
            </div>
            <div className={styles.cards}>
              <CompanyCards caption="Sample cards" />
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className={styles.direct}>
        <div className={styles.directInner}>
          <h2>Prefer a direct conversation?</h2>
          <div>
            <a href="https://wa.me/254187133944">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3.500 20.500l1.300-4.200A8.500 8.500 0 1 1 8 19.400zM9 8.500c0 3.500 3 6.500 6.500 6.500l1-1.800-2.200-1.200-1 1c-1-.5-1.800-1.300-2.300-2.300l1-1L10.800 7.500z" />
              </svg>
              <span>
                WhatsApp
                <b>+254 187 133 944</b>
              </span>
            </a>
            <a href="mailto:griffins@geegee.co.ke?subject=NFLY%20enquiry">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 5.500h18v13H3zM3 6.500l9 7 9-7" />
              </svg>
              <span>
                Email
                <b>griffins@geegee.co.ke</b>
              </span>
            </a>
          </div>
        </div>
      </section>

      <NflyFooter />
    </>
  );
}
