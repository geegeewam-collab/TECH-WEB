import Link from "next/link";
import styles from "./footer.module.css";

export default function NflyFooter() {
  return (
    <footer className={styles.footer} id="contact">
      <svg className={styles.slope} viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 120V0L1200 100V120Z" fill="#031525" />
        <path d="M700 120L840 70L1200 22V120Z" fill="#0878d5" />
        <path d="M980 120L1200 0V120Z" fill="#ff7a00" />
      </svg>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Link href="/" className={styles.wordmark}>
            NFLY<span className={styles.dot}>.</span>
          </Link>
          <p className={styles.tagline}>Connecting possibilities.</p>
        </div>

        <div className={styles.col}>
          <span className={styles.label}>Contact</span>
          <a
            href="mailto:griffins@geegee.co.ke?subject=NFLY%20enquiry"
            className={styles.link}
          >
            griffins@geegee.co.ke
          </a>
          <a href="tel:+254187133944" className={styles.link}>
            +254 187 133 944
          </a>
          <span className={styles.muted}>Nairobi, Kenya</span>
        </div>
      </div>

      <div className={styles.bar}>
        <span>© {new Date().getFullYear()} NFLY</span>
        <a href="https://geegee.co.ke" className={styles.barLink}>
          A GeeGee Co company
        </a>
      </div>
    </footer>
  );
}
