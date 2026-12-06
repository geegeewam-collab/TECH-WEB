"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOutClient } from "@/app/portal/actions";
import styles from "./PortalShell.module.css";

const NAV = [
  { href: "/portal", label: "Projects" },
  { href: "/portal/invoices", label: "Invoices" },
  { href: "/portal/account", label: "Account" },
];

export default function PortalShell({
  clientName,
  children,
}: {
  clientName: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <span className={styles.brand}>Geegee Co</span>
        <span className={styles.who}>{clientName}</span>

        <nav className={styles.nav} aria-label="Client portal">
          {NAV.map((item) => {
            const active =
              item.href === "/portal"
                ? pathname === "/portal"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.link} ${active ? styles.linkActive : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <form action={signOutClient} className={styles.signOutForm}>
          <button type="submit" className={styles.signOutButton}>
            Sign out
          </button>
        </form>
      </aside>

      <div className={styles.content}>{children}</div>
    </div>
  );
}
