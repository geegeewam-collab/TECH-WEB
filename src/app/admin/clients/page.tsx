import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import styles from "@/components/admin/AdminUI.module.css";

export const metadata = { title: "Clients — Admin" };

export default async function AdminClientsPage() {
  const supabase = await createClient();

  const { data: clients } = await supabase
    .from("profiles")
    .select("id, full_name, company_name, phone, created_at")
    .eq("role", "client")
    .order("created_at", { ascending: false });

  const { data: projectCounts } = await supabase
    .from("client_projects")
    .select("client_id");

  const countByClient = new Map<string, number>();
  for (const row of projectCounts ?? []) {
    countByClient.set(row.client_id, (countByClient.get(row.client_id) ?? 0) + 1);
  }

  return (
    <div>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Clients</h1>
        <p className={styles.pageSubtitle}>
          Anyone who signs up at geegee.co.ke/portal shows up here.
        </p>
      </header>

      <div className={styles.card}>
        {clients && clients.length > 0 ? (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Phone</th>
                  <th>Projects</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {clients.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <strong>{c.company_name || c.full_name || "Unnamed"}</strong>
                      {c.company_name && c.full_name ? (
                        <>
                          <br />
                          <span className={styles.sectionHint}>{c.full_name}</span>
                        </>
                      ) : null}
                    </td>
                    <td>{c.phone || "—"}</td>
                    <td>{countByClient.get(c.id) ?? 0}</td>
                    <td>
                      <Link className={styles.link} href={`/admin/clients/${c.id}`}>
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className={styles.emptyState}>
            No clients yet. Once someone creates an account at /portal, they
            appear here.
          </p>
        )}
      </div>
    </div>
  );
}
