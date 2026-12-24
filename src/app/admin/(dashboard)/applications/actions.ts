"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

// The database only lets an admin change this table.
export async function updateApplication(f: FormData) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("nfly_applications")
    .update({
      status: String(f.get("status")),
      notes: String(f.get("notes") ?? "").slice(0, 2000),
    })
    .eq("id", String(f.get("id")));
  if (error) throw new Error("That was not saved.");
  revalidatePath("/admin/applications");
}
