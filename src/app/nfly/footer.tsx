import Link from "next/link";
import styles from "./footer.module.css";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/solutions", label: "Solutions" },
  { href: "/smart-sales", label: "Smart Sales" },
];

export default function NflyFooter() {
  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.contact}>
        <div className={styles.contactText}>
          <h2 className={styles.contactTitle}>Let&apos;s talk.</h2>
          <a
            href="mailto:griffins@geegee.co.ke?subject=NFLY%20enquiry"
            className={styles.contactEmail}
          >
            griffins@geegee.co.ke
          </a>
        </div>
        <Link href="/contact" className={styles.contactBtn}>
          Contact us
        </Link>
      </div>

      <div className={styles.inner}>
        <div className={styles.left}>
          <Link href="/" className={styles.wordmark}>
            NFLY<span className={styles.dot}>.</span>
          </Link>
          <p className={styles.tagline}>Connecting possibilities.</p>
        </div>

        <nav className={styles.nav}>
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={styles.link}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className={styles.right}>
          <a href="https://geegee.co.ke" className={styles.link}>
            A GeeGee Co company
          </a>
          <span className={styles.copy}>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
