import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import StatusBadge from "@/components/admin/StatusBadge";
import styles from "@/components/admin/AdminUI.module.css";

export const metadata = { title: "Overview — Admin" };

export default async function AdminOverviewPage() {
  const supabase = await createClient();

  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const [
    { count: clientCount },
    { count: activeProjectCount },
    { count: pendingInvoiceCount },
    { data: paidThisMonth },
    { data: recentProjects },
    { data: recentInvoices },
  ] = await Promise.all([
    supabase
      .from("profiles")
      .select("id", { count: "exact", head: true })
      .eq("role", "client"),
    supabase
      .from("client_projects")
      .select("id", { count: "exact", head: true })
      .neq("status", "complete"),
    supabase
      .from("invoices")
      .select("id", { count: "exact", head: true })
      .eq("status", "pending"),
    supabase
      .from("invoices")
      .select("amount, currency")
      .eq("status", "paid")
      .gte("created_at", startOfMonth.toISOString()),
    supabase
      .from("client_projects")
      .select("id, name, status, created_at, profiles(full_name, company_name)")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("invoices")
      .select("id, amount, currency, status, created_at, profiles(full_name, company_name)")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const revenueThisMonth = (paidThisMonth ?? []).reduce(
    (sum, inv) => sum + Number(inv.amount),
    0,
  );
  const currency = paidThisMonth?.[0]?.currency ?? "KES";

  return (
    <div>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Overview</h1>
        <p className={styles.pageSubtitle}>How the business is doing right now.</p>
      </header>

      <div className={styles.statStrip}>
        <div className={styles.statItem}>
          <span className={styles.statValue}>{clientCount ?? 0}</span>
          <span className={styles.statLabel}>Clients</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statValue}>{activeProjectCount ?? 0}</span>
          <span className={styles.statLabel}>Active projects</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statValue}>{pendingInvoiceCount ?? 0}</span>
          <span className={styles.statLabel}>Pending invoices</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statValue}>
            <span className={styles.statCurrency}>{currency}</span>
            {revenueThisMonth.toLocaleString()}
          </span>
          <span className={styles.statLabel}>Paid this month</span>
        </div>
      </div>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Recent projects</h2>
          <Link className={styles.link} href="/admin/clients">
            View clients
          </Link>
        </div>
        <div className={styles.card}>
          {recentProjects && recentProjects.length > 0 ? (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Project</th>
                    <th>Client</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentProjects.map((p) => {
                    const client = Array.isArray(p.profiles)
                      ? p.profiles[0]
                      : p.profiles;
                    return (
                      <tr key={p.id}>
                        <td>{p.name}</td>
                        <td>
                          {client?.company_name || client?.full_name || "—"}
                        </td>
                        <td>
                          <StatusBadge status={p.status} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p className={styles.emptyState}>No client projects yet.</p>
          )}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Recent invoices</h2>
          <Link className={styles.link} href="/admin/invoices">
            View invoices
          </Link>
        </div>
        <div className={styles.card}>
          {recentInvoices && recentInvoices.length > 0 ? (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentInvoices.map((inv) => {
                    const client = Array.isArray(inv.profiles)
                      ? inv.profiles[0]
                      : inv.profiles;
                    return (
                      <tr key={inv.id}>
                        <td>{client?.company_name || client?.full_name || "—"}</td>
                        <td>
                          {inv.currency} {Number(inv.amount).toLocaleString()}
                        </td>
                        <td>
                          <StatusBadge status={inv.status} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p className={styles.emptyState}>No invoices yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}
