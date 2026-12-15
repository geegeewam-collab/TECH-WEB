import Link from "next/link";
import styles from "./Logo.module.css";

type Props = {
  variant?: "wordmark" | "mark";
  className?: string;
  siteName?: string;
};

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 280 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* body — figure-8 ring */}
      <path
        d="M140.095 240.35C215.206 240.35 276.095 301.239 276.095 376.35C276.095 451.461 215.206 512.35 140.095 512.35C64.984 512.35 4.095 451.461 4.095 376.35C4.095 301.239 64.984 240.35 140.095 240.35ZM140.095 337.35C118.556 337.35 101.095 354.811 101.095 376.35C101.095 397.889 118.556 415.35 140.095 415.35C161.634 415.35 179.095 397.889 179.095 376.35C179.095 354.811 161.634 337.35 140.095 337.35Z"
        fill="currentColor"
        fillRule="evenodd"
      />
      {/* head — top circle */}
      <path
        d="M101.035 12.22C150.639-12.811 210.939-0.517 246.784 41.936C282.629 84.389 284.643 145.896 251.653 190.604C218.663 235.311 159.297 251.525 108.162 229.793C57.026 208.062 27.496 154.069 36.785 99.29C59.904 105.617 84.533 97.072 98.765 77.785C112.996 58.499 113.899 32.445 101.035 12.22Z"
        fill="currentColor"
      />
      {/* eye — orange dot */}
      <path
        d="M6.095 43.35C6.095 68.755 26.69 89.35 52.095 89.35C77.5 89.35 98.095 68.755 98.095 43.35C98.095 17.945 77.5-2.65 52.095-2.65C26.69-2.65 6.095 17.945 6.095 43.35Z"
        fill="var(--orange, #ff8500)"
      />
    </svg>
  );
}

/**
 * Brand identity — figure-8 mark with orange eye + "GeeGee Co." wordmark.
 * mark: standalone icon for tight spaces / favicons.
 * wordmark (default): mark + text lockup.
 */
export default function Logo({
  variant = "wordmark",
  className,
  siteName = "Geegee Co",
}: Props) {
  const mark = <LogoMark className={styles.mark} />;

  return (
    <Link
      href="/"
      className={`${styles.logo} ${className ?? ""}`}
      aria-label={`${siteName} — home`}
    >
      {mark}
      {variant === "wordmark" && (
        <span className={styles.wordmark}>GeeGee Co.</span>
      )}
    </Link>
  );
}
