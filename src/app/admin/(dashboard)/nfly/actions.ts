"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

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

/** Register a card: creates the person (and org if new) and the device in one go. */
export async function registerCard(formData: FormData) {
  const supabase = await adminClient();

  const code = str(formData, "code").toUpperCase();
  const name = str(formData, "name");
  if (!/^[A-Z0-9-]{3,40}$/.test(code) || !name) redirect("/admin/nfly?error=invalid");

  let orgId: string | null = null;
  const orgName = str(formData, "org");
  if (orgName) {
    const { data: existing } = await supabase
      .from("nfly_orgs")
      .select("id")
      .ilike("name", orgName)
      .maybeSingle();
    if (existing) orgId = existing.id;
    else {
      const { data: created } = await supabase
        .from("nfly_orgs")
        .insert({ name: orgName })
        .select("id")
        .single();
      orgId = created?.id ?? null;
    }
  }

  const { data: person, error: personError } = await supabase
    .from("nfly_people")
    .insert({
      org_id: orgId,
      name,
      title: str(formData, "title"),
      company: orgName,
      phone: str(formData, "phone"),
      whatsapp: str(formData, "whatsapp") || str(formData, "phone"),
      email: str(formData, "email"),
    })
    .select("id")
    .single();
  if (personError || !person) redirect("/admin/nfly?error=person");

  const { error: deviceError } = await supabase.from("nfly_devices").insert({
    code,
    person_id: person.id,
    org_id: orgId,
    status: "active",
  });
  if (deviceError) {
    await supabase.from("nfly_people").delete().eq("id", person.id);
    redirect("/admin/nfly?error=code");
  }

  redirect("/admin/nfly?saved=1");
}

export async function setDeviceStatus(formData: FormData) {
  const supabase = await adminClient();
  const status = str(formData, "status");
  if (!["active", "suspended"].includes(status)) return;
  await supabase
    .from("nfly_devices")
    .update({ status })
    .eq("id", str(formData, "id"));
  redirect("/admin/nfly");
}

export async function setLeadStatus(formData: FormData) {
  const supabase = await adminClient();
  const status = str(formData, "status");
  if (!["new", "contacted", "won", "lost"].includes(status)) return;
  await supabase
    .from("nfly_leads")
    .update({ status })
    .eq("id", str(formData, "id"));
  redirect("/admin/nfly");
}
