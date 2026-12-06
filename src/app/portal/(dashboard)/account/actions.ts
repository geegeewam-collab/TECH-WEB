"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function str(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

export async function updateOwnProfile(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/portal/login");

  await supabase
    .from("profiles")
    .update({
      full_name: str(formData, "fullName"),
      company_name: str(formData, "companyName"),
      phone: str(formData, "phone"),
    })
    .eq("id", user.id);

  redirect("/portal/account?saved=1");
}
