import Link from "next/link";
import styles from "./footer.module.css";

const LINKS = [
  { href: "/solutions", label: "Solutions" },
  { href: "/smart-sales", label: "Smart Sales" },
  { href: "/contact", label: "Contact" },
];

export default function NflyFooter() {
  return (
    <footer className={styles.footer}>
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
