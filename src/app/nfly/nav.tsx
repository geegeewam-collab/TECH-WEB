"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./nav.module.css";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/solutions", label: "Solutions" },
  { href: "/smart-sales", label: "Smart Sales" },
  { href: "/contact", label: "Contact" },
];

export default function NflyNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll(); // check initial position
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Resolve active link — /nfly prefix is stripped by proxy for the user,
     but present in the internal routing. We match both shapes. */
  const isActive = (href: string) => {
    const internal = href === "/" ? "/nfly" : `/nfly${href}`;
    return pathname === internal || pathname === href;
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ""}`}>
      <div className={styles.headerInner}>
        <Link href="/" className={styles.wordmark}>
          NFLY<span className={styles.dot}>.</span>
        </Link>

        {/* Desktop nav */}
        <nav className={styles.desktopNav}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navLink} ${isActive(item.href) ? styles.active : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <span className={styles.parentLink}>
          A <a href="https://geegee.co.ke">GeeGee Co</a> company
        </span>

        {/* Mobile menu toggle */}
        <button
          className={styles.burger}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className={`${styles.burgerLine} ${open ? styles.burgerOpen : ""}`} />
          <span className={`${styles.burgerLine} ${open ? styles.burgerOpen : ""}`} />
        </button>
      </div>

      {/* Mobile nav overlay */}
      {open && (
        <nav className={styles.mobileNav}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.mobileLink} ${isActive(item.href) ? styles.active : ""}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <span className={styles.mobileParent}>
            A <a href="https://geegee.co.ke">GeeGee Co</a> company
          </span>
        </nav>
      )}
    </header>
  );
}
