import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { site } from "@/content/site";
import styles from "./Contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  const { contact } = site;
  const activeSocials = contact.socials.filter((s) => s.href);
  const showWhatsApp = contact.whatsapp && contact.whatsapp !== "254700000000";

  return (
    <main className={styles.page}>
      <section className={`container ${styles.hero}`}>
        <Reveal>
          <h1 className={styles.title}>Let&apos;s build something.</h1>
          <p className={styles.sub}>
            Tell us what you&apos;re working on. We&apos;ll tell you how we can
            help.
          </p>
        </Reveal>
      </section>

      <section className={`container ${styles.layout}`}>
        <div className={styles.formCol}>
          <Reveal>
            <ContactForm />
          </Reveal>
        </div>

        <aside className={styles.details} aria-label="Contact details">
          <Reveal delay={80}>
            <div className={styles.detailBlock}>
              <p className={styles.detailLabel}>Email</p>
              <a href={`mailto:${contact.email}`} className={styles.detailValue}>
                {contact.email}
              </a>
            </div>
          </Reveal>

          {showWhatsApp ? (
            <Reveal delay={120}>
              <div className={styles.detailBlock}>
                <p className={styles.detailLabel}>WhatsApp</p>
                <a
                  href={`https://wa.me/${contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.detailValue}
                >
                  Start a conversation <span aria-hidden="true">→</span>
                </a>
              </div>
            </Reveal>
          ) : null}

          <Reveal delay={160}>
            <div className={styles.detailBlock}>
              <p className={styles.detailLabel}>Location</p>
              <p className={styles.detailValue}>{contact.location}</p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className={styles.detailBlock}>
              <p className={styles.detailNote}>{contact.responseTime}</p>
              {contact.availability ? (
                <p className={styles.detailNote}>{contact.availability}</p>
              ) : null}
            </div>
          </Reveal>

          {activeSocials.length > 0 ? (
            <Reveal delay={240}>
              <div className={styles.detailBlock}>
                <p className={styles.detailLabel}>Elsewhere</p>
                <div className={styles.socials}>
                  {activeSocials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialLink}
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          ) : null}
        </aside>
      </section>
    </main>
  );
}
