import Link from "next/link";
import { site } from "@/content/site";
import styles from "./Logo.module.css";

type Props = {
  variant?: "wordmark" | "monogram";
  className?: string;
};

/**
 * Typographic identity — the display serif IS the logo.
 * wordmark: "geegee" with a terracotta period.
 * monogram: "gg" mark for tight spaces / favicons.
 */
export default function Logo({ variant = "wordmark", className }: Props) {
  return (
    <Link
      href="/"
      className={`${styles.logo} ${className ?? ""}`}
      aria-label={`${site.name} — home`}
    >
      {variant === "wordmark" ? (
        <span className={styles.wordmark}>
          {site.wordmark}
          <span className={styles.dot}>.</span>
        </span>
      ) : (
        <span className={styles.monogram} aria-hidden="true">
          gg
        </span>
      )}
    </Link>
  );
}
