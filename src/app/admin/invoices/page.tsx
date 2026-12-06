import { createClient } from "@/lib/supabase/server";
import { createInvoice, updateInvoiceStatus, deleteInvoice } from "./actions";
import styles from "@/components/admin/AdminUI.module.css";

export const metadata = { title: "Invoices — Admin" };

export default async function AdminInvoicesPage({
  searchParams,
}: {
  searchParams: Promise<{ client?: string }>;
}) {
  const { client: preselectedClient } = await searchParams;
  const supabase = await createClient();

  const [{ data: invoices }, { data: clients }, { data: projects }] =
    await Promise.all([
      supabase
        .from("invoices")
        .select("*, profiles(full_name, company_name)")
        .order("created_at", { ascending: false }),
      supabase
        .from("profiles")
        .select("id, full_name, company_name")
        .eq("role", "client")
        .order("company_name"),
      supabase
        .from("client_projects")
        .select("id, name, client_id")
        .order("name"),
    ]);

  return (
    <div>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Invoices</h1>
        <p className={styles.pageSubtitle}>Track what's owed and what's paid.</p>
      </header>

      <section className={styles.section}>
        <div className={styles.card}>
          {invoices && invoices.length > 0 ? (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Amount</th>
                    <th>Due</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((inv) => {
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
                          {inv.due_date
                            ? new Date(inv.due_date).toLocaleDateString()
                            : "—"}
                        </td>
                        <td>
                          <form
                            action={updateInvoiceStatus}
                            className={styles.actionsRow}
                          >
                            <input type="hidden" name="id" value={inv.id} />
                            <select
                              className={styles.select}
                              name="status"
                              defaultValue={inv.status}
                            >
                              <option value="pending">Pending</option>
                              <option value="paid">Paid</option>
                              <option value="overdue">Overdue</option>
                            </select>
                            <button
                              className={`${styles.btn} ${styles.btnGhost} ${styles.btnSmall}`}
                              type="submit"
                            >
                              Update
                            </button>
                          </form>
                        </td>
                        <td>
                          <form action={deleteInvoice}>
                            <input type="hidden" name="id" value={inv.id} />
                            <button
                              className={`${styles.btn} ${styles.btnDanger} ${styles.btnSmall}`}
                            >
                              Delete
                            </button>
                          </form>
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

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>New invoice</h2>
        </div>
        <div className={styles.card}>
          <form action={createInvoice}>
            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label className={styles.label}>Client</label>
                <select
                  className={styles.select}
                  name="clientId"
                  required
                  defaultValue={preselectedClient ?? ""}
                >
                  <option value="" disabled>
                    Select a client
                  </option>
                  {(clients ?? []).map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.company_name || c.full_name || c.id}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Project (optional)</label>
                <select className={styles.select} name="projectId" defaultValue="">
                  <option value="">No specific project</option>
                  {(projects ?? []).map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label className={styles.label}>Amount</label>
                <input
                  className={styles.input}
                  name="amount"
                  type="number"
                  step="0.01"
                  required
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Currency</label>
                <input
                  className={styles.input}
                  name="currency"
                  defaultValue="KES"
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Due date</label>
                <input className={styles.input} name="dueDate" type="date" />
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Description</label>
              <textarea className={styles.textarea} name="description" />
            </div>
            <button className={styles.btn} type="submit">
              Create invoice
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
