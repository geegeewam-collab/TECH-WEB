"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import type { NavLink } from "@/content/types";
import styles from "./Nav.module.css";

/** "/" only matches the homepage exactly; other links match by prefix
 *  so nested routes under them still count as the same section. */
function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Nav({
  nav,
  siteName,
}: {
  nav: NavLink[];
  siteName: string;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // lock scroll when the mobile overlay is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}
      data-open={open}
    >
      <div className={`container ${styles.inner}`}>
        <Logo siteName={siteName} />

        <nav className={styles.links} aria-label="Primary">
          {nav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.link} ${active ? styles.linkActive : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
                {active && <span className={styles.dot} aria-hidden="true" />}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className={`${styles.cta} ${
              isActive(pathname, "/contact") ? styles.linkActive : ""
            }`}
            aria-current={isActive(pathname, "/contact") ? "page" : undefined}
          >
            Let&apos;s talk
            {isActive(pathname, "/contact") && (
              <span className={styles.dot} aria-hidden="true" />
            )}
          </Link>
        </nav>

        <button
          className={styles.toggle}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={styles.bar} />
          <span className={styles.bar} />
        </button>
      </div>

      {open && (
        <div className={styles.overlay} role="dialog" aria-modal="true">
          <nav className={styles.overlayLinks} aria-label="Mobile">
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.overlayLink} ${
                    active ? styles.linkActive : ""
                  }`}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                  {active && <span className={styles.dot} aria-hidden="true" />}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className={`${styles.overlayCta} ${
                isActive(pathname, "/contact") ? styles.linkActive : ""
              }`}
              aria-current={isActive(pathname, "/contact") ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              Let&apos;s talk
              {isActive(pathname, "/contact") && (
                <span className={styles.dot} aria-hidden="true" />
              )}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
