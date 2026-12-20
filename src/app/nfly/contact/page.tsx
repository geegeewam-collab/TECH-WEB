import type { Metadata } from "next";
import NflyNav from "../nav";
import NflyFooter from "../footer";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "Contact — NFLY" },
  description:
    "Get in touch with NFLY — NFC technologies and solutions by GeeGee Co, Nairobi.",
};

const CONTACT_CHANNELS = [
  {
    label: "Email",
    value: "griffins@geegee.co.ke",
    href: "mailto:griffins@geegee.co.ke?subject=NFLY%20enquiry",
  },
  {
    label: "WhatsApp",
    value: "Chat with us",
    href: "https://wa.me/254700000000",
  },
];

export default function ContactPage() {
  return (
    <>
      <NflyNav />

      {/* ---- Hero ---- */}
      <section className={styles.hero}>
        <p className={styles.eyebrow}>Contact</p>
        <h1 className={styles.heroTitle}>
          Let&apos;s talk.
        </h1>
        <p className={styles.heroSub}>
          Whether you&apos;re exploring NFC for your business or ready
          to deploy, we&apos;d like to hear from you.
        </p>
      </section>

      {/* ---- Contact grid ---- */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.contactGrid}>
            {/* Left — channels */}
            <div className={styles.channels}>
              <h2 className={styles.channelsTitle}>Reach us directly</h2>
              {CONTACT_CHANNELS.map((ch) => (
                <a
                  key={ch.label}
                  href={ch.href}
                  className={styles.channelCard}
                  target={ch.href.startsWith("http") ? "_blank" : undefined}
                  rel={ch.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  <span className={styles.channelLabel}>{ch.label}</span>
                  <span className={styles.channelValue}>{ch.value}</span>
                </a>
              ))}

              <div className={styles.location}>
                <span className={styles.channelLabel}>Location</span>
                <p className={styles.locationText}>Nairobi, Kenya</p>
              </div>
            </div>

            {/* Right — enquiry form placeholder */}
            <div className={styles.formCard}>
              <h3 className={styles.formTitle}>Send an enquiry</h3>
              <form className={styles.form}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="name" className={styles.fieldLabel}>
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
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
                    type="email"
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
                    type="text"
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
                    className={styles.textarea}
                    rows={4}
                    placeholder="Tell us about your project or what you're looking for"
                    required
                  />
                </div>
                <button type="submit" className={styles.submitBtn}>
                  Send message
                </button>
                <p className={styles.formNote}>
                  This form is not yet connected. For now, please email us
                  directly or message on WhatsApp.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ---- About strip ---- */}
      <section className={styles.aboutStrip}>
        <div className={styles.sectionInner}>
          <h2 className={styles.aboutTitle}>
            Built in Nairobi. Engineered for scale.
          </h2>
          <p className={styles.aboutBody}>
            NFLY is a GeeGee Co company. We build NFC-powered products
            and the infrastructure behind them.
          </p>
        </div>
      </section>

      <NflyFooter />
    </>
  );
}
