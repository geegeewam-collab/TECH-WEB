import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/content";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Geegee Co — we reply within 24 hours.",
};

export const revalidate = 60;

export default async function ContactPage() {
  const site = await getSiteSettings();
  const whatsappUrl = `https://wa.me/${site.contact.whatsapp}`;

  return (
    <main className={styles.page}>
      <section className={`container ${styles.hero}`}>
        <span className="eyebrow">Contact</span>
        <h1 className={styles.headline}>Let&apos;s build something.</h1>
        <p className={styles.sub}>
          Drop us a line. We reply within 24 hours.
        </p>
      </section>

      <section className={`container ${styles.grid}`}>
        {/* direct channels */}
        <div className={styles.channels}>
          <div className={styles.channel}>
            <span className={styles.channelIcon} aria-hidden="true">✉</span>
            <span className={styles.channelLabel}>Email</span>
            <a
              href={`mailto:${site.contact.email}`}
              className={styles.channelValue}
            >
              {site.contact.email}
            </a>
          </div>

          <div className={styles.channel}>
            <span className={styles.channelIcon} aria-hidden="true">↗</span>
            <span className={styles.channelLabel}>WhatsApp</span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.channelValue}
            >
              Message us ↗
            </a>
          </div>

          <div className={styles.channel}>
            <span className={styles.channelIcon} aria-hidden="true">◎</span>
            <span className={styles.channelLabel}>Location</span>
            <span className={styles.channelValue}>
              {site.contact.location}
            </span>
          </div>

          {site.contact.availability && (
            <div className={styles.channel}>
              <span className={styles.channelIcon} aria-hidden="true">●</span>
              <span className={styles.channelLabel}>Availability</span>
              <span className={styles.channelValue}>
                {site.contact.availability}
              </span>
            </div>
          )}
        </div>

        {/* social links */}
        {site.contact.socials.some((s) => s.href) && (
          <div className={styles.socials}>
            <span className={styles.channelLabel}>Elsewhere</span>
            <div className={styles.socialLinks}>
              {site.contact.socials
                .filter((s) => s.href)
                .map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                  >
                    {social.label} ↗
                  </a>
                ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
