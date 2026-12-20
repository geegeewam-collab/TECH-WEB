import type { Metadata } from "next";
import NflyNav from "../nav";
import NflyFooter from "../footer";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "Contact — NFLY" },
  description:
    "Tell us what you're trying to solve. NFLY builds NFC technology for businesses across hospitality, retail, events and field sales.",
};

const CONTACT_CHANNELS = [
  {
    label: "Email",
    value: "griffins@geegee.co.ke",
    href: "mailto:griffins@geegee.co.ke?subject=NFLY%20enquiry",
  },
  {
    label: "WhatsApp",
    value: "0187 133 944",
    href: "https://wa.me/254187133944",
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
          Tell us what you&apos;re trying to solve.
        </h1>
        <p className={styles.heroSub}>
          Whether you have a specific project in mind or just want to
          understand what NFC can do for your business — start here.
        </p>
      </section>

      {/* ---- Contact grid ---- */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.contactGrid}>
            {/* Left — channels */}
            <div className={styles.channels}>
              <h2 className={styles.channelsTitle}>Prefer a direct conversation?</h2>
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
              <h3 className={styles.formTitle}>Describe your project</h3>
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
                    placeholder="What problem are you trying to solve? What does your business do?"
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
            Nairobi-built. Ready for anywhere.
          </h2>
          <p className={styles.aboutBody}>
            NFLY is a GeeGee Co company. We design, build and deploy NFC
            technology that helps businesses connect with their customers
            in the physical world.
          </p>
        </div>
      </section>

      <NflyFooter />
    </>
  );
}
