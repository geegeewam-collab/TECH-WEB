import type { Metadata } from "next";
import NflyNav from "../nav";
import NflyFooter from "../footer";
import styles from "./page.module.css";
import ContactForm from "./form";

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

            {/* Right — enquiry form */}
            <div className={styles.formCard}>
              <h3 className={styles.formTitle}>Describe your project</h3>
              <ContactForm />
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
