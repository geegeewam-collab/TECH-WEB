import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import StatusBadge from "@/components/portal/StatusBadge";
import styles from "@/components/portal/PortalUI.module.css";

export const metadata = { title: "Invoices — Geegee Co" };

export default async function PortalInvoicesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/portal/login");

  const { data: invoices } = await supabase
    .from("invoices")
    .select("*, client_projects(name)")
    .eq("client_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <div>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Invoices</h1>
        <p className={styles.pageSubtitle}>
          Billing history for work Geegee Co has done for you.
        </p>
      </header>

      <div className={styles.card}>
        {invoices && invoices.length > 0 ? (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Project</th>
                  <th>Amount</th>
                  <th>Due</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => {
                  const project = Array.isArray(inv.client_projects)
                    ? inv.client_projects[0]
                    : inv.client_projects;
                  return (
                    <tr key={inv.id}>
                      <td>{inv.description || "—"}</td>
                      <td>{project?.name ?? "—"}</td>
                      <td>
                        {inv.currency} {Number(inv.amount).toLocaleString()}
                      </td>
                      <td>
                        {inv.due_date
                          ? new Date(inv.due_date).toLocaleDateString()
                          : "—"}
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
    </div>
  );
}
