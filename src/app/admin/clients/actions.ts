"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { ClientProjectStatus } from "@/content/types";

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

export async function updateClientProfile(formData: FormData) {
  const supabase = await adminClient();
  const id = str(formData, "id");
  await supabase
    .from("profiles")
    .update({
      full_name: str(formData, "fullName"),
      company_name: str(formData, "companyName"),
      phone: str(formData, "phone"),
    })
    .eq("id", id);
  redirect(`/admin/clients/${id}?saved=profile`);
}

export async function createClientProject(formData: FormData) {
  const supabase = await adminClient();
  const clientId = str(formData, "clientId");
  await supabase.from("client_projects").insert({
    client_id: clientId,
    name: str(formData, "name"),
    description: str(formData, "description"),
    status: (str(formData, "status") || "in_progress") as ClientProjectStatus,
  });
  redirect(`/admin/clients/${clientId}?saved=project`);
}

export async function updateClientProject(formData: FormData) {
  const supabase = await adminClient();
  const clientId = str(formData, "clientId");
  await supabase
    .from("client_projects")
    .update({
      name: str(formData, "name"),
      description: str(formData, "description"),
      status: str(formData, "status") as ClientProjectStatus,
    })
    .eq("id", str(formData, "id"));
  redirect(`/admin/clients/${clientId}?saved=project`);
}

export async function deleteClientProject(formData: FormData) {
  const supabase = await adminClient();
  const clientId = str(formData, "clientId");
  await supabase.from("client_projects").delete().eq("id", str(formData, "id"));
  redirect(`/admin/clients/${clientId}?saved=deleted`);
}

export async function addDeliverable(formData: FormData) {
  const supabase = await adminClient();
  const clientId = str(formData, "clientId");
  await supabase.from("deliverables").insert({
    project_id: str(formData, "projectId"),
    file_name: str(formData, "fileName"),
    file_url: str(formData, "fileUrl"),
    file_size: Number(str(formData, "fileSize") || "0") || null,
  });
  redirect(`/admin/clients/${clientId}?saved=deliverable`);
}

export async function deleteDeliverable(formData: FormData) {
  const supabase = await adminClient();
  const clientId = str(formData, "clientId");
  await supabase.from("deliverables").delete().eq("id", str(formData, "id"));
  redirect(`/admin/clients/${clientId}?saved=deleted`);
}
