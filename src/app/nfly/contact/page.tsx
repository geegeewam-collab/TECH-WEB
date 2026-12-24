import type { Metadata } from "next";
import NflyNav from "../nav";
import NflyFooter from "../footer";
import ContactForm from "./form";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "Contact — NFLY" },
  description: "Message, call or email NFLY in Nairobi.",
};

const DIRECT = [
  ["WhatsApp", "+254 187 133 944", "https://wa.me/254187133944"],
  ["Call", "+254 187 133 944", "tel:+254187133944"],
  ["Email", "griffins@geegee.co.ke", "mailto:griffins@geegee.co.ke?subject=NFLY%20enquiry"],
];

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
          <h1>Tell us what you&apos;re trying to solve.</h1>
          <ContactForm />
        </div>
      </section>

      <section className={styles.direct}>
        <div className={styles.inner}>
          <h2>Or talk to Griffins</h2>
          <ul>
            {DIRECT.map(([how, value, href]) => (
              <li key={how}>
                <a href={href}>
                  <span>{how}</span>
                  {value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <NflyFooter />
    </>
  );
}
