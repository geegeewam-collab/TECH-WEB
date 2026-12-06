import Link from "next/link";
import Logo from "./Logo";
import type { SiteSettings } from "@/content/types";
import styles from "./Footer.module.css";

export default function Footer({ site }: { site: SiteSettings }) {
  const year = new Date().getFullYear();
  const socials = site.contact.socials.filter((s) => s.href);

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Logo siteName={site.name} />
          <p className={styles.tagline}>{site.tagline}</p>
        </div>

        <nav className={styles.col} aria-label="Footer">
          <span className={styles.heading}>Explore</span>
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className={styles.link}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.col}>
          <span className={styles.heading}>Contact</span>
          <a href={`mailto:${site.contact.email}`} className={styles.link}>
            {site.contact.email}
          </a>
          <span className={styles.meta}>{site.contact.location}</span>
          {socials.length > 0 && (
            <div className={styles.socials}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className={styles.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className={`container ${styles.base}`}>
        <span className={styles.mono}>
          © {year} {site.name}
        </span>
        <span className={styles.mono}>Nairobi · for everywhere</span>
      </div>
    </footer>
  );
}
