"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { InvoiceStatus } from "@/content/types";

function str(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

async function adminClient() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  return supabase;
}

export async function createInvoice(formData: FormData) {
  const supabase = await adminClient();
  const projectId = str(formData, "projectId");
  await supabase.from("invoices").insert({
    client_id: str(formData, "clientId"),
    project_id: projectId || null,
    amount: Number(str(formData, "amount") || "0"),
    currency: str(formData, "currency") || "KES",
    description: str(formData, "description"),
    status: (str(formData, "status") || "pending") as InvoiceStatus,
    due_date: str(formData, "dueDate") || null,
  });
  redirect("/admin/invoices?saved=created");
}

export async function updateInvoiceStatus(formData: FormData) {
  const supabase = await adminClient();
  await supabase
    .from("invoices")
    .update({ status: str(formData, "status") as InvoiceStatus })
    .eq("id", str(formData, "id"));
  redirect("/admin/invoices?saved=status");
}

export async function deleteInvoice(formData: FormData) {
  const supabase = await adminClient();
  await supabase.from("invoices").delete().eq("id", str(formData, "id"));
  redirect("/admin/invoices?saved=deleted");
}
