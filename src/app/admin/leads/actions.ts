"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const STATUSES = ["new", "contacted", "won", "lost"];

async function adminClient() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  return supabase;
}

export async function updateLead(formData: FormData) {
  const supabase = await adminClient();
  const status = String(formData.get("status") ?? "");
  if (!STATUSES.includes(status)) return;
  await supabase
    .from("leads")
    .update({
      status,
      notes: String(formData.get("notes") ?? "").slice(0, 4000),
    })
    .eq("id", String(formData.get("id") ?? ""));
  redirect("/admin/leads");
}
